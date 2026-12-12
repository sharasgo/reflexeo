import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface RelatedLink {
  href: string;
  label: string;
  summary: string;
  tag: string;
}

interface InternalLinksSectionProps {
  heading?: string;
  links: RelatedLink[];
}

export default function InternalLinksSection({
  heading = 'Explorer nos rubriques',
  links,
}: InternalLinksSectionProps) {
  return (
    <section
      aria-label="Liens internes associés"
      className="py-16 md:py-20 px-6 md:px-10 border-t border-slate-200 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-xs font-semibold text-slate-500 mb-8">{heading}</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group p-6 rounded-xl border border-slate-200 bg-[#F7F8FA] hover:bg-white hover:border-[#1D4ED8]/50 transition-all duration-200 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <div className="text-xs font-medium text-[#1D4ED8]">{item.tag}</div>
                <div className="text-lg font-bold font-display tracking-tight text-[#0B132B] group-hover:text-[#1D4ED8] transition-colors">
                  {item.label}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] group-hover:text-[#1D4ED8] transition-colors">
                Découvrir
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
