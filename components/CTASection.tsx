'use client';

import { Button } from '@/components/ui/button';
import { useContactModal } from '@/lib/contact-context';

export default function CTASection() {
  const { openModal } = useContactModal();

  return (
    <section className="py-20 md:py-28 px-6 md:px-10">
      <div className="max-w-7xl mx-auto rounded-2xl bg-[#0B132B] text-white px-8 py-16 md:px-16 md:py-20 border border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
        <div className="max-w-2xl space-y-5">
          <div className="text-xs font-medium text-blue-300">
            Diagnostic d&apos;acquisition offert · Restitution sous 48h
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-balance">
            Transformez vos budgets d&apos;acquisition en croissance durable.
          </h2>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            Nos consultants seniors auditent votre architecture SEO, vos comptes publicitaires et votre tracking pour identifier vos leviers prioritaires.
          </p>
          <div className="pt-2 flex items-center gap-3.5">
            <div className="flex items-center -space-x-2 shrink-0">
              <img
                src="/images/portrait-claire-beaumont.jpg"
                alt="Consultante senior SEO Reflexeo"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover object-top border-2 border-[#0B132B] bg-slate-800"
              />
              <img
                src="/images/portrait-antoine-mercier.jpg"
                alt="Consultant senior Paid Media Reflexeo"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover object-top border-2 border-[#0B132B] bg-slate-800"
              />
              <img
                src="/images/portrait-nadia-benali.jpg"
                alt="Consultante senior Data et Tracking Reflexeo"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover object-top border-2 border-[#0B132B] bg-slate-800"
              />
            </div>
            <span className="text-xs text-slate-300">
              Échange direct avec nos consultants seniors · Réponse sous 24h
            </span>
          </div>
        </div>

        <Button
          onClick={openModal}
          variant="trendy"
          className="px-8 py-4 h-auto text-sm bg-[#1D4ED8] hover:bg-blue-600 text-white shrink-0"
        >
          Planifier un échange
        </Button>
      </div>
    </section>
  );
}
