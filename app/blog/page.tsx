import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import InternalLinksSection from '@/components/InternalLinksSection';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Publications',
  description:
    "Analyses techniques, guides SEO, tendances Paid Media et stratégies d'attribution rédigés par les consultants seniors de l'agence Reflexeo.",
  path: '/blog',
});

export default function BlogPage() {
  const posts = [
    { title: "SEO 2026 : Le déclin du volume au profit de l'intention", category: 'SEO', date: '31 mai 2026' },
    { title: 'CAPI & Privacy : Comment maintenir ses performances Meta', category: 'Paid Media', date: '30 mai 2026' },
    { title: "L'IA générative dans le content engineering", category: 'Stratégie', date: '29 mai 2026' },
    { title: "Google Ads : L'impact des campagnes Performance Max", category: 'SEA', date: '29 mai 2026' },
    { title: "Data-Driven Marketing : Unifier ses flux d'acquisition", category: 'Data', date: '28 mai 2026' },
    { title: "L'importance de l'autorité technique en 2026", category: 'SEO', date: '27 mai 2026' },
    { title: 'Optimiser son tunnel de conversion sur mobile', category: 'UX', date: '27 mai 2026' },
    { title: 'Social Ads : Pourquoi la créative est le nouveau ciblage', category: 'Paid Media', date: '26 mai 2026' },
    { title: "Top 5 des erreurs d'attribution multi-canal", category: 'Data', date: '26 mai 2026' },
    { title: "Guide complet de l'audit technique SEO", category: 'SEO', date: '25 mai 2026' },
  ];

  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B]">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'Publications', path: '/blog' }])} />
      <Navbar />

      <section className="pt-28 md:pt-36 pb-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-[#1D4ED8] mb-4">Analyses &amp; Veille</div>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-[#0B132B] mb-12 text-balance">
            Publications
          </h1>

          <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-200 overflow-hidden">
            {posts.map((post, i) => (
              <div
                key={i}
                className="group p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F7F8FA] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#1D4ED8]">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.date}</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold font-display tracking-tight text-[#0B132B] group-hover:text-[#1D4ED8] transition-colors">
                    {post.title}
                  </h2>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 group-hover:text-[#1D4ED8] transition-colors shrink-0">
                  Lire l&apos;analyse
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InternalLinksSection
        links={[
          {
            href: '/seo-audit',
            label: 'Audit SEO',
            tag: 'Référencement',
            summary: 'Passez de la veille à l’action avec un audit technique et sémantique complet.',
          },
          {
            href: '/meta-ads',
            label: 'Social Ads',
            tag: 'Paid Social',
            summary: 'Nos dispositifs créatifs et tracking CAPI sur Facebook et Instagram.',
          },
          {
            href: '/data-multicanal',
            label: 'Tracking & Data',
            tag: 'Attribution',
            summary: 'Unifiez vos signaux marketing et mesurez l’incrémentalité de chaque levier.',
          },
          {
            href: '/contact',
            label: 'Rendez-vous',
            tag: 'Échange',
            summary: 'Échangez avec l’auteur de nos analyses sur vos enjeux d’acquisition.',
          },
        ]}
      />

      <Footer />
    </main>
  );
}
