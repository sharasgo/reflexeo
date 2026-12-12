import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import ContactModalButton from '@/components/ContactModalButton';
import InternalLinksSection from '@/components/InternalLinksSection';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Data & Analytics',
  description:
    "Infrastructure tracking server-side, attribution multi-touch et dashboards sur mesure pour piloter votre croissance omnicanale par la data.",
  path: '/data-multicanal',
});

export default function DataPage() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B]">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'Data & Analytics', path: '/data-multicanal' }])} />
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-[#1D4ED8] mb-4">
            Intelligence &amp; Analytics
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-[#0B132B] mb-8 text-balance">
            Data &amp; Attribution Multi-Canal
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
                Une croissance durable repose sur la qualité de vos signaux. Nous unifions vos sources de données pour bâtir des stratégies d&apos;acquisition transversales et prédictives.
              </p>
              <ContactModalButton className="px-7 py-3.5 text-sm w-fit">
                Auditer mon tracking
              </ContactModalButton>
            </div>
            <div className="lg:col-span-5 grid grid-cols-1 gap-2.5">
              {[
                { label: 'Infrastructure Server-Side', href: '#infrastructure', num: '01' },
                { label: 'Dashboarding Temps Réel', href: '#dashboarding', num: '02' },
                { label: 'Attribution Multi-Touch', href: '#attribution', num: '03' },
                { label: 'Analyse Prédictive', href: '#predictive', num: '04' },
                { label: 'Pilotage Omnicanal', href: '#omnichannel', num: '05' },
              ].map((pillar) => (
                <a
                  key={pillar.label}
                  href={pillar.href}
                  className="py-3.5 px-5 rounded-lg border border-slate-200 bg-white hover:border-[#1D4ED8] transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#1D4ED8] tabular-nums">
                      {pillar.num}
                    </span>
                    <span className="text-sm font-semibold text-[#0B132B] group-hover:text-[#1D4ED8] transition-colors">
                      {pillar.label}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] group-hover:translate-x-0.5 transition-all" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto space-y-20">
          {/* 01. Infrastructure */}
          <div id="infrastructure" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-mono font-bold text-[#1D4ED8]">01. Infrastructure</div>
              <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-[#0B132B]">
                Architecture de données Server-Side
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Nous construisons une infrastructure de collecte robuste, conforme RGPD (GTM Server-Side, CMP) et capable de nourrir les algorithmes publicitaires avec des signaux fiables.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-xl border border-slate-200 bg-white">
                  <div className="text-xs font-semibold text-[#1D4ED8] mb-1">Tracking</div>
                  <div className="text-sm text-slate-700 font-medium">CAPI, Pixel, SDK</div>
                </div>
                <div className="p-5 rounded-xl border border-slate-200 bg-white">
                  <div className="text-xs font-semibold text-[#1D4ED8] mb-1">Privacy</div>
                  <div className="text-sm text-slate-700 font-medium">CMP, RGPD Compliance</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-video rounded-xl border border-slate-200 overflow-hidden bg-[#0B132B] relative">
                <img
                  src="/images/architecture-data-stream.jpg"
                  alt="Architecture de données server-side et flux de signaux omnicanaux Reflexeo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/75 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-white/90">
                  <span>Architecture Stream</span>
                  <span className="text-blue-300">Server-Side · CAPI</span>
                </div>
              </div>
            </div>
          </div>

          {/* 02. Dashboarding */}
          <div id="dashboarding" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 lg:order-2 space-y-5">
              <div className="text-xs font-mono font-bold text-[#1D4ED8]">02. Dashboarding</div>
              <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-[#0B132B]">
                Pilotage temps réel
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Centralisez vos indicateurs business dans des cockpits sur mesure (BigQuery, Looker Studio, Power BI). Suivez votre MER, votre marge nette et vos conversions en un coup d&apos;œil.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  'Connecteurs natifs GA4, Google Ads, Meta & CRM',
                  'Alerting automatique sur dérive de CPA / ROAS',
                  'Vues Direction Générale & Opérationnelle',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-[#1D4ED8] rounded-full shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6 lg:order-1 p-8 rounded-xl border border-slate-200 bg-white space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 text-xs">
                <span className="font-semibold text-[#0B132B]">Executive Cockpit</span>
                <span className="font-mono text-[#1D4ED8] font-semibold">BigQuery · Looker</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Blended ROAS', value: '3,6x', delta: '+14%' },
                  { label: 'CAC Net', value: '54 €', delta: '-18%' },
                  { label: 'CA Attribué', value: '640 k€', delta: '+31%' },
                ].map((kpi) => (
                  <div key={kpi.label} className="p-4 rounded-lg bg-[#F7F8FA] border border-slate-200 space-y-1">
                    <div className="text-[11px] text-slate-500">{kpi.label}</div>
                    <div className="text-xl font-bold font-mono tabular-nums text-[#0B132B]">{kpi.value}</div>
                    <div className="text-xs font-mono font-semibold text-[#1D4ED8] tabular-nums">{kpi.delta}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-end gap-2 h-24 pt-2">
                {[38, 45, 42, 58, 64, 61, 76, 82, 79, 91, 95, 100].map((height, idx) => (
                  <div key={idx} className="flex-1 bg-slate-100 rounded-t h-full flex items-end overflow-hidden">
                    <div className="w-full bg-[#1D4ED8] rounded-t" style={{ height: `${height}%` }} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 03, 04, 05 Structured Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div id="attribution" className="scroll-mt-28 p-8 rounded-xl border border-slate-200 bg-white space-y-4">
              <div className="text-xs font-mono font-bold text-[#1D4ED8]">03. Attribution</div>
              <h2 className="text-xl font-bold font-display text-[#0B132B]">Modèles Multi-Touch</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dépassez le dernier clic grâce aux modèles d&apos;attribution multi-touch (MTA), à l&apos;analyse LTV et aux tests de géo-incrémentalité.
              </p>
            </div>
            <div id="predictive" className="scroll-mt-28 p-8 rounded-xl border border-slate-200 bg-white space-y-4">
              <div className="text-xs font-mono font-bold text-[#1D4ED8]">04. Prédictif</div>
              <h2 className="text-xl font-bold font-display text-[#0B132B]">Scoring &amp; Prévisionnel</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Anticipez la valeur client à 12 mois, identifiez les cohortes les plus rentables et pilotez vos enchères sur la marge prédite.
              </p>
            </div>
            <div id="omnichannel" className="scroll-mt-28 p-8 rounded-xl border border-slate-200 bg-white space-y-4">
              <div className="text-xs font-mono font-bold text-[#1D4ED8]">05. Omnicanal</div>
              <h2 className="text-xl font-bold font-display text-[#0B132B]">Orchestration unifiée</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Synchronisez vos signaux CRM, SEO, Google Ads et Meta Ads pour arbitrer vos investissements sur le chiffre d&apos;affaires incrémental réel.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-10 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-xs font-semibold text-[#1D4ED8]">Visualisation décisionnelle</div>
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-[#0B132B]">
            Décidez avec des faits, pas des intuitions
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Nous concevons des dashboards sur mesure unifiant vos KPIs SEO, SEA et Social Ads pour piloter votre croissance au quotidien.
          </p>
          <div className="pt-2">
            <ContactModalButton className="px-7 py-3.5 text-sm">
              Voir un exemple de dashboard Reflexeo
            </ContactModalButton>
          </div>
        </div>
      </section>

      <InternalLinksSection
        links={[
          {
            href: '/services',
            label: 'Services',
            tag: 'Pôles',
            summary: 'Découvrez nos 4 pôles complémentaires : SEO, Meta Ads, Google Ads et Data.',
          },
          {
            href: '/seo-audit',
            label: 'SEO & Audit',
            tag: 'Organique',
            summary: 'Audits techniques et suivi de logs pour fiabiliser votre visibilité Search.',
          },
          {
            href: '/solutions',
            label: 'Solutions',
            tag: 'Croissance',
            summary: 'Feuilles de route d’acquisition adaptées à votre business model.',
          },
          {
            href: '/contact',
            label: 'Contact',
            tag: 'Audit Data',
            summary: 'Faites auditer votre tracking server-side et votre attribution par nos ingénieurs.',
          },
        ]}
      />

      <Footer />
    </main>
  );
}
