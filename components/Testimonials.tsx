'use client';

import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Camille Laurent',
    company: 'Kinetik',
    content: "La reprise de notre SEO technique par Reflexeo a débloqué l'indexation de nos pages clés. En 9 mois, nos demandes entrantes organiques ont progressé de 74 %.",
    rating: 5,
    avatar: 'https://picsum.photos/seed/camille/100/100',
  },
  {
    name: 'Sébastien Girard',
    company: 'Nordva',
    content: "Nous avons restructuré l'ensemble de nos campagnes Shopping et Search avec leurs media buyers. Notre rentabilité nette sur Google Ads s'est redressée dès le premier trimestre.",
    rating: 5,
    avatar: 'https://picsum.photos/seed/sebastien/100/100',
  },
  {
    name: 'Hélène Carpentier',
    company: 'Meridien',
    content: "Des échanges directs avec des consultants expérimentés, des recommandations priorisées et un suivi hebdomadaire sans jargon inutile.",
    rating: 5,
    avatar: 'https://picsum.photos/seed/helene/100/100',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4">Ils nous font confiance</h2>
          <h3 className="text-4xl md:text-5xl font-bold font-display tracking-tight text-slate-900">
            Ce que disent nos clients
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative bg-slate-50 p-8 rounded-3xl border border-slate-100"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-orange-100 -z-0" />
              
              <div className="relative z-10 space-y-6">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-slate-700 italic leading-relaxed text-lg">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border-2 border-white shadow-sm"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 leading-tight">{testimonial.name}</h4>
                    <p className="text-sm text-slate-500">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
