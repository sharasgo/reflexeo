import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import ContactModalButton from '@/components/ContactModalButton';
import InternalLinksSection from '@/components/InternalLinksSection';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Services',
  description:
    "Découvrez nos services d'acquisition digitale : SEO technique, Google Ads, Meta Ads, CRO et architecture data pour accélérer votre ROI.",
  path: '/services',
});

const coreServices = [
  {
    code: '01',
    name: 'SEO & Audit',
    href: '/seo-audit',
    summary:
      'Audit technique approfondi, architecture sémantique, Core Web Vitals et netlinking de puissance pour capter un trafic organique qualifié.',
    deliverables: ['Audit logs & crawl', 'Roadmap sémantique', 'Optimisation On-Page', 'Autorité & Netlinking'],
  },
  {
    code: '02',
    name: 'Meta Ads',
    href: '/meta-ads',
    summary:
      'Campagnes Facebook et Instagram axées performance : production créative UGC, tracking CAPI server-side et scaling rentable du ROAS.',
    deliverables: ['Creative Testing', 'Tracking CAPI', 'Retargeting dynamique', 'Pilotage ROAS temps réel'],
  },
  {
    code: '03',
    name: 'Google Ads',
    href: '/google-ads',
    summary:
      'Architecture SEA Search, Shopping et Performance Max optimisée autour du Quality Score et de la rentabilité nette de chaque conversion.',
    deliverables: ['Search & Shopping', 'Performance Max', 'Optimisation Quality Score', 'Reporting live'],
  },
  {
    code: '04',
    name: 'Data & Analytics',
    href: '/data-multicanal',
    summary:
      'Collecte server-side conforme RGPD, modèles d’attribution multi-touch et tableaux de bord unifiés pour piloter votre croissance par les faits.',
    deliverables: ['GTM Server-Side', 'Attribution MTA', 'Dashboards KPI unifiés', 'Conformité CMP & RGPD'],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B]">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'Services', path: '/services' }])} />
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-[#1D4ED8] mb-4">
            Expertises &amp; Acquisition
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-[#0B132B] mb-6 text-balance">
            Nos services d&apos;acquisition
          </h1>
          <div className="max-w-3xl space-y-8">
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Reflexeo orchestre vos leviers Search, Social Ads et Data dans une même mécanique de croissance. Chaque pôle est piloté par des consultants seniors orientés marge et retour sur investissement.
            </p>
            <div className="flex flex-wrap gap-4">
              <ContactModalButton className="px-7 py-3.5 text-sm">
                Demander un audit global
              </ContactModalButton>
              <Link
                href="/solutions"
                className={cn(buttonVariants({ variant: 'trendyOutline' }), 'px-7 py-3.5 h-auto text-sm')}
              >
                Voir nos solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-slate-500 mb-10">
            Nos 4 pôles d&apos;excellence
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coreServices.map((service) => (
              <div
                key={service.code}
                className="bg-white border border-slate-200 hover:border-[#1D4ED8]/50 rounded-xl p-8 md:p-10 flex flex-col justify-between gap-8 transition-colors group"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#1D4ED8] tabular-nums">
                      {service.code}
                    </span>
                    <span className="text-slate-500">Pôle Senior</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold font-display tracking-tight text-[#0B132B]">
                    {service.name}
                  </h2>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                    {service.summary}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs font-medium text-slate-700"
                      >
                        <span className="w-1.5 h-1.5 bg-[#1D4ED8] rounded-full shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={service.href}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] hover:text-[#0B132B] transition-colors pt-5 border-t border-slate-100"
                >
                  Explorer {service.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto rounded-2xl bg-[#0B132B] text-white p-10 md:p-14 grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs font-medium text-blue-300">Synergie multi-leviers</div>
            <h2 className="text-2xl md:text-4xl font-bold font-display tracking-tight text-balance">
              Une exécution synchronisée entre organique et payant
            </h2>
            <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
              En croisant les requêtes rentables Google Ads avec votre feuille de route SEO et les créatives gagnantes Meta Ads, nous réduisons votre coût d&apos;acquisition global tout en accélérant votre croissance.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href="/etudes-de-cas"
              className={cn(
                buttonVariants({ variant: 'trendy' }),
                'px-6 py-3.5 h-auto text-sm bg-[#1D4ED8] hover:bg-blue-600 text-white'
              )}
            >
              Consulter nos études de cas
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Prendre contact
            </Link>
          </div>
        </div>
      </section>

      <InternalLinksSection
        links={[
          {
            href: '/solutions',
            label: 'Solutions',
            tag: 'Par secteur',
            summary: 'Dispositifs de croissance adaptés aux enjeux E-commerce, SaaS B2B et Lead Generation.',
          },
          {
            href: '/etudes-de-cas',
            label: 'Études de cas',
            tag: 'Résultats',
            summary: 'Performances mesurées en trafic organique, ROAS et chiffre d’affaires incrémental.',
          },
          {
            href: '/a-propos',
            label: 'À propos',
            tag: 'Vision',
            summary: 'La culture data-driven et les experts seniors qui accompagnent votre croissance.',
          },
          {
            href: '/contact',
            label: 'Contact',
            tag: 'Audit',
            summary: 'Échangez directement avec un consultant Reflexeo sur vos objectifs d’acquisition.',
          },
        ]}
      />

      <Footer />
    </main>
  );
}
