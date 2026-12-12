'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import TrustCarousel from './TrustCarousel';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useContactModal } from '@/lib/contact-context';

export default function Hero() {
  const { openModal } = useContactModal();

  return (
    <section className="pt-20 md:pt-28 pb-16 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Asymmetric Architectural Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pt-6 md:pt-10 pb-14 md:pb-20">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-xs font-medium text-slate-500">
                <span className="text-[#1D4ED8] font-semibold">Paris &amp; Europe</span>
                <span aria-hidden="true">·</span>
                <span>SEO Technique</span>
                <span aria-hidden="true">·</span>
                <span>Paid Media &amp; Data</span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-5xl lg:text-[3.65rem] font-bold leading-[1.04] tracking-tight font-display text-[#0B132B] text-balance"
              >
                L&apos;ingénierie d&apos;acquisition qui transforme vos signaux en{' '}
                <span className="text-[#1D4ED8]">croissance mesurable</span>.
              </motion.h1>

              <p className="text-base md:text-lg text-slate-600 max-w-xl leading-relaxed">
                Reflexeo réunit ingénieurs SEO, media buyers certifiés et architectes data pour bâtir des moteurs d&apos;acquisition rentables sur Google, Meta et vos tunnels de conversion.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button
                  onClick={openModal}
                  variant="trendy"
                  className="px-7 py-3.5 h-auto text-sm"
                >
                  Demander un audit flash
                </Button>

                <Link
                  href="/etudes-de-cas"
                  className={cn(
                    buttonVariants({ variant: 'trendyOutline' }),
                    'px-6 py-3.5 h-auto text-sm gap-2'
                  )}
                >
                  Voir nos résultats
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
              <span>Google Partner Premier</span>
              <span aria-hidden="true">·</span>
              <span>Meta Business Partner</span>
              <span aria-hidden="true">·</span>
              <span>Certifié QASEO</span>
            </div>
          </div>

          {/* Right Architectural Studio Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] lg:min-h-[460px] rounded-xl overflow-hidden border border-slate-200 bg-gradient-to-br from-[#0B132B] via-[#132248] to-[#1D4ED8]">
              <img
                src="/images/hero-reflexeo-studio.jpg"
                alt="Studio de stratégie digitale et d'acquisition Reflexeo à Paris"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/80 via-[#0B132B]/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white">
                <div>
                  <div className="text-xs font-medium text-blue-200">
                    Studio Stratégie &amp; Performance
                  </div>
                  <div className="text-lg font-display font-semibold tracking-tight mt-0.5">
                    Pilotage unifié Organique, Paid &amp; Attribution
                  </div>
                </div>
                <div className="hidden sm:block text-right font-mono tabular-nums text-xs text-white/80 shrink-0">
                  <div>7 ans d&apos;expertise</div>
                  <div className="text-blue-300">Équipe senior</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Quantified Proof Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white rounded-xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {[
            { value: '+64%', label: 'Croissance organique médiane', detail: 'Sur 12 mois glissants' },
            { value: '6,8 M€', label: "Chiffre d'affaires attribué", detail: 'Portefeuille clients actif' },
            { value: '89%', label: 'Rétention annuelle', detail: 'Partenariats long terme' },
            { value: '3,6x', label: 'ROAS consolidé moyen', detail: 'Google Ads & Meta Ads' },
          ].map((metric) => (
            <div key={metric.label} className="p-6 md:p-7 space-y-1.5">
              <div className="text-3xl md:text-4xl font-bold font-mono tabular-nums tracking-tight text-[#0B132B]">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[#0B132B]">{metric.label}</div>
              <div className="text-xs text-slate-500">{metric.detail}</div>
            </div>
          ))}
        </div>

        {/* Quiet Partner Marquee */}
        <div className="pt-12">
          <div className="text-xs font-medium text-slate-500 mb-4">
            Ils nous confient leur acquisition
          </div>
          <TrustCarousel compact />
        </div>
      </div>
    </section>
  );
}
