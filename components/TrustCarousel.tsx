'use client';

import { motion } from 'motion/react';

const partners = [
  { name: 'VERMEIL', style: 'font-serif font-semibold tracking-[0.18em] uppercase' },
  { name: 'kinetik.', style: 'font-sans font-extrabold lowercase tracking-tight' },
  { name: 'HELIOX', style: 'font-mono font-bold uppercase tracking-[0.22em]' },
  { name: 'atelier nord', style: 'font-serif italic font-medium lowercase tracking-wide' },
  { name: 'VALOIS', style: 'font-display font-bold uppercase tracking-[0.32em]' },
  { name: 'nordva', style: 'font-sans font-black lowercase tracking-tighter' },
  { name: 'CÈDRE & CO', style: 'font-serif font-medium tracking-[0.12em] uppercase' },
  { name: 'stratos', style: 'font-mono font-semibold lowercase tracking-widest' },
  { name: 'BÉLIER', style: 'font-display font-extrabold uppercase tracking-tight' },
  { name: 'meridien', style: 'font-serif italic font-semibold lowercase tracking-normal' },
  { name: 'ORBITAL', style: 'font-sans font-bold uppercase tracking-[0.28em]' },
  { name: 'sora lab', style: 'font-serif font-light tracking-[0.2em] lowercase' },
  { name: 'VECTEUR', style: 'font-mono font-bold uppercase tracking-widest' },
  { name: 'kalma.', style: 'font-display font-bold lowercase tracking-tight' },
  { name: 'ROCHEFORD', style: 'font-serif font-bold uppercase tracking-[0.14em]' },
  { name: 'alpin', style: 'font-sans font-black italic lowercase tracking-tight' },
  { name: 'SYNTHÈSE', style: 'font-display font-medium uppercase tracking-[0.26em]' },
  { name: 'lumenia', style: 'font-serif italic font-bold lowercase' },
];

export default function TrustCarousel({ compact = false }: { compact?: boolean }) {
  const row1 = [...partners.slice(0, 9), ...partners.slice(0, 9)];
  const row2 = [...partners.slice(9), ...partners.slice(9)];

  return (
    <section
      className={`${compact ? 'py-2' : 'py-14 border-b border-slate-200 bg-white'} group overflow-hidden`}
    >
      <div className={`${compact ? 'space-y-4' : 'flex flex-col gap-10'}`}>
        {!compact && (
          <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
            <div className="text-xs font-medium text-slate-500">Ils nous font confiance</div>
          </div>
        )}

        <div className="relative overflow-hidden flex select-none flex-col gap-5">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              x: { repeat: Infinity, repeatType: 'loop', duration: 85, ease: 'linear' },
            }}
            className="flex flex-nowrap items-center"
          >
            {row1.map((partner, i) => (
              <div
                key={i}
                className="flex-shrink-0 px-8 text-center opacity-45 group-hover:opacity-90 transition-opacity duration-300"
              >
                <span className={`text-lg md:text-xl text-[#0B132B] whitespace-nowrap ${partner.style}`}>
                  {partner.name}
                </span>
              </div>
            ))}
          </motion.div>

          {!compact && (
            <motion.div
              animate={{ x: ['-50%', '0%'] }}
              transition={{
                x: { repeat: Infinity, repeatType: 'loop', duration: 85, ease: 'linear' },
              }}
              className="flex flex-nowrap items-center"
            >
              {row2.map((partner, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 px-8 text-center opacity-45 group-hover:opacity-90 transition-opacity duration-300"
                >
                  <span className={`text-lg md:text-xl text-[#0B132B] whitespace-nowrap ${partner.style}`}>
                    {partner.name}
                  </span>
                </div>
              ))}
            </motion.div>
          )}

          <div
            className={`absolute inset-y-0 left-0 w-24 bg-gradient-to-r ${
              compact ? 'from-[#F7F8FA]' : 'from-white'
            } to-transparent pointer-events-none z-10`}
          />
          <div
            className={`absolute inset-y-0 right-0 w-24 bg-gradient-to-l ${
              compact ? 'from-[#F7F8FA]' : 'from-white'
            } to-transparent pointer-events-none z-10`}
          />
        </div>
      </div>
    </section>
  );
}
