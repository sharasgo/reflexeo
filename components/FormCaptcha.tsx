'use client';

import { RefreshCw, ShieldCheck } from 'lucide-react';

export interface CaptchaChallenge {
  a: number;
  b: number;
  operator: '+' | '−';
  token: string;
}

export async function fetchCaptchaChallenge(): Promise<CaptchaChallenge | null> {
  try {
    const res = await fetch('/api/captcha', { cache: 'no-store' });
    if (!res.ok) return null;
    return (await res.json()) as CaptchaChallenge;
  } catch {
    return null;
  }
}

export function expectedAnswer(challenge: CaptchaChallenge | null): number | null {
  if (!challenge) return null;
  return challenge.operator === '+'
    ? challenge.a + challenge.b
    : challenge.a - challenge.b;
}

interface FormCaptchaProps {
  idPrefix: string;
  challenge: CaptchaChallenge | null;
  value: string;
  error: string | null;
  honeypot: string;
  onValueChange: (val: string) => void;
  onHoneypotChange: (val: string) => void;
  onRefresh: () => void;
}

export default function FormCaptcha({
  idPrefix,
  challenge,
  value,
  error,
  honeypot,
  onValueChange,
  onHoneypotChange,
  onRefresh,
}: FormCaptchaProps) {
  const parsed = Number.parseInt(value.trim(), 10);
  const expected = expectedAnswer(challenge);
  const isVerified =
    expected !== null && !Number.isNaN(parsed) && parsed === expected;

  return (
    <div className="space-y-1">
      {/* Hidden honeypot field for automated bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${idPrefix}-company-fax`}>Ne pas remplir</label>
        <input
          id={`${idPrefix}-company-fax`}
          name="company_fax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => onHoneypotChange(e.target.value)}
        />
      </div>

      <div
        className={`inline-flex items-stretch h-10 rounded-lg border bg-white overflow-hidden divide-x divide-slate-200 transition-colors ${
          error
            ? 'border-red-400'
            : isVerified
              ? 'border-emerald-500'
              : 'border-slate-200 focus-within:border-[#1D4ED8]'
        }`}
      >
        {/* Clean Typographic Math Prompt */}
        <label
          htmlFor={`${idPrefix}-captcha`}
          aria-label={
            challenge
              ? `Vérification de sécurité : combien font ${challenge.a} ${
                  challenge.operator === '+' ? 'plus' : 'moins'
                } ${challenge.b} ?`
              : 'Vérification de sécurité'
          }
          className="inline-flex items-center gap-2.5 px-3 bg-[#F7F8FA] select-none cursor-pointer"
        >
          <ShieldCheck
            className={`w-4 h-4 shrink-0 transition-colors ${
              isVerified
                ? 'text-emerald-600'
                : error
                  ? 'text-red-500'
                  : 'text-[#1D4ED8]'
            }`}
          />
          <span className="font-mono tabular-nums text-xs font-semibold tracking-wider text-[#0B132B] whitespace-nowrap">
            {challenge ? (
              <>
                <span>{challenge.a}</span>
                <span className="text-slate-400 mx-1">{challenge.operator}</span>
                <span>{challenge.b}</span>
                <span className="text-slate-400 ml-1">=</span>
              </>
            ) : (
              <span className="text-slate-400">· · ·</span>
            )}
          </span>
        </label>

        {/* Flush Numeric Input (no nested border, no placeholder) */}
        <input
          id={`${idPrefix}-captcha`}
          name="captcha"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          required
          value={value}
          onChange={(e) =>
            onValueChange(e.target.value.replace(/[^0-9]/g, '').slice(0, 3))
          }
          aria-invalid={Boolean(error)}
          className="w-14 h-full bg-white text-center font-mono tabular-nums text-sm font-semibold text-[#0B132B] focus:outline-none focus:bg-blue-50/30 transition-colors"
        />

        {/* Flush Refresh Button */}
        <button
          type="button"
          onClick={onRefresh}
          aria-label="Générer un nouveau calcul"
          title="Nouveau calcul"
          className="px-2.5 h-full inline-flex items-center justify-center text-slate-400 hover:text-[#0B132B] hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8]"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {error && (
        <p role="alert" className="text-[11px] font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
