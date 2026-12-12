import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import ContactModalButton from '@/components/ContactModalButton';
import InternalLinksSection from '@/components/InternalLinksSection';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'À propos',
  description:
    "Découvrez la vision, les valeurs et l'équipe d'experts seniors derrière Reflexeo, votre partenaire stratégique en acquisition digitale.",
  path: '/a-propos',
});

export default function AProposPage() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B]">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'À propos', path: '/a-propos' }])} />
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-[#1D4ED8] mb-4">
            Manifeste &amp; Leadership
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-[#0B132B] mb-8 text-balance">
            À propos de Reflexeo
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5 text-base md:text-lg text-slate-600 leading-relaxed">
              <p>
                Fondée autour d&apos;une conviction simple — la donnée n&apos;a de valeur que lorsqu&apos;elle se traduit en croissance mesurable — Reflexeo accompagne les entreprises ambitieuses dans la maîtrise de leur acquisition digitale.
              </p>
              <p>
                Nous réunissons au sein d&apos;une équipe exclusivement senior des ingénieurs SEO, des media buyers certifiés et des architectes data. Ensemble, nous éliminons les silos entre organique, payant et analytics.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {[
                { value: '7 ans', label: "D'expertise Search & Paid" },
                { value: '28 M€', label: 'CA attribué pour nos clients' },
                { value: '42', label: 'Clients actifs accompagnés' },
                { value: '89%', label: 'Rétention annuelle' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-xl border border-slate-200 bg-white space-y-1.5"
                >
                  <div className="text-3xl font-bold font-mono tabular-nums text-[#1D4ED8]">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 md:px-10 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: '01',
              title: 'Propriété & Transparence',
              text: 'Vos comptes publicitaires, vos propriétés Analytics et vos données vous appartiennent intégralement. Nos dashboards temps réel exposent chaque euro investi.',
            },
            {
              num: '02',
              title: 'Certifications Élite',
              text: 'Google Partner, Meta Business Partner et certifiés QASEO : nos process suivent les plus hauts standards techniques et réglementaires du marché.',
            },
            {
              num: '03',
              title: 'Culture du ROI',
              text: 'Nous ne vendons pas des impressions. Chaque sprint technique, créatif ou éditorial est priorisé selon son impact direct sur votre chiffre d’affaires.',
            },
          ].map((pillar) => (
            <div
              key={pillar.num}
              className="p-8 rounded-xl border border-slate-200 bg-[#F7F8FA] space-y-4"
            >
              <div className="text-xs font-mono font-bold text-[#1D4ED8] tabular-nums">
                {pillar.num}.
              </div>
              <h2 className="text-xl font-bold font-display tracking-tight text-[#0B132B]">
                {pillar.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{pillar.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 md:px-10 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-[#0B132B] text-balance">
            Envie de collaborer avec nos experts ?
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <ContactModalButton className="px-7 py-3.5 text-sm">
              Démarrer un projet
            </ContactModalButton>
            <Link
              href="/carrieres"
              className={cn(buttonVariants({ variant: 'trendyOutline' }), 'px-7 py-3.5 h-auto text-sm')}
            >
              Rejoindre l&apos;équipe
            </Link>
          </div>
        </div>
      </section>

      <InternalLinksSection
        links={[
          {
            href: '/agence',
            label: "L'Agence",
            tag: 'Méthode',
            summary: 'Notre méthode d’accompagnement en 4 phases et nos engagements de résultats.',
          },
          {
            href: '/etudes-de-cas',
            label: 'Études de cas',
            tag: 'Résultats',
            summary: 'Exemples concrets de croissance organique et payante déployés par nos équipes.',
          },
          {
            href: '/carrieres',
            label: 'Carrières',
            tag: 'Recrutement',
            summary: 'Postes ouverts en SEO technique, Paid Media et Data Intelligence chez Reflexeo.',
          },
          {
            href: '/contact',
            label: 'Contact',
            tag: 'Échange',
            summary: 'Prenez rendez-vous avec un directeur de pôle pour auditer votre stratégie.',
          },
        ]}
      />

      <Footer />
    </main>
  );
}
