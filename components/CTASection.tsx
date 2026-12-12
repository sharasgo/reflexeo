'use client';

import { Button } from '@/components/ui/button';
import { useContactModal } from '@/lib/contact-context';

export default function CTASection() {
  const { openModal } = useContactModal();

  return (
    <section className="py-20 md:py-28 px-6 md:px-10">
      <div className="max-w-7xl mx-auto rounded-2xl bg-[#0B132B] text-white px-8 py-16 md:px-16 md:py-20 border border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
        <div className="max-w-2xl space-y-4">
          <div className="text-xs font-medium text-blue-300">
            Diagnostic d&apos;acquisition offert · Restitution sous 48h
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-balance">
            Transformez vos budgets d&apos;acquisition en croissance durable.
          </h2>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            Nos consultants seniors auditent votre architecture SEO, vos comptes publicitaires et votre tracking pour identifier vos leviers prioritaires.
          </p>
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
