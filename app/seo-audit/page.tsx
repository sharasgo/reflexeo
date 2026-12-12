import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import ContactModalButton from '@/components/ContactModalButton';
import InternalLinksSection from '@/components/InternalLinksSection';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'SEO & Audit',
  description:
    "Audit technique SEO complet, stratégie sémantique et netlinking de puissance par Reflexeo pour dominer durablement les résultats Google.",
  path: '/seo-audit',
});

export default function SEOPage() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B]">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'SEO & Audit', path: '/seo-audit' }])} />
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-[#1D4ED8] mb-4">
            Expertise Search &amp; Devis
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-[#0B132B] mb-8 text-balance">
            SEO Technique &amp; Audit Complet
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-8">
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl">
                Obtenez une analyse granulaire de votre visibilité organique. Nos audits techniques et feuilles de route SEO identifient les leviers de croissance immédiats et durables.
              </p>
              <ContactModalButton className="px-7 py-3.5 text-sm w-fit">
                Demander mon devis SEO
              </ContactModalButton>
            </div>
            <div className="lg:col-span-5 grid grid-cols-1 gap-2.5">
              {[
                { label: 'Audit Technique', href: '#audit-technique', num: '01' },
                { label: 'Audit Sémantique', href: '#audit-semantique', num: '02' },
                { label: 'Stratégie Éditoriale', href: '#strategie-editoriale', num: '03' },
                { label: 'Netlinking de Puissance', href: '#netlinking-puissance', num: '04' },
              ].map((pillar) => (
                <a
                  key={pillar.label}
                  href={pillar.href}
                  className="py-4 px-5 rounded-lg border border-slate-200 bg-white hover:border-[#1D4ED8] transition-colors flex items-center justify-between group"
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

      {/* Why Reflexeo? Section */}
      <section className="py-20 md:py-28 px-6 md:px-10 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-slate-500 mb-10">
            Pourquoi choisir Reflexeo
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Approche Sectorielle', desc: 'Nous analysons votre marché spécifique pour identifier les intentions de recherche réelles.' },
              { title: 'Méthodologie Éprouvée', desc: 'Un workflow rigoureux : Audit, Stratégie, Exécution et Monitoring continu.' },
              { title: 'Accompagnement Dédié', desc: 'Un consultant senior unique pour toute la durée de votre projet.' },
              { title: 'Autorité Technique', desc: 'Spécialisation sur les infrastructures complexes et le crawl budget.' },
              { title: 'Certifié QASEO', desc: 'Nos process respectent les plus hauts standards du référencement naturel.' },
              { title: 'Monitoring Temps Réel', desc: 'Accès à des dashboards dédiés pour suivre votre ROI organique.' },
            ].map((item, i) => (
              <div
                key={item.title}
                className="p-7 rounded-xl border border-slate-200 bg-[#F7F8FA] space-y-3"
              >
                <div className="text-xs font-mono font-bold text-[#1D4ED8] tabular-nums">
                  0{i + 1}.
                </div>
                <h2 className="text-lg font-bold font-display text-[#0B132B]">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed SEO Pillars */}
      <section className="py-20 md:py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto space-y-16">
          {[
            {
              id: 'audit-technique',
              num: '01',
              title: 'Audit Technique',
              desc: "Nous disséquons l'architecture de votre site comme Googlebot : Core Web Vitals, analyse des logs serveur, profondeur de crawl, rendu JavaScript et compatibilité mobile.",
              points: [
                'Core Web Vitals (LCP, INP, CLS) & performance serveur',
                'Analyse des logs & optimisation du Crawl Budget',
                "Gouvernance d'indexation, canoniques & hreflang",
                'Expérience Mobile-First & rendu SSR / JavaScript',
              ],
              stats: [
                { label: 'LCP Mobile cible', value: '1,8 s' },
                { label: 'INP', value: '110 ms' },
                { label: 'CLS', value: '0,04' },
              ],
            },
            {
              id: 'audit-semantique',
              num: '02',
              title: 'Audit Sémantique',
              desc: 'Cartographie complète des intentions de recherche transactionnelles et informationnelles pour structurer vos clusters thématiques et capter la demande qualifiée.',
              points: [
                'Étude de mots-clés par intention & potentiel CA',
                'Analyse de gap concurrentiel sur vos marchés clés',
                'Architecture en silos & topical clusters',
                'Priorisation des pages à fort taux de conversion',
              ],
              stats: [
                { label: 'Intentions mappées', value: '95%' },
                { label: 'Clusters cibles', value: '25+' },
                { label: 'Quick wins', value: '45j' },
              ],
            },
            {
              id: 'strategie-editoriale',
              num: '03',
              title: 'Stratégie Éditoriale',
              desc: 'Production de briefs éditoriaux haute précision, optimisation On-Page et maillage interne algorithmique pour renforcer la pertinence de chaque URL stratégique.',
              points: [
                'Briefs éditoriaux enrichis par analyse SERP',
                'Optimisation balises, données structurées & UX',
                'Maillage interne orienté transmission de PageRank',
                'Calendrier de publication piloté par la saisonnalité',
              ],
              stats: [
                { label: 'Couverture sémantique', value: '84%' },
                { label: 'CTR moyen', value: '+19%' },
                { label: 'Maillage interne', value: 'Optimisé' },
              ],
            },
            {
              id: 'netlinking-puissance',
              num: '04',
              title: 'Netlinking de Puissance',
              desc: "Développement maîtrisé de votre autorité de domaine via des médias thématiques à forte légitimité éditoriale et une surveillance continue de votre profil de liens.",
              points: [
                'Audit complet de toxicité & profil d’ancres',
                'Acquisition de backlinks médias & éditoriaux premium',
                'Digital PR & actifs linkables à forte autorité',
                'Suivi mensuel de l’évolution des domaines référents',
              ],
              stats: [
                { label: 'Domaines référents', value: 'Premium' },
                { label: 'Risque pénalité', value: '0%' },
                { label: 'Suivi autorité', value: 'Mensuel' },
              ],
            },
          ].map((pillar) => (
            <div
              key={pillar.id}
              id={pillar.id}
              className="scroll-mt-28 p-8 md:p-10 rounded-xl border border-slate-200 bg-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-mono font-bold text-[#1D4ED8] tabular-nums">
                  {pillar.num}. Inclus dans l&apos;accompagnement
                </div>
                <h2 className="text-2xl md:text-3xl font-bold font-display tracking-tight text-[#0B132B]">
                  {pillar.title}
                </h2>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">{pillar.desc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-xs font-medium text-slate-700">
                      <span className="w-1.5 h-1.5 bg-[#1D4ED8] rounded-full mt-1.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5 grid grid-cols-3 gap-3">
                {pillar.stats.map((s) => (
                  <div
                    key={s.label}
                    className="p-4 rounded-lg border border-slate-200 bg-[#F7F8FA] space-y-1"
                  >
                    <div className="text-lg md:text-xl font-bold font-mono tabular-nums text-[#0B132B]">
                      {s.value}
                    </div>
                    <div className="text-[11px] text-slate-500 leading-snug">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <InternalLinksSection
        links={[
          {
            href: '/google-ads',
            label: 'Google Ads',
            tag: 'SEA',
            summary: 'Accélérez immédiatement vos conversions en synergie avec votre croissance SEO.',
          },
          {
            href: '/data-multicanal',
            label: 'Data & Analytics',
            tag: 'Tracking',
            summary: 'Mesurez précisément la contribution organique à votre chiffre d’affaires.',
          },
          {
            href: '/etudes-de-cas',
            label: 'Études de cas',
            tag: 'Résultats',
            summary: 'Exemples chiffrés de refontes et progressions organiques pilotées par Reflexeo.',
          },
          {
            href: '/contact',
            label: 'Contact',
            tag: 'Audit',
            summary: 'Demandez un premier diagnostic technique de votre site.',
          },
        ]}
      />

      <Footer />
    </main>
  );
}
