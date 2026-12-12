import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Confidentialité',
  description:
    "Politique de confidentialité et gestion des données personnelles RGPD de Reflexeo : collecte, cookies, sécurité et droits des utilisateurs.",
  path: '/confidentialite',
});

export default function Confidentialite() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B] flex flex-col">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'Confidentialité', path: '/confidentialite' }])} />
      <Navbar />
      <section className="flex-1 pt-32 pb-20 px-6 md:px-10">
        <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 md:p-12 space-y-6">
          <div className="text-xs font-semibold text-[#1D4ED8]">Protection des données &amp; RGPD</div>
          <h1 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#0B132B]">
            Politique de confidentialité
          </h1>
          <div className="space-y-5 text-slate-600 leading-relaxed text-sm md:text-base">
            <p>
              Reflexeo accorde une importance primordiale à la protection de vos données personnelles et au respect du Règlement Général sur la Protection des Données (RGPD).
            </p>
            <p>
              Les informations transmises via nos formulaires sont utilisées exclusivement pour répondre à vos demandes d&apos;audit ou de contact. Vous pouvez exercer vos droits d&apos;accès, de rectification ou de suppression à tout moment via la page{' '}
              <Link href="/contact" className="text-[#1D4ED8] underline underline-offset-4 hover:text-[#0B132B] transition-colors">
                Contact
              </Link>{' '}
              ou consulter nos{' '}
              <Link href="/mentions-legales" className="text-[#1D4ED8] underline underline-offset-4 hover:text-[#0B132B] transition-colors">
                Mentions Légales
              </Link>.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
