'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FormCaptcha, {
  type CaptchaChallenge,
  expectedAnswer,
  fetchCaptchaChallenge,
} from '@/components/FormCaptcha';
import { toast } from 'sonner';

const LEVERS = [
  'Audit SEO',
  'Search Ads',
  'Social Ads',
  'Tracking & Data',
] as const;

const BUDGETS = [
  '< 3 k€',
  '3–10 k€',
  '10–30 k€',
  '30 k€+',
] as const;

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [selectedLevers, setSelectedLevers] = useState<string[]>(['Audit SEO']);
  const [selectedBudget, setSelectedBudget] = useState<string>('3–10 k€');
  const [challenge, setChallenge] = useState<CaptchaChallenge | null>(null);
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');

  const refreshCaptcha = useCallback(async () => {
    const next = await fetchCaptchaChallenge();
    setChallenge(next);
    setCaptchaInput('');
    setCaptchaError(null);
  }, []);

  useEffect(() => {
    void refreshCaptcha();
  }, [refreshCaptcha]);

  const toggleLever = (lever: string) => {
    setSelectedLevers((prev) =>
      prev.includes(lever)
        ? prev.length > 1
          ? prev.filter((item) => item !== lever)
          : prev
        : [...prev, lever]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    if (honeypot.trim() !== '') {
      setCaptchaError('Vérification anti-spam échouée.');
      return;
    }

    const expected = expectedAnswer(challenge);
    const parsed = Number.parseInt(captchaInput.trim(), 10);
    if (!challenge || expected === null || Number.isNaN(parsed) || parsed !== expected) {
      setCaptchaError('Résultat incorrect, veuillez réessayer.');
      await refreshCaptcha();
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);

    setCaptchaError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          source: 'contact-page',
          name: String(formData.get('name') || ''),
          email: String(formData.get('email') || ''),
          phone: String(formData.get('phone') || ''),
          website: String(formData.get('website') || ''),
          message: String(formData.get('message') || ''),
          levers: selectedLevers,
          budget: selectedBudget,
          honeypot,
          captchaToken: challenge.token,
          captchaAnswer: captchaInput.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        code?: string;
        message?: string;
      };

      if (!response.ok) {
        const msg =
          data.error ||
          "Une erreur est survenue lors de l'envoi. Veuillez réessayer.";
        if (data.code === 'INVALID_CAPTCHA') {
          setCaptchaError(msg);
          await refreshCaptcha();
        } else {
          setSubmitError(msg);
          toast.error(msg);
        }
        return;
      }

      setSuccess(true);
      toast.success(data.message || 'Demande envoyée à contact@reflexeo.net.');
      form.reset();
      await refreshCaptcha();
    } catch {
      const msg =
        "Impossible de joindre le serveur d'envoi. Veuillez réessayer.";
      setSubmitError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-10 md:py-12 px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Compact Editorial Guidance Column */}
        <div className="lg:col-span-4 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="font-semibold text-[#1D4ED8]">Brief projet</span>
              <span aria-hidden="true">·</span>
              <span>Réponse sous 24h</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-display tracking-tight text-[#0B132B] text-balance">
              Parlons de votre croissance
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Un consultant senior analyse votre site et prépare un pré-diagnostic avant notre échange.
            </p>
          </div>

          <div className="border-t border-slate-200 divide-y divide-slate-200">
            {[
              { num: '01.', title: 'Pré-audit offert sous 24h' },
              { num: '02.', title: 'Priorisation orientée ROI' },
              { num: '03.', title: 'Échange direct avec un expert senior' },
            ].map((step) => (
              <div key={step.num} className="py-2.5 flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-[#1D4ED8] tabular-nums shrink-0">
                  {step.num}
                </span>
                <span className="text-xs font-semibold text-[#0B132B]">{step.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Compact Editorial Form Sheet */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 md:p-7">
          {success ? (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="min-h-[210px] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#0B132B] text-white flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-medium text-[#1D4ED8]">
                    Confirmation · {selectedLevers.join(' / ')}
                  </div>
                  <h3 className="text-xl font-bold font-display tracking-tight text-[#0B132B]">
                    Votre demande a bien été envoyée
                  </h3>
                  <p className="text-slate-600 max-w-md text-xs sm:text-sm leading-relaxed">
                    Votre message a été transmis à contact@reflexeo.net. Un consultant senior vous recontacte sous 24 heures ouvrées.
                  </p>
                </div>
              </div>
              <Button
                onClick={() => setSuccess(false)}
                variant="trendyOutline"
                className="px-5 py-2.5 h-auto text-xs whitespace-nowrap shrink-0"
              >
                Nouvelle demande
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Compact Side-by-Side Lever & Budget Selectors */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-7 space-y-1.5">
                  <div className="text-[11px] font-semibold text-[#0B132B]">
                    Leviers envisagés
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {LEVERS.map((lever) => {
                      const active = selectedLevers.includes(lever);
                      return (
                        <button
                          key={lever}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleLever(lever)}
                          className={`px-2.5 py-1.5 rounded-md border text-[11px] font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                            active
                              ? 'bg-[#0B132B] text-white border-[#0B132B]'
                              : 'bg-[#F7F8FA] text-slate-700 border-slate-200 hover:border-slate-400 hover:text-[#0B132B]'
                          }`}
                        >
                          {lever}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="md:col-span-5 space-y-1.5">
                  <div className="text-[11px] font-semibold text-[#0B132B]">
                    Budget mensuel
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {BUDGETS.map((budget) => {
                      const active = selectedBudget === budget;
                      return (
                        <button
                          key={budget}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedBudget(budget)}
                          className={`px-2 py-1.5 rounded-md border text-[11px] font-mono tabular-nums font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                            active
                              ? 'bg-blue-50 text-[#1D4ED8] border-[#1D4ED8]'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-[#0B132B]'
                          }`}
                        >
                          {budget}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 4-Column Compact Editorial Underline Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-0.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold text-slate-700"
                  >
                    Nom complet
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    className="w-full h-8 bg-transparent border-0 border-b border-slate-300 focus:border-[#1D4ED8] focus:outline-none text-xs sm:text-sm text-[#0B132B] transition-colors"
                  />
                </div>

                <div className="space-y-0.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold text-slate-700"
                  >
                    Email professionnel
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    className="w-full h-8 bg-transparent border-0 border-b border-slate-300 focus:border-[#1D4ED8] focus:outline-none text-xs sm:text-sm text-[#0B132B] transition-colors"
                  />
                </div>

                <div className="space-y-0.5">
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] font-semibold text-slate-700"
                  >
                    Téléphone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    pattern="[0-9+\s().-]{8,20}"
                    title="Veuillez saisir un numéro de téléphone valide"
                    required
                    className="w-full h-8 bg-transparent border-0 border-b border-slate-300 focus:border-[#1D4ED8] focus:outline-none text-xs sm:text-sm text-[#0B132B] transition-colors"
                  />
                </div>

                <div className="space-y-0.5">
                  <label
                    htmlFor="contact-website"
                    className="block text-[11px] font-semibold text-slate-700"
                  >
                    Site web
                  </label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    required
                    className="w-full h-8 bg-transparent border-0 border-b border-slate-300 focus:border-[#1D4ED8] focus:outline-none text-xs sm:text-sm text-[#0B132B] transition-colors"
                  />
                </div>
              </div>

              {/* Compact Context Field */}
              <div className="space-y-1">
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold text-slate-700"
                >
                  Contexte &amp; objectifs
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={2}
                  required
                  className="w-full bg-[#F7F8FA] border border-slate-200 focus:border-[#1D4ED8] focus:bg-white focus:outline-none rounded-lg px-3 py-2 text-xs sm:text-sm text-[#0B132B] resize-none transition-colors"
                />
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
                >
                  {submitError}
                </p>
              )}

              {/* Compact Anti-Bot Captcha + Submit Row */}
              <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-slate-100">
                <FormCaptcha
                  idPrefix="contact"
                  challenge={challenge}
                  value={captchaInput}
                  error={captchaError}
                  honeypot={honeypot}
                  onValueChange={(val) => {
                    setCaptchaInput(val);
                    if (captchaError) setCaptchaError(null);
                  }}
                  onHoneypotChange={setHoneypot}
                  onRefresh={() => void refreshCaptcha()}
                />

                <Button
                  type="submit"
                  disabled={loading}
                  variant="trendy"
                  className="px-5 py-2.5 h-auto text-xs gap-1.5 whitespace-nowrap shrink-0"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Envoi...
                    </>
                  ) : (
                    <>
                      Envoyer ma demande
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
