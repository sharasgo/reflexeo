import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import ContactModalButton from '@/components/ContactModalButton';
import InternalLinksSection from '@/components/InternalLinksSection';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Méthode',
  description:
    "Découvrez la méthode Reflexeo en 4 phases : audit complet, roadmap 90 jours, exécution senior et monitoring continu orienté chiffre d'affaires.",
  path: '/agence',
});

export default function AgencePage() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B]">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'Méthode', path: '/agence' }])} />
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-semibold text-[#1D4ED8]">
              Identité &amp; Engagement
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-[#0B132B] text-balance">
              Méthode
            </h1>
            <div className="space-y-4 text-base md:text-lg text-slate-600 leading-relaxed">
              <p>
                Reflexeo n&apos;est pas une simple agence d&apos;acquisition. C&apos;est un partenaire stratégique dédié à la performance brute, né de la volonté de fusionner l&apos;élite technique et la vision business.
              </p>
              <p>
                Notre structure agile nous permet une réactivité que les grands groupes ne peuvent offrir. Chaque client bénéficie d&apos;une attention senior et d&apos;une expertise sans compromis sur tous les leviers Search &amp; Social.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-square w-full max-w-md lg:max-w-none mx-auto bg-[#091124] rounded-xl border border-slate-200 overflow-hidden flex items-center justify-center group">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_cz01y7cz01y7cz01_484aa721.jpeg"
                alt="Logo officiel de l'agence Reflexeo"
                referrerPolicy="no-referrer"
                className="relative z-10 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="text-3xl font-bold font-mono tabular-nums text-[#1D4ED8]">7 ans</div>
                <div className="text-xs font-medium text-slate-600 mt-1">D&apos;expertise digitale</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="text-3xl font-bold font-mono tabular-nums text-[#1D4ED8]">28 M€</div>
                <div className="text-xs font-medium text-slate-600 mt-1">CA attribué cumulé</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Overview */}
      <section className="py-20 md:py-28 px-6 md:px-10 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#1D4ED8]">Notre méthode</div>
            <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-[#0B132B]">
              Quatre phases orientées impact
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: '01',
                href: '#audit-immersion',
                title: 'Audit & Immersion',
                desc: 'Compréhension profonde de vos enjeux business et analyse granulaire de votre existant.',
              },
              {
                num: '02',
                href: '#strategie-roadmap',
                title: 'Stratégie Roadmap',
                desc: "Définition d'un plan d'action hiérarchisé par potentiel de ROI immédiat.",
              },
              {
                num: '03',
                href: '#execution-elite',
                title: 'Exécution Élite',
                desc: 'Déploiement technique, créatif et sémantique par nos experts seniors.',
              },
              {
                num: '04',
                href: '#scale-monitoring',
                title: 'Scale & Monitoring',
                desc: 'Analyse continue des performances et itérations pour une croissance durable.',
              },
            ].map((step) => (
              <a
                key={step.num}
                href={step.href}
                className="p-7 rounded-xl border border-slate-200 bg-[#F7F8FA] hover:bg-white hover:border-[#1D4ED8]/50 transition-all flex flex-col justify-between gap-6 group"
              >
                <div className="space-y-3">
                  <div className="text-xs font-mono font-bold text-[#1D4ED8] tabular-nums">
                    {step.num}.
                  </div>
                  <h3 className="text-lg font-bold font-display text-[#0B132B] group-hover:text-[#1D4ED8] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] group-hover:text-[#1D4ED8] transition-colors">
                  Explorer la phase {step.num}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Methodology Phases */}
      <section className="py-20 md:py-28 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto space-y-20">
          {[
            {
              id: 'audit-immersion',
              num: '01',
              phase: 'Phase initiale · Semaines 1–2',
              title: 'Audit & Immersion',
              desc: "Compréhension profonde de vos enjeux business, de vos marges unitaires et de votre écosystème concurrentiel. Nous passons au crible votre infrastructure technique, vos comptes publicitaires et votre tracking.",
              bullets: [
                'Entretiens Direction & équipes commerciales',
                'Audit 360° SEO, Google Ads, Meta Ads & Analytics',
                'Benchmark concurrentiel & cartographie des parts de voix',
                'Détection immédiate des quick wins techniques et médias',
              ],
              metrics: [
                { label: 'Points de contrôle', value: '85+' },
                { label: 'Kickoff initial', value: '48h' },
              ],
            },
            {
              id: 'strategie-roadmap',
              num: '02',
              phase: 'Architecture · Horizon 90 jours',
              title: 'Stratégie Roadmap',
              desc: "Définition d'un plan d'action clair et hiérarchisé par potentiel de ROI immédiat. Chaque chantier technique, éditorial ou média est scoré selon son impact sur votre chiffre d'affaires.",
              bullets: [
                'Matrice Impact / Effort orientée marge nette',
                'Allocation budgétaire optimale SEO vs Paid Media',
                'Objectifs KPI trimestriels & prévisionnel de croissance',
                'Planning de sprints validé avec vos équipes techniques',
              ],
              metrics: [
                { label: 'Visibilité roadmap', value: '90j' },
                { label: 'Pilotage KPI', value: 'Sur mesure' },
              ],
            },
            {
              id: 'execution-elite',
              num: '03',
              phase: 'Déploiement · Équipe Senior',
              title: 'Exécution Élite',
              desc: 'Nos consultants seniors déploient directement les correctifs SEO, les structures publicitaires Google & Meta Ads, les tests créatifs UGC et le tracking server-side.',
              bullets: [
                'Sprints techniques SEO & optimisation Core Web Vitals',
                'Production créative UGC & Motion haute conversion',
                'Pilotage quotidien des enchères & signaux CAPI',
                'Comités de suivi hebdomadaires transparents',
              ],
              metrics: [
                { label: 'Séniorité équipe', value: '7+ ans' },
                { label: 'Cadence sprints', value: 'Hebdo' },
              ],
            },
            {
              id: 'scale-monitoring',
              num: '04',
              phase: 'Croissance · Pilotage Temps Réel',
              title: 'Scale & Monitoring',
              desc: 'Un pilotage continu par la data : tableaux de bord temps réel, tests d’incrémentalité et réallocation dynamique vers vos leviers les plus rentables.',
              bullets: [
                'Dashboards exécutifs BigQuery & Looker Studio',
                'Suivi MER, CAC net et LTV par cohorte',
                'A/B testing continu des landing pages',
                'Expansion internationale & nouveaux canaux',
              ],
              metrics: [
                { label: 'Rétention clients', value: '89%' },
                { label: 'Reporting live', value: '24/7' },
              ],
            },
          ].map((block, idx) => (
            <div
              key={block.id}
              id={block.id}
              className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className={`lg:col-span-7 space-y-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="text-xs font-semibold text-[#1D4ED8]">{block.phase}</div>
                <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-[#0B132B]">
                  {block.num}. {block.title}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">{block.desc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {block.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="w-1.5 h-1.5 bg-[#1D4ED8] rounded-full mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="p-8 rounded-xl border border-slate-200 bg-white space-y-6">
                  <div className="text-xs font-mono font-semibold text-slate-500 border-b border-slate-200 pb-4">
                    Indicateurs clés · Phase {block.num}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {block.metrics.map((m) => (
                      <div key={m.label} className="p-5 rounded-lg bg-[#F7F8FA] border border-slate-200">
                        <div className="text-2xl font-bold font-mono tabular-nums text-[#1D4ED8]">
                          {m.value}
                        </div>
                        <div className="text-xs text-slate-600 mt-1">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-6 md:px-10 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-xs font-semibold text-[#1D4ED8]">Prêt à accélérer ?</div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#0B132B] text-balance">
            Construisons votre stratégie Reflexeo
          </h2>
          <div className="pt-2">
            <ContactModalButton className="px-8 py-4 text-sm">
              Lancer ma stratégie Reflexeo
            </ContactModalButton>
          </div>
        </div>
      </section>

      <InternalLinksSection
        links={[
          {
            href: '/a-propos',
            label: 'Vision',
            tag: 'Identité',
            summary: 'Nos chiffres clés, certifications partenaires et philosophie data-driven.',
          },
          {
            href: '/etudes-de-cas',
            label: 'Réalisations',
            tag: 'Track Record',
            summary: 'Découvrez les résultats mesurés obtenus pour nos partenaires.',
          },
          {
            href: '/carrieres',
            label: 'Recrutement',
            tag: 'Équipe',
            summary: 'Rejoignez nos pôles SEO technique, Media Buying et Data Analytics.',
          },
          {
            href: '/contact',
            label: 'Rendez-vous',
            tag: 'Échange',
            summary: 'Planifiez un diagnostic stratégique avec un consultant senior Reflexeo.',
          },
        ]}
      />

      <Footer />
    </main>
  );
}
