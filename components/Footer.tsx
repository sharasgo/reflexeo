'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export default function Footer() {
  const [loading, setLoading] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get('email') || '').trim();
    const honeypot = String(formData.get('company_fax') || '');

    setLoading(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'newsletter',
          email,
          honeypot,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        toast.error(
          data.error ||
            "Impossible de finaliser l'inscription pour le moment."
        );
        return;
      }

      toast.success(data.message || 'Inscription transmise à contact@reflexeo.net.');
      form.reset();
    } catch {
      toast.error("Impossible de joindre le serveur d'envoi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#0B132B] text-white pt-20 pb-12 px-6 md:px-12 border-t border-slate-800 mt-auto font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-5">
            <Link href="/" className="inline-block group">
              <span className="text-[1.2rem] md:text-2xl font-extrabold uppercase tracking-[0.12em] font-logo text-white group-hover:text-blue-400 transition-colors">
                Reflexeo
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              L&apos;ingénierie data-driven au service de votre croissance organique et payante. Paris &amp; accompagnement Europe.
            </p>
            <div className="text-xs text-slate-400 font-mono">
              contact@reflexeo.net
            </div>
          </div>

          <nav aria-label="Pôles et leviers" className="space-y-4">
            <div className="text-xs font-semibold text-slate-400 tracking-wide">Pôles &amp; Leviers</div>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/services" className="hover:text-white transition-colors">Expertises</Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-white transition-colors">Dispositifs</Link>
              </li>
              <li>
                <Link href="/seo-audit" className="hover:text-white transition-colors">Audit SEO</Link>
              </li>
              <li>
                <Link href="/meta-ads" className="hover:text-white transition-colors">Social Ads</Link>
              </li>
              <li>
                <Link href="/google-ads" className="hover:text-white transition-colors">Search Ads</Link>
              </li>
              <li>
                <Link href="/data-multicanal" className="hover:text-white transition-colors">Tracking &amp; Data</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Maison Reflexeo" className="space-y-4">
            <div className="text-xs font-semibold text-slate-400 tracking-wide">Maison Reflexeo</div>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/agence" className="hover:text-white transition-colors">Méthode</Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-white transition-colors">Vision</Link>
              </li>
              <li>
                <Link href="/etudes-de-cas" className="hover:text-white transition-colors">Réalisations</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">Publications</Link>
              </li>
              <li>
                <Link href="/carrieres" className="hover:text-white transition-colors">Recrutement</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">Rendez-vous</Link>
              </li>
            </ul>
          </nav>

          <div className="space-y-4">
            <div className="text-xs font-semibold text-slate-400 tracking-wide">Veille mensuelle</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Recevez nos analyses techniques sur les évolutions Google Search, Meta CAPI et l&apos;attribution.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="footer-company-fax">Ne pas remplir</label>
                <input
                  id="footer-company-fax"
                  name="company_fax"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <label
                htmlFor="footer-newsletter-email"
                className="block text-[11px] font-medium text-slate-300"
              >
                Email professionnel
              </label>
              <div className="flex items-center gap-2 border-b border-white/25 focus-within:border-blue-400 pb-1.5 transition-colors">
                <input
                  id="footer-newsletter-email"
                  name="email"
                  type="email"
                  required
                  className="bg-transparent border-0 px-0 py-1 text-xs text-white w-full focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 hover:text-white disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 py-1"
                >
                  {loading ? 'Envoi...' : "S'inscrire"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-slate-500">
                1 envoi par mois · Désinscription en un clic.
              </p>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xs text-slate-400">
            © {new Date().getFullYear()} Reflexeo · Tous droits réservés.
          </div>
          <div className="flex gap-6 text-xs text-slate-400">
            <Link href="/mentions-legales" className="hover:text-white transition-colors">
              Mentions Légales
            </Link>
            <Link href="/confidentialite" className="hover:text-white transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
