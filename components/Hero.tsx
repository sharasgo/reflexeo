'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import TrustCarousel from './TrustCarousel';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useContactModal } from '@/lib/contact-context';

const metrics = [
  {
    value: '+64%',
    label: 'Croissance organique médiane',
    detail: 'Sur 12 mois glissants',
  },
  {
    value: '6,8 M€',
    label: "Chiffre d'affaires attribué",
    detail: 'Portefeuille clients actif',
  },
  {
    value: '89%',
    label: 'Rétention annuelle',
    detail: 'Partenariats long terme',
  },
  {
    value: '3,6x',
    label: 'ROAS consolidé moyen',
    detail: 'Google Ads & Meta Ads',
  },
];

export default function Hero() {
  const { openModal } = useContactModal();

  return (
    <section className="pt-24 md:pt-[104px] pb-16 md:pb-20 border-b border-slate-200 bg-gradient-to-b from-white via-[#F7F8FA] to-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Centered Mainstream Hero Header */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-semibold text-[#1D4ED8]">Paris &amp; Europe</span>
            <span aria-hidden="true">·</span>
            <span>SEO Technique</span>
            <span aria-hidden="true">·</span>
            <span>Google &amp; Meta Ads</span>
            <span aria-hidden="true">·</span>
            <span>Tracking &amp; Data</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.08] tracking-tight font-display text-[#0B132B] text-balance"
          >
            Accélérez votre acquisition digitale avec une{' '}
            <span className="text-[#1D4ED8]">croissance mesurable</span>.
          </motion.h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Nos consultants seniors en SEO technique, Paid Media et data pilotent vos leviers d&apos;acquisition pour générer plus de revenus qualifiés et optimiser votre rentabilité.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Button
              onClick={openModal}
              variant="trendy"
              className="px-7 py-3.5 h-auto text-sm whitespace-nowrap shrink-0"
            >
              Demander un audit flash
            </Button>

            <Link
              href="/etudes-de-cas"
              className={cn(
                buttonVariants({ variant: 'trendyOutline' }),
                'px-6 py-3.5 h-auto text-sm gap-2 whitespace-nowrap shrink-0'
              )}
            >
              Réalisations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500">
            <span>Google Partner Premier</span>
            <span aria-hidden="true">·</span>
            <span>Meta Business Partner</span>
            <span aria-hidden="true">·</span>
            <span>Certifié QASEO</span>
            <span aria-hidden="true">·</span>
            <span>Réponse sous 24h</span>
          </div>
        </div>

        {/* Clean Mainstream 4-Column Proof Strip */}
        <div className="mt-14 md:mt-16 grid grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {metrics.map((metric) => (
            <div key={metric.label} className="p-6 md:p-8 text-center space-y-1.5">
              <div className="text-3xl md:text-4xl font-bold font-mono tabular-nums tracking-tight text-[#1D4ED8]">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[#0B132B]">{metric.label}</div>
              <div className="text-xs text-slate-500">{metric.detail}</div>
            </div>
          ))}
        </div>

        {/* Centered Partner Marquee */}
        <div className="mt-12 md:mt-14">
          <div className="text-xs font-medium text-slate-500 text-center mb-5">
            Ils nous confient leur acquisition
          </div>
          <TrustCarousel compact />
        </div>
      </div>
    </section>
  );
}
