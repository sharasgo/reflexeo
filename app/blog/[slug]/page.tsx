'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin, Loader2 } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useParams } from 'next/navigation';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import ReactMarkdown from 'react-markdown';
import { useContactModal } from '@/lib/contact-context';

interface BlogPost {
  id: string;
  title: string;
  content: string;
  category: string;
  author: string;
  createdAt: any;
  imageUrl: string;
  slug: string;
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const { openModal } = useContactModal();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const q = query(
          collection(db, 'blogPosts'),
          where('slug', '==', slug),
          limit(1)
        );
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          const doc = querySnapshot.docs[0];
          setPost({ id: doc.id, ...doc.data() } as BlogPost);
        }
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchPost();
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-orange-600" />
          <p className="text-slate-500">Chargement de l&apos;article&hellip;</p>
        </div>
        <Footer />
      </main>
    );
  }

  if (!post) {
    return (
      <main className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 container mx-auto px-4 py-32 text-center space-y-6">
          <h1 className="text-4xl font-bold font-display">Article non trouv&eacute;</h1>
          <p className="text-slate-600">D&eacute;sol&eacute;, l&apos;article que vous recherchez n&apos;existe pas ou a &eacute;t&eacute; d&eacute;plac&eacute;.</p>
          <Link href="/blog" className={cn(buttonVariants({ variant: 'default' }))}>
            Retour au blog
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />

      <article className="pt-32 pb-24">
        {/* Header Section */}
        <div className="container mx-auto px-4 mb-12">
          <div className="max-w-4xl mx-auto space-y-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-orange-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour aux articles
            </Link>

            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-bold uppercase tracking-wider">
                {post.category}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold font-display leading-[1.1] tracking-tight">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 pt-4 text-sm font-medium text-slate-500 border-b border-slate-100 pb-8">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-orange-600" />
                  <span className="text-slate-900 font-bold">{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  {post.createdAt?.toDate ? post.createdAt.toDate().toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  }) : 'Date inconnue'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="container mx-auto px-4 mb-16">
          <div className="max-w-5xl mx-auto rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[21/9]">
            <img
              src={post.imageUrl || `https://picsum.photos/seed/${post.slug}/1200/600`}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row gap-12 relative">
              {/* Sidebar Share */}
              <aside className="md:w-16 flex md:flex-col gap-4 md:sticky md:top-32 h-fit">
                <Button size="icon" variant="trendy" className="rounded-full">
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button size="icon" variant="trendy" className="rounded-full">
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button size="icon" variant="trendy" className="rounded-full">
                  <Twitter className="w-4 h-4" />
                </Button>
                <Button size="icon" variant="trendy" className="rounded-full">
                  <Linkedin className="w-4 h-4" />
                </Button>
              </aside>

              {/* Main Text */}
              <div className="flex-1 prose prose-slate prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-orange-600 prose-img:rounded-3xl">
                <ReactMarkdown>{post.content}</ReactMarkdown>
              </div>
            </div>

            {/* Newsletter / CTA */}
            <div className="mt-24 p-12 bg-slate-900 rounded-[2.5rem] text-white text-center space-y-6">
              <h3 className="text-3xl font-bold font-display">Vous avez aim&eacute; cet article ?</h3>
              <p className="text-slate-400 max-w-lg mx-auto">
                Inscrivez-vous &agrave; notre newsletter pour recevoir nos derniers insights et strat&eacute;gies directement dans votre bo&icirc;te mail.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
                <input
                  type="email"
                  placeholder="votre@email.com"
                  className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <Button 
                  onClick={openModal}
                  variant="trendy"
                  className="px-8 py-3.5 h-auto text-xs"
                >
                  S&apos;abonner
                </Button>
              </div>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
