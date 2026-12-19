import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { verifySignedCaptcha } from '@/lib/captcha-server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const RECIPIENT_EMAIL = process.env.CONTACT_TO_EMAIL || 'contact@reflexeo.net';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[0-9+\s().-]{8,24}$/;

// Bounded in-memory rate limiter (max 5 requests per 10 minutes per IP)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateStore.get(ip) || []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateStore.set(ip, timestamps);

  // Prune stale entries occasionally to keep memory bounded
  if (rateStore.size > 500) {
    for (const [key, list] of rateStore.entries()) {
      const fresh = list.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) rateStore.delete(key);
      else rateStore.set(key, fresh);
    }
  }
  return false;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip')?.trim() || 'unknown';
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function asCleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

interface OutboundEmail {
  subject: string;
  replyTo: string;
  text: string;
  html: string;
  fields: Record<string, string>;
}

interface DeliveryResult {
  sent: boolean;
  activationPending?: boolean;
  reason?: 'delivery_failed';
}

async function sendOutboundEmail(mail: OutboundEmail): Promise<DeliveryResult> {
  const smtpPass =
    process.env.SMTP_PASS?.trim() || process.env.ZOHO_APP_PASSWORD?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtppro.zoho.eu';
  const smtpUser = process.env.SMTP_USER?.trim() || RECIPIENT_EMAIL;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  // 1. Direct Zoho Mail / custom SMTP when configured
  if (smtpPass) {
    try {
      const port = Number.parseInt(process.env.SMTP_PORT || '465', 10) || 465;
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        requireTLS: port === 587,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: sanitizeHeader(process.env.SMTP_FROM || `Reflexeo <${smtpUser}>`),
        to: RECIPIENT_EMAIL,
        replyTo: sanitizeHeader(mail.replyTo),
        subject: sanitizeHeader(mail.subject),
        text: mail.text,
        html: mail.html,
      });

      return { sent: true };
    } catch {
      return { sent: false, reason: 'delivery_failed' };
    }
  }

  // 2. Resend HTTP API when configured
  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: sanitizeHeader(
            process.env.RESEND_FROM || 'Reflexeo <onboarding@resend.dev>'
          ),
          to: [RECIPIENT_EMAIL],
          reply_to: sanitizeHeader(mail.replyTo),
          subject: sanitizeHeader(mail.subject),
          text: mail.text,
          html: mail.html,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        return { sent: false, reason: 'delivery_failed' };
      }

      return { sent: true };
    } catch {
      return { sent: false, reason: 'delivery_failed' };
    }
  }

  // 3. Zero-config delivery via FormSubmit.co directly to contact@reflexeo.net
  // (No password or API key required — only a one-time activation click in Zoho Mail on first submission)
  try {
    const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://www.reflexeo.net',
        Referer: 'https://www.reflexeo.net/contact',
      },
      body: JSON.stringify({
        ...mail.fields,
        _subject: sanitizeHeader(mail.subject),
        _replyto: sanitizeHeader(mail.replyTo),
        _template: 'table',
        _captcha: 'false',
      }),
      signal: AbortSignal.timeout(10000),
    });

    const payload = (await response.json().catch(() => ({}))) as {
      success?: boolean | string;
      message?: string;
    };

    const isSuccess = payload.success === true || payload.success === 'true';
    const needsActivation =
      typeof payload.message === 'string' &&
      /activat|confirm/i.test(payload.message);

    if (response.ok && isSuccess) {
      return { sent: true };
    }

    if (response.ok && needsActivation) {
      return { sent: true, activationPending: true };
    }

    return { sent: false, reason: 'delivery_failed' };
  } catch {
    return { sent: false, reason: 'delivery_failed' };
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        error:
          'Trop de demandes envoyées récemment. Veuillez patienter quelques minutes avant de réessayer.',
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json(
        { error: 'Format de requête invalide.' },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: 'Corps JSON invalide.' },
      { status: 400 }
    );
  }

  // Honeypot anti-bot trap
  const honeypot = asCleanString(body.honeypot, 120);
  if (honeypot !== '') {
    return NextResponse.json(
      { error: 'Vérification anti-spam échouée.' },
      { status: 400 }
    );
  }

  const formType = body.type === 'newsletter' ? 'newsletter' : 'contact';

  if (formType === 'newsletter') {
    const email = asCleanString(body.email, 200);
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Veuillez renseigner une adresse email valide.' },
        { status: 400 }
      );
    }

    const result = await sendOutboundEmail({
      subject: `[Reflexeo] Nouvelle inscription veille mensuelle — ${email}`,
      replyTo: email,
      fields: {
        Type: 'Inscription veille mensuelle',
        Email: email,
        Source: 'Pied de page (www.reflexeo.net)',
      },
      text: [
        'Nouvelle inscription à la veille mensuelle Reflexeo',
        '',
        `Email : ${email}`,
        `Source : Pied de page (www.reflexeo.net)`,
      ].join('\n'),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0B132B; max-width: 560px;">
          <h2 style="margin: 0 0 12px; font-size: 18px;">Nouvelle inscription à la veille mensuelle</h2>
          <p style="margin: 0 0 8px; font-size: 14px;"><strong>Email :</strong> ${escapeHtml(email)}</p>
          <p style="margin: 0; font-size: 12px; color: #64748B;">Source : Formulaire pied de page (www.reflexeo.net)</p>
        </div>
      `,
    });

    if (!result.sent) {
      return NextResponse.json(
        {
          error:
            "Impossible d'envoyer l'email pour le moment. Veuillez réessayer ou écrire directement à contact@reflexeo.net.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      activationPending: Boolean(result.activationPending),
      message: result.activationPending
        ? "Premier envoi : cliquez sur le lien d'activation reçu dans contact@reflexeo.net pour valider la réception."
        : undefined,
    });
  }

  // Contact form & Contact modal flow: require server-signed captcha verification
  if (!verifySignedCaptcha(body.captchaToken, body.captchaAnswer)) {
    return NextResponse.json(
      {
        code: 'INVALID_CAPTCHA',
        error: 'Résultat du captcha incorrect ou expiré, veuillez réessayer.',
      },
      { status: 400 }
    );
  }

  const name = asCleanString(body.name, 120);
  const email = asCleanString(body.email, 200);
  const phone = asCleanString(body.phone, 24);
  const website = asCleanString(body.website, 250);
  const budget = asCleanString(body.budget, 60);
  const message = asCleanString(body.message, 4000);
  const source =
    body.source === 'contact-modal' ? 'Fenêtre modale' : 'Page Rendez-vous';

  const levers = Array.isArray(body.levers)
    ? body.levers
        .filter((item): item is string => typeof item === 'string')
        .map((item) => item.trim().slice(0, 60))
        .filter(Boolean)
        .slice(0, 6)
    : [];

  if (name.length < 2) {
    return NextResponse.json(
      { error: 'Veuillez renseigner votre nom complet.' },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: 'Veuillez renseigner une adresse email professionnelle valide.' },
      { status: 400 }
    );
  }

  if (!PHONE_REGEX.test(phone)) {
    return NextResponse.json(
      { error: 'Veuillez renseigner un numéro de téléphone valide.' },
      { status: 400 }
    );
  }

  if (message.length < 2) {
    return NextResponse.json(
      { error: 'Veuillez décrire brièvement vos objectifs.' },
      { status: 400 }
    );
  }

  const leversLabel = levers.length > 0 ? levers.join(', ') : 'Non précisé';

  const textLines = [
    `Nouvelle demande de projet — Reflexeo (${source})`,
    '',
    `Nom complet : ${name}`,
    `Email : ${email}`,
    `Téléphone : ${phone}`,
    website ? `Site web : ${website}` : null,
    `Leviers : ${leversLabel}`,
    budget ? `Budget mensuel : ${budget}` : null,
    '',
    'Message / Objectifs :',
    message,
  ].filter((line): line is string => line !== null);

  const htmlRows = [
    ['Source', source],
    ['Nom complet', name],
    ['Email professionnel', email],
    ['Téléphone', phone],
    ...(website ? [['Site web', website]] : []),
    ['Leviers', leversLabel],
    ...(budget ? [['Budget mensuel', budget]] : []),
  ]
    .map(
      ([label, val]) =>
        `<tr><td style="padding: 8px 12px; border-bottom: 1px solid #E2E8F0; font-weight: 600; color: #334155; width: 170px;">${escapeHtml(
          label
        )}</td><td style="padding: 8px 12px; border-bottom: 1px solid #E2E8F0; color: #0B132B;">${escapeHtml(
          val
        )}</td></tr>`
    )
    .join('');

  const result = await sendOutboundEmail({
    subject: `[Reflexeo] Nouvelle demande (${leversLabel}) — ${name}`,
    replyTo: email,
    fields: {
      Source: source,
      'Nom complet': name,
      Email: email,
      Téléphone: phone,
      ...(website ? { 'Site web': website } : {}),
      Leviers: leversLabel,
      ...(budget ? { 'Budget mensuel': budget } : {}),
      Message: message,
    },
    text: textLines.join('\n'),
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0B132B; max-width: 640px;">
        <h2 style="margin: 0 0 16px; font-size: 20px; color: #0B132B;">Nouvelle demande client — Reflexeo</h2>
        <table style="width: 100%; border-collapse: collapse; border: 1px solid #E2E8F0; font-size: 14px; margin-bottom: 20px;">
          ${htmlRows}
        </table>
        <div style="padding: 16px; background: #F7F8FA; border: 1px solid #E2E8F0; border-radius: 8px;">
          <div style="font-size: 12px; font-weight: 600; color: #1D4ED8; margin-bottom: 8px;">Contexte &amp; objectifs</div>
          <div style="font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(
            message
          )}</div>
        </div>
      </div>
    `,
  });

  if (!result.sent) {
    return NextResponse.json(
      {
        error:
          "Impossible d'envoyer votre demande pour le moment. Veuillez réessayer ou écrire directement à contact@reflexeo.net.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    activationPending: Boolean(result.activationPending),
    message: result.activationPending
      ? "Premier envoi : cliquez sur le lien d'activation reçu dans contact@reflexeo.net pour valider la réception."
      : undefined,
  });
}
