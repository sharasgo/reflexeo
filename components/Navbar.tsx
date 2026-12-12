'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useContactModal } from '@/lib/contact-context';

export default function Navbar() {
  const { openModal } = useContactModal();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/80 bg-[#F7F8FA]/85 backdrop-blur-md">
      <nav
        aria-label="Navigation principale"
        className="max-w-7xl mx-auto flex justify-between items-center gap-8 px-6 md:px-10 py-4"
      >
        <Link
          href="/"
          className="text-base md:text-[1.2rem] font-extrabold uppercase tracking-[0.12em] font-logo text-[#0B132B] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
        >
          Reflexeo
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <Link
            href="/services"
            className="hover:text-[#0B132B] hover:underline underline-offset-8 decoration-[#1D4ED8] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Expertises
          </Link>
          <Link
            href="/solutions"
            className="hover:text-[#0B132B] hover:underline underline-offset-8 decoration-[#1D4ED8] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Dispositifs
          </Link>
          <Link
            href="/seo-audit"
            className="hover:text-[#0B132B] hover:underline underline-offset-8 decoration-[#1D4ED8] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Audit SEO
          </Link>
          <Link
            href="/agence"
            className="hover:text-[#0B132B] hover:underline underline-offset-8 decoration-[#1D4ED8] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Méthode
          </Link>
          <Link
            href="/contact"
            className="hover:text-[#0B132B] hover:underline underline-offset-8 decoration-[#1D4ED8] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Rendez-vous
          </Link>
        </div>

        <Button
          onClick={openModal}
          variant="trendy"
          className="px-5 py-2.5 h-auto text-xs whitespace-nowrap shrink-0"
        >
          Démarrer un projet
        </Button>
      </nav>
    </header>
  );
}
