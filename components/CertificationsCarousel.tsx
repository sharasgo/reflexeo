'use client';

import { motion } from 'motion/react';

const certifications = [
  { label: 'QASEO', sub: 'Qualification SEO' },
  { label: 'Google Analytics', sub: 'Certified Professional' },
  { label: 'CESEO', sub: 'Expert Référencement' },
  { label: 'Google Partner', sub: 'Premier 2024', featured: true },
  { label: 'Meta Business', sub: 'Partner 2024', featured: true },
  { label: 'Microsoft', sub: 'Advertising Partner' },
  { label: 'Voltaire', sub: 'Certification' },
];

export default function CertificationsCarousel() {
  const items = [...certifications, ...certifications];

  return (
    <div className="relative overflow-hidden py-10 md:py-14 border-b border-slate-200 bg-white group">
      <div className="flex select-none">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 55,
              ease: 'linear',
            },
          }}
          className="flex flex-nowrap"
        >
          {items.map((cert, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex flex-col items-center text-center space-y-1 w-[220px] md:w-[290px] px-6 opacity-60 group-hover:opacity-100 transition-opacity duration-300"
            >
              <div
                className={`font-display font-bold tracking-tight ${
                  cert.featured ? 'text-xl text-[#1D4ED8]' : 'text-lg text-[#0B132B]'
                }`}
              >
                {cert.label}
              </div>
              <div className="text-xs text-slate-500">{cert.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />
    </div>
  );
}
