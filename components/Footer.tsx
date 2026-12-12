'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const [loading, setLoading] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      toast.success('Merci pour votre inscription à la newsletter.');
      (e.target as HTMLFormElement).reset();
    }, 800);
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
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                required
                placeholder="votre@entreprise.com"
                className="bg-white/5 border border-white/15 rounded-md px-3.5 py-2.5 text-xs text-white w-full focus:outline-none focus:border-blue-400 placeholder:text-slate-500"
              />
              <Button
                type="submit"
                disabled={loading}
                variant="trendy"
                className="w-full py-2.5 h-auto text-xs bg-[#1D4ED8] hover:bg-blue-600 text-white"
              >
                {loading ? 'Inscription...' : "S'inscrire à la veille"}
              </Button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xs text-slate-400">
            © {new Date().getFullYear()}{' '}
            <span className="text-[8px] font-logo font-extrabold tracking-[0.16em] text-slate-200">
              REFLEXEO
            </span>{' '}
            · Tous droits réservés.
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
