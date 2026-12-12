import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import InternalLinksSection from '@/components/InternalLinksSection';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact',
  description:
    "Contactez les experts Reflexeo pour un audit SEO, une estimation Google Ads ou Meta Ads et lancez votre stratégie d'acquisition digitale.",
  path: '/contact',
});

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B]">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'Contact', path: '/contact' }])} />
      <Navbar />

      <section className="pt-28 md:pt-36 pb-12 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-[#1D4ED8] mb-4">Démarrer un projet</div>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-[#0B132B] mb-6 text-balance">
            Contactez nos experts
          </h1>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mb-12">
            Une question sur votre SEO, vos campagnes Meta Ads, Google Ads ou votre tracking ? Nos consultants seniors vous répondent sous 24 heures ouvrées.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Email', detail: 'contact@reflexeo.net', sub: 'Réponse sous 24h' },
              { title: 'Téléphone', detail: '+33 (0)1 89 16 42 00', sub: 'Lun–Ven, 9h–18h30' },
              { title: 'Bureau', detail: 'Paris, France', sub: 'Accompagnement Europe' },
              { title: 'Audit Flash', detail: 'Offert & sans engagement', sub: 'Restitution en 48h' },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl border border-slate-200 bg-white space-y-1.5"
              >
                <div className="text-xs font-semibold text-[#1D4ED8]">{item.title}</div>
                <div className="text-base font-bold text-[#0B132B] font-mono tabular-nums">
                  {item.detail}
                </div>
                <div className="text-xs text-slate-500">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />

      <InternalLinksSection
        links={[
          {
            href: '/services',
            label: 'Services',
            tag: 'Expertises',
            summary: 'Découvrez en détail nos pôles SEO technique, Google Ads, Meta Ads et Data.',
          },
          {
            href: '/solutions',
            label: 'Solutions',
            tag: 'Par modèle',
            summary: 'Des feuilles de route pensées pour E-commerce, SaaS B2B et Scale-ups.',
          },
          {
            href: '/etudes-de-cas',
            label: 'Études de cas',
            tag: 'Résultats',
            summary: 'Consultez nos preuves de performance et gains mesurés chez nos clients.',
          },
          {
            href: '/a-propos',
            label: 'À propos',
            tag: 'Équipe',
            summary: 'Rencontrez les consultants seniors et les valeurs de l’agence Reflexeo.',
          },
        ]}
      />

      <Footer />
    </main>
  );
}
