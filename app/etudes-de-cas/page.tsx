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
  title: 'Réalisations',
  description:
    "Exemples concrets de projets menés en SEO, Google Ads et Meta Ads : hausse du trafic qualifié, réduction du CAC et revenus additionnels.",
  path: '/etudes-de-cas',
});

const cases = [
  {
    client: 'VERMEIL',
    sector: 'E-Commerce Design',
    metric: '+82%',
    metricLabel: 'Trafic organique qualifié en 12 mois',
    challenge:
      'Architecture e-commerce ralentie par un crawl budget saturé et une stagnation du ROAS sur les campagnes social ads.',
    action:
      'Refonte technique SEO complète, nettoyage de 18 000 URLs parasites et déploiement d’une matrice créative UGC sur Meta Ads.',
    levers: [
      { label: 'Audit SEO', href: '/seo-audit' },
      { label: 'Social Ads', href: '/meta-ads' },
    ],
  },
  {
    client: 'HELIOX',
    sector: 'SaaS B2B Énergie',
    metric: '-22%',
    metricLabel: 'Coût d’acquisition client (CAC)',
    challenge:
      'Dépendance forte aux enchères génériques Google Ads avec un manque de visibilité sur l’attribution réelle des démos signées.',
    action:
      'Restructuration SEA par intention commerciale, optimisation du Quality Score et connexion CRM / CAPI server-side.',
    levers: [
      { label: 'Search Ads', href: '/google-ads' },
      { label: 'Tracking & Data', href: '/data-multicanal' },
    ],
  },
  {
    client: 'SORA LAB',
    sector: 'Marque DNVB Beauté',
    metric: '3,9x',
    metricLabel: 'ROAS moyen sur 12 mois de scaling',
    challenge:
      'Saturation rapide des audiences froides sur Instagram et perte de signal post-iOS14 empêchant le passage à l’échelle.',
    action:
      'Mise en place du tracking CAPI avancé, production de sprints créatifs bi-mensuels et retargeting dynamique par cohortes.',
    levers: [
      { label: 'Social Ads', href: '/meta-ads' },
      { label: 'Dispositifs', href: '/solutions' },
    ],
  },
  {
    client: 'ROCHEFORD',
    sector: 'Immobilier Haut de Gamme',
    metric: '+68%',
    metricLabel: 'Leads qualifiés organiques & SEA',
    challenge:
      'Forte concurrence sur les requêtes locales stratégiques et tunnels de prise de rendez-vous peu performants sur mobile.',
    action:
      'Déploiement de cocons sémantiques géolocalisés, optimisation Core Web Vitals et refonte des landing pages d’acquisition.',
    levers: [
      { label: 'Audit SEO', href: '/seo-audit' },
      { label: 'Expertises', href: '/services' },
    ],
  },
];

export default function EtudesDeCasPage() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B]">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'Réalisations', path: '/etudes-de-cas' }])} />
      <Navbar />

      <section className="pt-24 md:pt-[104px] pb-16 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-[#1D4ED8] mb-4">
            Track Record &amp; Preuves
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-[#0B132B] mb-6 text-balance">
            Réalisations
          </h1>
          <div className="max-w-3xl space-y-8">
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Nous mesurons notre valeur à la croissance tangible générée pour nos partenaires. Découvrez les résultats obtenus sur des environnements concurrentiels exigeants.
            </p>
            <ContactModalButton className="px-7 py-3.5 text-sm">
              Obtenir un benchmark pour mon secteur
            </ContactModalButton>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {cases.map((item) => (
            <article
              key={item.client}
              className="p-8 md:p-10 rounded-xl border border-slate-200 bg-white flex flex-col justify-between gap-8"
            >
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-6">
                  <div>
                    <div className="text-xs font-medium text-slate-500">{item.sector}</div>
                    <h2 className="text-2xl font-bold font-display tracking-tight text-[#0B132B] mt-1">
                      {item.client}
                    </h2>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-mono font-bold tabular-nums text-[#1D4ED8]">
                      {item.metric}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{item.metricLabel}</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-xs font-semibold text-slate-500 mb-1">Défi initial</div>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.challenge}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#1D4ED8] mb-1">
                      Exécution Reflexeo
                    </div>
                    <p className="text-sm text-[#0B132B] leading-relaxed">{item.action}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-5 border-t border-slate-100">
                {item.levers.map((lever, idx) => (
                  <Link
                    key={lever.href}
                    href={lever.href}
                    className={cn(
                      buttonVariants({ variant: idx === 0 ? 'trendy' : 'trendyOutline' }),
                      'px-4 py-2 h-auto text-xs gap-1.5'
                    )}
                  >
                    {lever.label}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <InternalLinksSection
        links={[
          {
            href: '/services',
            label: 'Expertises',
            tag: 'Pôles',
            summary: 'Explorez nos expertises SEO technique, Social Ads, Search Ads et Data.',
          },
          {
            href: '/solutions',
            label: 'Dispositifs',
            tag: 'Sur mesure',
            summary: 'Des programmes d’acquisition calibrés pour E-commerce, SaaS et Scale-ups.',
          },
          {
            href: '/a-propos',
            label: 'Vision',
            tag: 'Identité',
            summary: 'Découvrez la méthode, l’équipe et les certifications derrière nos résultats.',
          },
          {
            href: '/contact',
            label: 'Rendez-vous',
            tag: 'Projet',
            summary: 'Discutez de vos objectifs de croissance avec nos experts seniors.',
          },
        ]}
      />

      <Footer />
    </main>
  );
}
