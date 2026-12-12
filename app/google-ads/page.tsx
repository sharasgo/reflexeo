import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import ContactModalButton from '@/components/ContactModalButton';
import InternalLinksSection from '@/components/InternalLinksSection';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Google Ads',
  description:
    "Agence certifiée Google Partner : architecture SEA scalable, optimisation du Quality Score et pilotage temps réel pour maximiser votre ROI.",
  path: '/google-ads',
});

export default function GoogleAdsPage() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B]">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'Google Ads', path: '/google-ads' }])} />
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-[#1D4ED8] mb-4">
            Performance &amp; ROI Search
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-[#0B132B] mb-6 text-balance">
            Google Ads &amp; Architecture SEA
          </h1>
          <div className="max-w-3xl space-y-8">
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Déterminez votre budget d&apos;acquisition avec précision. Nos experts Google Ads construisent des dispositifs SEA scalables pour capter la demande commerciale intentionniste.
            </p>
            <ContactModalButton className="px-7 py-3.5 text-sm w-fit">
              Demander une estimation SEA
            </ContactModalButton>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-10 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <div className="text-xs font-semibold text-[#1D4ED8]">Investissement</div>
            <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-[#0B132B]">
              Combien coûte une prestation sur Google Ads ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { label: 'Setup compte', value: 'Sur devis', sub: 'Architecture & tracking' },
              { label: 'Gestion mensuelle', value: '% Spend', sub: 'Optimisation continue' },
              { label: 'Reporting', value: 'Temps réel', sub: 'Data visualization' },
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
            Le coût par clic varie selon la concurrence sectorielle et l&apos;indice de qualité de vos annonces. Nous réalisons un chiffrage sur mesure basé sur vos objectifs de marge.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="text-xs font-semibold text-[#1D4ED8]">Expertise technique</div>
            <h2 className="text-3xl md:text-5xl font-bold font-display leading-tight tracking-tight text-[#0B132B] text-balance">
              Optimisation de votre Quality Score
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Google ne récompense pas uniquement l&apos;enchère la plus haute, mais l&apos;annonceur le plus pertinent. Nous agissons sur les trois piliers du score de qualité :
            </p>
            <ul className="space-y-3">
              {[
                'CTR attendu (Taux de clic)',
                "Pertinence sémantique de l'annonce",
                'Expérience sur la page de destination',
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
              <span className="text-xs font-semibold text-[#0B132B]">Indices Quality Score</span>
              <span className="text-xs font-mono text-[#1D4ED8] font-semibold">Pilotage SEA</span>
            </div>
            <div className="space-y-5">
              {[
                { label: 'Pertinence des annonces', val: 82 },
                { label: 'Performance landing pages', val: 79 },
                { label: 'Part d’impressions absolue', val: 64 },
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
              Reflexeo, votre agence Google Ads Certifiée
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Choisir une agence certifiée Google Partner, c&apos;est s&apos;assurer d&apos;un accompagnement basé sur les meilleures pratiques et d&apos;un accès privilégié aux nouveautés produits.
            </p>
          </div>
          <div className="px-8 py-6 rounded-xl border border-white/15 bg-white/5 font-display font-bold text-xl tracking-tight text-white shrink-0">
            Google Partner
          </div>
        </div>
      </section>

      <InternalLinksSection
        links={[
          {
            href: '/seo-audit',
            label: 'SEO & Audit',
            tag: 'Organique',
            summary: 'Réduisez votre dépendance au CPC en capitalisant sur les requêtes rentables en SEO.',
          },
          {
            href: '/meta-ads',
            label: 'Meta Ads',
            tag: 'Social Ads',
            summary: 'Déployez vos campagnes Facebook et Instagram pour stimuler la demande amont.',
          },
          {
            href: '/solutions',
            label: 'Solutions',
            tag: 'Dispositifs',
            summary: 'Architectures d’acquisition sur mesure pour E-commerce, SaaS B2B et Lead Gen.',
          },
          {
            href: '/contact',
            label: 'Contact',
            tag: 'Estimation',
            summary: 'Obtenez une analyse gratuite de votre compte Google Ads actuel.',
          },
        ]}
      />

      <Footer />
    </main>
  );
}
