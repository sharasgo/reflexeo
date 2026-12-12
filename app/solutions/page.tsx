import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import ContactModalButton from '@/components/ContactModalButton';
import InternalLinksSection from '@/components/InternalLinksSection';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Solutions',
  description:
    "Des solutions de croissance digitale sur mesure pour e-commerce, SaaS B2B et marques ambitieuses : acquisition rentable et scaling durable.",
  path: '/solutions',
});

const solutions = [
  {
    index: '01',
    segment: 'E-Commerce & Retail',
    kpi: '3,8x ROAS moyen',
    description:
      'Optimisation des flux produits Shopping, architecture SEO de catalogues volumineux et campagnes Meta Ads dynamiques pour maximiser le panier moyen et la récurrence.',
    links: [
      { label: 'SEO & Audit', href: '/seo-audit' },
      { label: 'Meta Ads', href: '/meta-ads' },
    ],
  },
  {
    index: '02',
    segment: 'SaaS & Tech B2B',
    kpi: '-24% Coût par SQL',
    description:
      'Stratégie éditoriale orientée intention décisionnelle, campagnes Google Search à forte intention et attribution multi-touch reliée à votre CRM pour accélérer le pipeline.',
    links: [
      { label: 'Google Ads', href: '/google-ads' },
      { label: 'Data & Analytics', href: '/data-multicanal' },
    ],
  },
  {
    index: '03',
    segment: 'Lead Generation & Services',
    kpi: '+75% Leads qualifiés',
    description:
      'Tunnels de conversion à haute vélocité, landing pages testées en continu et ciblage granulaire Search & Social pour générer des demandes commerciales qualifiées.',
    links: [
      { label: 'Services', href: '/services' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    index: '04',
    segment: 'Scale-ups & Expansion',
    kpi: 'Multi-marchés UE',
    description:
      'Déploiement international SEO multilingue, gouvernance tracking server-side et allocation budgétaire dynamique pour conquérir de nouveaux marchés sans diluer vos marges.',
    links: [
      { label: 'Data & Analytics', href: '/data-multicanal' },
      { label: 'Études de cas', href: '/etudes-de-cas' },
    ],
  },
];

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B]">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'Solutions', path: '/solutions' }])} />
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-[#1D4ED8] mb-4">
            Architectures de croissance
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-[#0B132B] mb-6 text-balance">
            Solutions par modèle économique
          </h1>
          <div className="max-w-3xl space-y-8">
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Chaque modèle économique exige un mix d&apos;acquisition spécifique. Nous assemblons nos expertises SEO, Paid Media et Data en feuilles de route calibrées selon vos objectifs de rentabilité.
            </p>
            <ContactModalButton className="px-7 py-3.5 text-sm">
              Construire ma feuille de route
            </ContactModalButton>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto space-y-5">
          {solutions.map((item) => (
            <div
              key={item.index}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 md:p-10 rounded-xl border border-slate-200 bg-white hover:border-[#1D4ED8]/50 transition-colors"
            >
              <div className="lg:col-span-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="font-bold text-[#1D4ED8] tabular-nums">{item.index}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="font-semibold text-[#EA4C23] tabular-nums">{item.kpi}</span>
                </div>
                <h2 className="text-2xl font-bold font-display tracking-tight text-[#0B132B]">
                  {item.segment}
                </h2>
              </div>
              <div className="lg:col-span-5 flex items-center">
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="lg:col-span-3 flex flex-col justify-center gap-2.5 lg:items-end">
                {item.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] hover:text-[#1D4ED8] transition-colors"
                  >
                    {link.label}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <InternalLinksSection
        links={[
          {
            href: '/services',
            label: 'Services',
            tag: 'Expertises',
            summary: 'Détail de nos pôles SEO technique, Google Ads, Meta Ads et Data Analytics.',
          },
          {
            href: '/etudes-de-cas',
            label: 'Études de cas',
            tag: 'Preuves',
            summary: 'Découvrez comment nos clients transforment leurs budgets en croissance mesurable.',
          },
          {
            href: '/agence',
            label: "L'Agence",
            tag: 'Équipe',
            summary: 'Une structure agile dédiée à la performance brute et au pilotage transparent.',
          },
          {
            href: '/contact',
            label: 'Contact',
            tag: 'Diagnostic',
            summary: 'Planifiez un échange stratégique avec un consultant senior Reflexeo.',
          },
        ]}
      />

      <Footer />
    </main>
  );
}
