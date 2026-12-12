import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Mentions Légales',
  description:
    "Consultez les mentions légales, informations d'éditeur, hébergement et propriété intellectuelle du site officiel Reflexeo (www.reflexeo.net).",
  path: '/mentions-legales',
});

export default function MentionsLegales() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B] flex flex-col">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'Mentions Légales', path: '/mentions-legales' }])} />
      <Navbar />
      <section className="flex-1 pt-32 pb-20 px-6 md:px-10">
        <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 md:p-12 space-y-6">
          <div className="text-xs font-semibold text-[#1D4ED8]">Informations légales</div>
          <h1 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#0B132B]">
            Mentions Légales
          </h1>
          <div className="space-y-5 text-slate-600 leading-relaxed text-sm md:text-base">
            <p>
              Le site <strong className="text-[#0B132B] font-semibold">https://www.reflexeo.net</strong> est édité par l&apos;agence Reflexeo, société spécialisée en stratégie digitale, référencement naturel (SEO), acquisition payante (Google Ads, Meta Ads) et data analytics.
            </p>
            <p>
              Pour toute demande relative à l&apos;éditeur, à la propriété intellectuelle ou aux contenus publiés sur ce site, vous pouvez nous écrire via notre page{' '}
              <Link href="/contact" className="text-[#1D4ED8] underline underline-offset-4 hover:text-[#0B132B] transition-colors">
                Rendez-vous
              </Link>{' '}
              ou consulter notre politique de{' '}
              <Link href="/confidentialite" className="text-[#1D4ED8] underline underline-offset-4 hover:text-[#0B132B] transition-colors">
                Confidentialité
              </Link>.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
