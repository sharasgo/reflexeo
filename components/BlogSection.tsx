'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Mock data, in real app would fetch from Firestore
const posts = [
  {
    title: "Comment booster son SEO en 2024",
    excerpt: "Découvrez les dernières tendances de l'algorithme Google et comment adapter votre stratégie.",
    category: "SEO",
    author: "Marc Levy",
    date: "12 Mai 2024",
    image: "https://picsum.photos/seed/seo/600/400",
    slug: "booster-seo-2024"
  },
  {
    title: "L'impact de l'IA sur le Content Marketing",
    excerpt: "Comment utiliser l'intelligence artificielle pour créer du contenu de qualité sans perdre son âme.",
    category: "IA",
    author: "Alice Courtois",
    date: "10 Mai 2024",
    image: "https://picsum.photos/seed/ai/600/400",
    slug: "impact-ia-content"
  },
  {
    title: "Guide complet de Google Ads pour débutants",
    excerpt: "Apprenez à lancer votre première campagne publicitaire et à maximiser votre budget.",
    category: "SEA",
    author: "Jean Rochefort",
    date: "05 Mai 2024",
    image: "https://picsum.photos/seed/sea/600/400",
    slug: "guide-google-ads"
  }
];

export default function BlogSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-orange-600 font-bold uppercase tracking-widest text-sm">Actualités & Blog</h2>
            <h3 className="text-4xl md:text-5xl font-bold font-display tracking-tight text-slate-900">
              Derniers articles de presse et insights
            </h3>
          </div>
          <Link 
            href="/blog" 
            className={cn(buttonVariants({ variant: 'trendy' }), "hidden md:flex gap-2 h-12 px-8 text-xs")}
          >
            Voir tout le blog
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <Link href={`/blog/${post.slug}`} className="relative h-64 overflow-hidden block">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-orange-600 shadow-sm">
                  {post.category}
                </div>
              </Link>
              
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-4 font-medium">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    {post.author}
                  </div>
                </div>
                
                <h4 className="text-2xl font-bold font-display mb-4 group-hover:text-orange-600 transition-colors leading-tight">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h4>
                
                <p className="text-slate-600 text-sm mb-6 leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-700 transition-colors"
                >
                  Lire la suite
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link 
            href="/blog" 
            className={cn(buttonVariants({ variant: 'trendy' }), "w-full h-12 px-8 text-xs")}
          >
            Voir tout le blog
          </Link>
        </div>
      </div>
    </section>
  );
}
