'use client';

import { motion } from 'motion/react';
import { Search, Megaphone, Globe, MousePointerClick, Share2, BarChart } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

const services = [
  {
    title: 'SEO & Référencement',
    description: 'Dominez les résultats de recherche Google avec nos stratégies de SEO technique et sémantique.',
    icon: Search,
    color: 'bg-orange-500',
  },
  {
    title: 'SEA & Google Ads',
    description: 'Campagnes publicitaires ciblées pour un retour sur investissement immédiat et mesurable.',
    icon: MousePointerClick,
    color: 'bg-orange-600',
  },
  {
    title: 'Social Media Strategy',
    description: 'Engagez votre communauté sur les réseaux sociaux avec du contenu créatif et viral.',
    icon: Share2,
    color: 'bg-purple-500',
  },
  {
    title: 'Content Marketing',
    description: 'Rédaction de contenus à forte valeur ajoutée pour asseoir votre autorité dans votre secteur.',
    icon: Megaphone,
    color: 'bg-pink-500',
  },
  {
    title: 'Web Design & Dev',
    description: 'Création de sites internet performants, rapides et optimisés pour la conversion.',
    icon: Globe,
    color: 'bg-orange-500',
  },
  {
    title: 'Data & Analytics',
    description: 'Suivi rigoureux et analyse de données pour optimiser continuellement vos performances.',
    icon: BarChart,
    color: 'bg-emerald-500',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <h2 className="text-orange-600 font-bold uppercase tracking-widest text-sm">Nos Expertises</h2>
          <h3 className="text-4xl md:text-5xl font-bold font-display tracking-tight text-slate-900">
            Une approche à 360° pour votre croissance digitale
          </h3>
          <p className="text-slate-600 text-lg">
            Nous combinons créativité et analyse technique pour propulser votre entreprise au sommet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 group">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-bold font-display group-hover:text-orange-600 transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-600 text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
