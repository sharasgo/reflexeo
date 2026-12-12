import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import ContactModalButton from '@/components/ContactModalButton';
import InternalLinksSection from '@/components/InternalLinksSection';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { createBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Carrières',
  description:
    "Rejoignez l'équipe Reflexeo : postes ouverts en SEO technique, Media Buying, Data Analytics et stratégie digitale au cœur de la performance.",
  path: '/carrieres',
});

const openRoles = [
  {
    title: 'Consultant SEO Technique Senior',
    type: 'CDI — Paris / Hybride',
    team: 'Pôle SEO & Audit',
    summary:
      'Audit logs, migrations complexes, architecture sémantique et accompagnement stratégique de comptes e-commerce et SaaS.',
  },
  {
    title: 'Media Buyer Senior (Meta & Google Ads)',
    type: 'CDI — Paris / Hybride',
    team: 'Pôle Paid Media',
    summary:
      'Pilotage de budgets d’acquisition à fort volume, tests créatifs UGC et optimisation continue du ROAS et du CAC.',
  },
  {
    title: 'Analytics & Tracking Engineer',
    type: 'CDI — Paris / Full Remote',
    team: 'Pôle Data & Analytics',
    summary:
      'Déploiement GTM server-side, Conversions API (CAPI), attribution multi-touch et création de dashboards décisionnels.',
  },
];

export default function CarrieresPage() {
  return (
    <main className="min-h-screen bg-[#F7F8FA] text-[#0B132B]">
      <JsonLd data={createBreadcrumbJsonLd([{ name: 'Carrières', path: '/carrieres' }])} />
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 px-6 md:px-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-[#1D4ED8] mb-4">
            Recrutement &amp; Talents
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight text-[#0B132B] mb-6 text-balance">
            Carrières chez Reflexeo
          </h1>
          <div className="max-w-3xl">
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Chez Reflexeo, nous recrutons des profils passionnés par la précision technique, la donnée et l&apos;impact business. Pas de bureaucratie : de l&apos;autonomie, des projets ambitieux et une culture d&apos;exigence.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-xs font-semibold text-slate-500">Postes ouverts</div>
          <div className="space-y-4">
            {openRoles.map((role) => (
              <div
                key={role.title}
                className="p-8 rounded-xl border border-slate-200 bg-white hover:border-[#1D4ED8]/50 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-2.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#1D4ED8]">{role.team}</span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-slate-500">{role.type}</span>
                  </div>
                  <h2 className="text-2xl font-bold font-display tracking-tight text-[#0B132B]">
                    {role.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{role.summary}</p>
                </div>
                <ContactModalButton className="px-6 py-3 text-xs shrink-0">
                  Postuler
                </ContactModalButton>
              </div>
            ))}
          </div>

          <div className="p-8 md:p-10 rounded-xl bg-[#0B132B] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="text-xl font-bold font-display">Candidature spontanée</h3>
              <p className="text-sm text-slate-300">
                Vous maîtrisez le SEO, le Paid Media ou la Data ? Présentez-nous votre parcours.
              </p>
            </div>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: 'trendy' }),
                'px-6 py-3 h-auto text-xs bg-[#1D4ED8] hover:bg-blue-600 text-white shrink-0'
              )}
            >
              Nous écrire
            </Link>
          </div>
        </div>
      </section>

      <InternalLinksSection
        links={[
          {
            href: '/a-propos',
            label: 'À propos',
            tag: 'Culture',
            summary: 'Découvrez nos valeurs, notre vision et l’équipe de direction Reflexeo.',
          },
          {
            href: '/agence',
            label: "L'Agence",
            tag: 'Organisation',
            summary: 'Comment nous structurons nos pôles seniors pour délivrer une performance durable.',
          },
          {
            href: '/services',
            label: 'Services',
            tag: 'Métiers',
            summary: 'Les 4 expertises cœur de métier sur lesquelles travaillent nos consultants.',
          },
          {
            href: '/blog',
            label: 'Journal',
            tag: 'Veille',
            summary: 'Nos publications techniques et analyses de fond sur le Search et le Paid Media.',
          },
        ]}
      />

      <Footer />
    </main>
  );
}
