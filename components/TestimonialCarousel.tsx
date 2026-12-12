'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    company: 'VERMEIL',
    name: 'Claire Beaumont',
    role: 'Directrice E-commerce',
    result: '+82% trafic organique en 12 mois',
    quote:
      "Après notre refonte catalogue, nos positions stagnaient à cause de problèmes de crawl. Reflexeo a assaini l'architecture technique et structuré nos pages catégories, avec une hausse régulière des ventes organiques dès le deuxième trimestre.",
  },
  {
    company: 'HELIOX',
    name: 'Antoine Mercier',
    role: 'Co-fondateur',
    result: '-22% coût d’acquisition client',
    quote:
      "Nos campagnes Google Ads captaient trop de requêtes peu qualifiées. L'équipe a revu la segmentation par intention et relié notre CRM au tracking serveur, faisant baisser notre coût par démo signée sans sacrifier le volume.",
  },
  {
    company: 'SORA LAB',
    name: 'Nadia Benali',
    role: 'Responsable Acquisition',
    result: '3,9x ROAS moyen sur 12 mois',
    quote:
      "Avec la hausse des CPM sur Instagram, nous n'arrivions plus à scaler sereinement. Le déploiement de CAPI et les tests créatifs mensuels pilotés par Reflexeo nous ont permis de stabiliser notre rentabilité tout en augmentant nos budgets.",
  },
  {
    company: 'ROCHEFORD',
    name: 'Guillaume Ferrand',
    role: 'Directeur Marketing',
    result: '+68% leads qualifiés',
    quote:
      "Nous cherchions un partenaire capable de parler marge et attribution, pas seulement impressions. Leur tableau de bord Looker Studio relié à nos données commerciales nous sert désormais de référence chaque lundi en comité.",
  },
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const current = testimonials[currentIndex];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-8 md:p-10 flex flex-col justify-between gap-8 h-full">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="text-xs font-medium text-slate-500">
          Retour client · <span className="text-[#1D4ED8] font-semibold font-mono tabular-nums">{current.result}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            aria-label="Témoignage précédent"
            className="w-9 h-9 rounded-md border border-slate-200 bg-white text-[#0B132B] hover:border-[#1D4ED8] hover:text-[#1D4ED8] flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={next}
            aria-label="Témoignage suivant"
            className="w-9 h-9 rounded-md border border-slate-200 bg-white text-[#0B132B] hover:border-[#1D4ED8] hover:text-[#1D4ED8] flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden flex-1 flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <blockquote className="text-lg md:text-xl leading-relaxed text-[#0B132B] font-medium">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#0B132B]">{current.name}</span>
              <span aria-hidden="true">·</span>
              <span>{current.role}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-slate-700">{current.company}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs font-mono tabular-nums text-slate-400">
        <span>
          0{currentIndex + 1} / 0{testimonials.length}
        </span>
        <span className="text-slate-500">Partenaires vérifiés</span>
      </div>
    </div>
  );
}
