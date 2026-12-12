import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import ContactModalButton from '@/components/ContactModalButton';
import InternalLinksSection from '@/components/InternalLinksSection';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Meta Ads',
  description:
    "Campagnes Meta Ads haute performance sur Facebook et Instagram : créatives UGC, tracking CAPI et retargeting dynamique orientés ROAS.",
  path: '/meta-ads',
});

export default function MetaAdsPage() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B]">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'Meta Ads', path: '/meta-ads' }])} />
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-[#1D4ED8] mb-4">
            Performance &amp; Social Ads
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-[#0B132B] mb-6 text-balance">
            Meta Ads haute performance
          </h1>
          <div className="max-w-3xl space-y-8">
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Dominez l&apos;attention sur Facebook et Instagram. Nous concevons des campagnes Meta Ads qui transforment l&apos;intérêt social en retour sur investissement mesurable.
            </p>
            <ContactModalButton className="px-7 py-3.5 text-sm w-fit">
              Demander une estimation Meta
            </ContactModalButton>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-10 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <div className="text-xs font-semibold text-[#1D4ED8]">Investissement</div>
            <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-[#0B132B]">
              Comment est structuré votre budget Meta ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { label: 'Creative Setup', value: 'Sur devis', sub: 'Adsets & copywriting' },
              { label: 'Media Buying', value: '% Spend', sub: 'Optimisation CAPI' },
              { label: 'Reporting', value: 'Temps réel', sub: 'Social data viz' },
            ].map((box) => (
              <div
                key={box.label}
                className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-8 text-center space-y-2"
              >
                <div className="text-xs font-semibold text-[#1D4ED8]">{box.label}</div>
                <div className="text-2xl font-bold font-display text-[#0B132B]">{box.value}</div>
                <div className="text-xs text-slate-500">{box.sub}</div>
              </div>
            ))}
          </div>

          <p className="text-sm text-slate-600 text-center max-w-2xl mx-auto leading-relaxed">
            La performance sur Meta dépend de la qualité de vos créatives et de la fiabilité de votre tracking. Nous optimisons chaque euro investi pour réduire votre coût d&apos;acquisition.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="text-xs font-semibold text-[#1D4ED8]">Autorité créative</div>
            <h2 className="text-3xl md:text-5xl font-bold font-display leading-tight tracking-tight text-[#0B132B] text-balance">
              La créative est le nouveau ciblage
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Dans un environnement post-iOS14, l&apos;algorithme Meta s&apos;appuie sur l&apos;engagement réel de vos formats et la qualité des signaux serveur.
            </p>
            <ul className="space-y-3">
              {[
                'User Generated Content (UGC)',
                'Motion Design haute conversion',
                'Tracking CAPI (Conversions API)',
                'Stratégie de retargeting dynamique',
              ].map((pill) => (
                <li key={pill} className="flex items-center gap-3 text-sm font-medium text-[#0B132B]">
                  <span className="w-1.5 h-1.5 bg-[#1D4ED8] rounded-full shrink-0" />
                  {pill}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-8 md:p-10 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <span className="text-xs font-semibold text-[#0B132B]">Qualité des signaux Meta</span>
              <span className="text-xs font-mono text-[#1D4ED8] font-semibold">CAPI Server-Side</span>
            </div>
            <div className="space-y-5">
              {[
                { label: 'Event Match Quality', val: 84 },
                { label: 'Taux de rétention hook 3s', val: 41 },
                { label: 'Couverture retargeting', val: 78 },
              ].map((row) => (
                <div key={row.label} className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-600">{row.label}</span>
                    <span className="font-mono font-bold tabular-nums text-[#0B132B]">{row.val}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-[#1D4ED8] rounded-full"
                      style={{ width: `${row.val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto rounded-2xl bg-[#0B132B] text-white p-10 md:p-14 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-medium text-blue-300">Label de confiance</div>
            <h2 className="text-2xl md:text-4xl font-bold font-display tracking-tight">
              Reflexeo, votre agence Meta Business Partner
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              En tant que partenaire certifié, nous disposons d&apos;un accès privilégié au support Meta et aux nouvelles solutions publicitaires avant leur déploiement global.
            </p>
          </div>
          <div className="px-8 py-6 rounded-xl border border-white/15 bg-white/5 font-display font-bold text-xl tracking-tight text-white shrink-0">
            Meta Business Partner
          </div>
        </div>
      </section>

      <InternalLinksSection
        links={[
          {
            href: '/google-ads',
            label: 'Google Ads',
            tag: 'Paid Search',
            summary: 'Captez la demande intentionniste sur Google en complément de vos campagnes Social.',
          },
          {
            href: '/data-multicanal',
            label: 'Data & Analytics',
            tag: 'CAPI & Tracking',
            summary: 'Fiabilisez vos signaux conversions server-side pour nourrir l’algorithme Meta.',
          },
          {
            href: '/etudes-de-cas',
            label: 'Études de cas',
            tag: 'ROAS',
            summary: 'Résultats mesurés sur des marques e-commerce et DNVB accompagnées par Reflexeo.',
          },
          {
            href: '/services',
            label: 'Services',
            tag: 'Expertises',
            summary: 'Découvrez l’ensemble de nos leviers d’acquisition digitale orientés rentabilité.',
          },
        ]}
      />

      <Footer />
    </main>
  );
}
