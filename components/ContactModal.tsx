'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useContactModal } from '@/lib/contact-context';
import { ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FormCaptcha, {
  type CaptchaChallenge,
  expectedAnswer,
  fetchCaptchaChallenge,
} from '@/components/FormCaptcha';
import { toast } from 'sonner';

const MODAL_LEVERS = [
  'Audit SEO',
  'Search Ads',
  'Social Ads',
  'Tracking & Data',
] as const;

export default function ContactModal() {
  const { isOpen, closeModal } = useContactModal();
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [selectedLever, setSelectedLever] = useState<string>('Audit SEO');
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
    if (isOpen) {
      setSubmitError(null);
      setHoneypot('');
      void refreshCaptcha();
    }
  }, [isOpen, refreshCaptcha]);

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
          source: 'contact-modal',
          name: String(formData.get('name') || ''),
          email: String(formData.get('email') || ''),
          phone: String(formData.get('phone') || ''),
          message: String(formData.get('message') || ''),
          levers: [selectedLever],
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

      toast.success(
        data.message || `Demande (${selectedLever}) envoyée à contact@reflexeo.net.`
      );
      form.reset();
      closeModal();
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
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent className="sm:max-w-xl bg-white border border-slate-200 text-[#0B132B] p-5 sm:p-6 rounded-2xl shadow-xl">
        <DialogHeader className="space-y-1 text-left pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <span className="font-semibold text-[#1D4ED8]">Audit flash offert</span>
            <span aria-hidden="true">·</span>
            <span>Réponse sous 24h</span>
          </div>
          <DialogTitle className="text-lg font-bold font-display tracking-tight text-[#0B132B]">
            Démarrer un projet
          </DialogTitle>
          <DialogDescription className="sr-only">
            Renseignez vos coordonnées et votre levier prioritaire.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
          {/* Compact Priority Lever Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {MODAL_LEVERS.map((lever) => {
              const active = selectedLever === lever;
              return (
                <button
                  key={lever}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedLever(lever)}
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-0.5">
              <label
                htmlFor="modal-name"
                className="block text-[11px] font-semibold text-slate-700"
              >
                Nom complet
              </label>
              <input
                id="modal-name"
                name="name"
                type="text"
                required
                className="w-full h-8 bg-transparent border-0 border-b border-slate-300 focus:border-[#1D4ED8] focus:outline-none text-xs sm:text-sm text-[#0B132B] transition-colors"
              />
            </div>

            <div className="space-y-0.5">
              <label
                htmlFor="modal-email"
                className="block text-[11px] font-semibold text-slate-700"
              >
                Email professionnel
              </label>
              <input
                id="modal-email"
                name="email"
                type="email"
                required
                className="w-full h-8 bg-transparent border-0 border-b border-slate-300 focus:border-[#1D4ED8] focus:outline-none text-xs sm:text-sm text-[#0B132B] transition-colors"
              />
            </div>

            <div className="space-y-0.5">
              <label
                htmlFor="modal-phone"
                className="block text-[11px] font-semibold text-slate-700"
              >
                Téléphone
              </label>
              <input
                id="modal-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                pattern="[0-9+\s().-]{8,20}"
                title="Veuillez saisir un numéro de téléphone valide"
                required
                className="w-full h-8 bg-transparent border-0 border-b border-slate-300 focus:border-[#1D4ED8] focus:outline-none text-xs sm:text-sm text-[#0B132B] transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="modal-message"
              className="block text-[11px] font-semibold text-slate-700"
            >
              Site web &amp; objectifs
            </label>
            <textarea
              id="modal-message"
              name="message"
              rows={5}
              required
              className="w-full min-h-[120px] bg-[#F7F8FA] border border-slate-200 focus:border-[#1D4ED8] focus:bg-white focus:outline-none rounded-lg px-3 py-2.5 text-xs sm:text-sm text-[#0B132B] resize-none transition-colors"
            />
          </div>

          {submitError && (
            <p
              role="alert"
              className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
            >
              {submitError}
            </p>
          )}

          {/* Anti-Bot Captcha + Actions */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
            <FormCaptcha
              idPrefix="modal"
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

            <div className="flex items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={closeModal}
                className="px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-[#0B132B] transition-colors whitespace-nowrap shrink-0"
              >
                Annuler
              </button>
              <Button
                type="submit"
                disabled={loading}
                variant="trendy"
                className="px-5 py-2 h-auto text-xs gap-1.5 whitespace-nowrap shrink-0"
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
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
