import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import CertificationsCarousel from '@/components/CertificationsCarousel';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import CTASection from '@/components/CTASection';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Reflexeo — Acquisition digitale, SEO & Publicité',
  description:
    "Cabinet indépendant basé à Paris dédié à l'acquisition rentable : référencement naturel, campagnes Google & Meta Ads et mesure de performance.",
  path: '/',
  isHome: true,
});

const capabilities = [
  {
    index: '01',
    title: 'SEO Technique & Autorité',
    href: '/seo-audit',
    span: 'lg:col-span-7',
    desc: "Analyse des logs, gouvernance d'indexation, Core Web Vitals et architectures sémantiques conçues pour dominer les requêtes commerciales à forte valeur.",
    meta: 'Audit technique · Sémantique · Netlinking',
  },
  {
    index: '02',
    title: 'Meta & Social Ads',
    href: '/meta-ads',
    span: 'lg:col-span-5',
    desc: 'Sprints créatifs UGC, tracking Conversions API (CAPI) et retargeting dynamique calibrés sur votre marge nette.',
    meta: 'Creative testing · CAPI · ROAS',
  },
  {
    index: '03',
    title: 'Google & Search Ads',
    href: '/google-ads',
    span: 'lg:col-span-5',
    desc: 'Architectures Search, Shopping et Performance Max optimisées autour du Quality Score et de la rentabilité unitaire.',
    meta: 'Google Partner · Search · Shopping',
  },
  {
    index: '04',
    title: 'Data & Attribution Multi-Canal',
    href: '/data-multicanal',
    span: 'lg:col-span-7',
    desc: 'Infrastructure GTM server-side conforme RGPD, modèles d’attribution multi-touch et cockpits décisionnels unifiés sur BigQuery et Looker Studio.',
    meta: 'Server-side · Attribution MTA · Dashboards',
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <Hero />

      {/* Asymmetric Capabilities Bento */}
      <section id="expertise" className="py-20 md:py-28 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-semibold text-[#1D4ED8]">
                Nos pôles d&apos;expertise
              </div>
              <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#0B132B] text-balance">
                Quatre disciplines synchronisées autour de votre marge nette.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B132B] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              Tous nos services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {capabilities.map((cap) => (
              <Link
                key={cap.index}
                href={cap.href}
                className={`${cap.span} group bg-white border border-slate-200 hover:border-[#1D4ED8]/60 rounded-xl p-8 md:p-10 flex flex-col justify-between gap-8 transition-all duration-200`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                      {cap.index}
                    </span>
                    <span>{cap.meta}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold font-display tracking-tight text-[#0B132B] group-hover:text-[#1D4ED8] transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-xl">
                    {cap.desc}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B132B] group-hover:text-[#1D4ED8] transition-colors pt-4 border-t border-slate-100">
                  Explorer ce pôle
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Bar */}
      <CertificationsCarousel />

      {/* Vision & Adjacent Client Proof */}
      <section className="py-20 md:py-28 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <div className="text-xs font-semibold text-[#1D4ED8]">Notre vision</div>
              <h2 className="text-3xl md:text-5xl font-bold font-display leading-[1.08] tracking-tight text-[#0B132B] text-balance">
                Nous ne vendons pas des impressions. Nous construisons de la{' '}
                <span className="text-[#EA4C23]">valeur mesurable</span>.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm md:text-base text-slate-600 leading-relaxed">
                <p>
                  Dans un écosystème numérique saturé, la donnée n&apos;a d&apos;intérêt que lorsqu&apos;elle se traduit en chiffre d&apos;affaires. Chez Reflexeo, chaque sprint SEO et chaque campagne média est piloté en lien direct avec vos marges.
                </p>
                <p>
                  En éliminant les silos entre organique, payant et tracking server-side, nos équipes seniors réduisent votre coût d&apos;acquisition global tout en consolidant vos parts de voix durables.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
              {[
                { num: '01', label: 'Architecture Data' },
                { num: '02', label: 'Content Engineering' },
                { num: '03', label: 'Autorité Technique' },
              ].map((pillar) => (
                <div key={pillar.num} className="space-y-1">
                  <div className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums">
                    {pillar.num}
                  </div>
                  <div className="text-sm font-semibold text-[#0B132B]">{pillar.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-24 px-6 md:px-10 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#1D4ED8]">Méthode d&apos;intervention</div>
              <h2 className="text-2xl md:text-4xl font-bold font-display tracking-tight text-[#0B132B]">
                De l&apos;audit initial au passage à l&apos;échelle
              </h2>
            </div>
            <Link
              href="/agence"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B132B] hover:text-[#1D4ED8] transition-colors"
            >
              Découvrir la méthode complète
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Immersion & Audit',
                desc: "Analyse approfondie de votre modèle économique, de votre infrastructure technique, de vos comptes publicitaires et de votre tracking.",
              },
              {
                step: '02',
                title: 'Feuille de route ROI',
                desc: 'Priorisation sur 90 jours selon le potentiel incrémental : quick wins techniques, allocation budgétaire et planning éditorial.',
              },
              {
                step: '03',
                title: 'Exécution & Pilotage',
                desc: 'Déploiement par nos consultants seniors, sprints créatifs continus et reporting temps réel orienté chiffre d’affaires.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-8 rounded-xl border border-slate-200 bg-[#F7F8FA] space-y-4"
              >
                <div className="text-sm font-mono font-bold text-[#1D4ED8] tabular-nums">
                  {item.step}.
                </div>
                <h3 className="text-xl font-bold font-display text-[#0B132B]">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Human Team Section */}
      <section className="py-20 md:py-24 px-6 md:px-10 border-b border-slate-200 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-semibold text-[#1D4ED8]">
              L&apos;équipe Reflexeo
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-[#0B132B] text-balance leading-[1.12]">
              Des experts seniors, pas de couche commerciale.
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              Basés à Paris, nos consultants en SEO technique, Paid Media et data travaillent en lien direct avec vos équipes chaque semaine. Vous connaissez les personnes qui pilotent concrètement vos budgets et vos résultats.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-5 border-t border-slate-200">
              <div className="space-y-1">
                <div className="text-xl font-bold font-mono tabular-nums text-[#0B132B]">
                  100%
                </div>
                <div className="text-xs text-slate-500">Consultants seniors dédiés</div>
              </div>
              <div className="space-y-1">
                <div className="text-xl font-bold font-mono tabular-nums text-[#0B132B]">
                  Paris 8e
                </div>
                <div className="text-xs text-slate-500">Équipe interne, sans sous-traitance</div>
              </div>
            </div>
            <div className="pt-1">
              <Link
                href="/a-propos"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B132B] hover:text-[#1D4ED8] transition-colors"
              >
                Découvrir le cabinet
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 aspect-[16/10]">
              <img
                src="/images/reflexeo-studio-candid.jpg"
                alt="Deux consultants seniors Reflexeo étudiant une architecture stratégique sur table dans notre studio parisien"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[center_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
