'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import { 
  BarChart, 
  FileText, 
  MessageSquare, 
  Users, 
  Plus, 
  Settings, 
  Loader2, 
  Edit, 
  Trash2, 
  Eye, 
  Check, 
  X,
  Search
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  collection, 
  query, 
  getDocs, 
  orderBy, 
  deleteDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function DashboardPage() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('blog');
  
  // Data states
  const [posts, setPosts] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<any>(null);

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      router.push('/');
    }
  }, [user, isAdmin, authLoading, router]);

  const fetchData = async () => {
    try {
      const postsQ = query(collection(db, 'blogPosts'), orderBy('createdAt', 'desc'));
      const testimonialsQ = query(collection(db, 'testimonials'), orderBy('createdAt', 'desc'));
      const messagesQ = query(collection(db, 'contactMessages'), orderBy('createdAt', 'desc'));

      const [postsSnap, testimonialsSnap, messagesSnap] = await Promise.all([
        getDocs(postsQ),
        getDocs(testimonialsQ),
        getDocs(messagesQ)
      ]);

      setPosts(postsSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      setTestimonials(testimonialsSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      setMessages(messagesSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Erreur lors du chargement des données.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchData();
    }
  }, [isAdmin]);

  const handleSeedData = async () => {
    if (!confirm('Voulez-vous charger des données de démonstration ? Cela ajoutera des articles et témoignages.')) return;
    setLoading(true);
    try {
      const mockPosts = [
        {
          title: "Comment booster son SEO en 2024",
          excerpt: "Découvrez les dernières tendances de l'algorithme Google et comment adapter votre stratégie.",
          content: "# Guide SEO 2024\n\nLe SEO évolue rapidement. Voici les points clés :\n\n1. **Sémantique** : Google comprend mieux l'intention.\n2. **Vitesse** : Les Core Web Vitals sont cruciaux.\n3. **IA** : L'impact de SGE sur la recherche.",
          category: "SEO",
          author: user?.displayName || "Admin",
          createdAt: serverTimestamp(),
          imageUrl: "https://picsum.photos/seed/seo/1200/600",
          slug: "booster-seo-2024",
          status: "published"
        },
        {
          title: "L'impact de l'IA sur le Content Marketing",
          excerpt: "Comment utiliser l'intelligence artificielle pour créer du contenu de qualité sans perdre son âme.",
          content: "# IA & Contenu\n\nL'intelligence artificielle est un outil, pas un remplaçant. Voici comment l'utiliser intelligemment pour votre marketing de contenu.",
          category: "IA",
          author: user?.displayName || "Admin",
          createdAt: serverTimestamp(),
          imageUrl: "https://picsum.photos/seed/ai/1200/600",
          slug: "impact-ia-content",
          status: "published"
        }
      ];

      const mockTestimonials = [
        {
          name: "Camille Laurent",
          company: "Kinetik",
          content: "La reprise de notre SEO technique par Reflexeo a débloqué l'indexation de nos pages clés. En 9 mois, nos demandes entrantes organiques ont progressé de 74 %.",
          rating: 5,
          avatarUrl: "https://picsum.photos/seed/camille/100/100",
          createdAt: serverTimestamp()
        }
      ];

      for (const p of mockPosts) {
        await addDoc(collection(db, 'blogPosts'), p);
      }
      for (const t of mockTestimonials) {
        await addDoc(collection(db, 'testimonials'), t);
      }

      toast.success('Données de démonstration chargées !');
      fetchData();
    } catch (error) {
      console.error('Error seeding data:', error);
      toast.error('Erreur lors du chargement des données.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!confirm('Voulez-vous vraiment supprimer cet article ?')) return;
    try {
      await deleteDoc(doc(db, 'blogPosts', id));
      setPosts(posts.filter(p => p.id !== id));
      toast.success('Article supprimé.');
    } catch (error) {
      toast.error('Erreur lors de la suppression.');
    }
  };

  const handleSavePost = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const postData = {
      title: formData.get('title'),
      content: formData.get('content'),
      excerpt: formData.get('excerpt'),
      category: formData.get('category'),
      author: user?.displayName || 'Admin',
      status: formData.get('status'),
      slug: (formData.get('title') as string).toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
      imageUrl: formData.get('imageUrl') || `https://picsum.photos/seed/${Math.random()}/800/400`,
      updatedAt: serverTimestamp(),
    };

    try {
      if (editingPost) {
        await updateDoc(doc(db, 'blogPosts', editingPost.id), postData);
        toast.success('Article mis à jour.');
      } else {
        await addDoc(collection(db, 'blogPosts'), {
          ...postData,
          createdAt: serverTimestamp()
        });
        toast.success('Article créé.');
      }
      setIsDialogOpen(false);
      setEditingPost(null);
      fetchData();
    } catch (error) {
      toast.error('Erreur lors de l\'enregistrement.');
    }
  };

  const handleToggleMessageStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'new' ? 'read' : 'new';
    try {
      await updateDoc(doc(db, 'contactMessages', id), { status: newStatus });
      setMessages(messages.map(m => m.id === id ? { ...m, status: newStatus } : m));
      toast.success('Statut mis à jour.');
    } catch (error) {
      toast.error('Erreur lors de la mise à jour.');
    }
  };

  if (authLoading || (!user && loading)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-orange-600" />
      </div>
    );
  }

  return (
    <main className="bg-slate-50 min-h-screen">
      <Navbar />

      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold font-display">Dashboard d&apos;Administration</h1>
              <p className="text-slate-500">Bienvenue, {user?.displayName}. G&eacute;rez votre contenu ici.</p>
            </div>
            <div className="flex gap-4">
              <Button onClick={handleSeedData} variant="trendy" size="sm" className="gap-2 px-5 py-2.5 h-auto text-[10px]">
                Seed Data
              </Button>
              <Link
                href="/"
                target="_blank"
                className={cn(
                  buttonVariants({ variant: 'trendyOutline', size: 'sm' }),
                  'px-5 py-2.5 h-auto text-[10px] text-slate-900 border-slate-300 hover:bg-orange-50 hover:text-orange-600'
                )}
              >
                Voir le site
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="border-none shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-bold text-slate-500">Total Articles</CardTitle>
                <FileText className="w-4 h-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{posts.length}</div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-bold text-slate-500">Messages Reçus</CardTitle>
                <MessageSquare className="w-4 h-4 text-pink-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{messages.length}</div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-bold text-slate-500">Témoignages</CardTitle>
                <Users className="w-4 h-4 text-emerald-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{testimonials.length}</div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="blog" className="space-y-6" onValueChange={setActiveTab}>
            <TabsList className="bg-white p-1 rounded-xl shadow-sm h-12">
              <TabsTrigger value="blog" className="rounded-lg px-6 data-[state=active]:bg-orange-600 data-[state=active]:text-white">Blog</TabsTrigger>
              <TabsTrigger value="testimonials" className="rounded-lg px-6 data-[state=active]:bg-orange-600 data-[state=active]:text-white">Témoignages</TabsTrigger>
              <TabsTrigger value="messages" className="rounded-lg px-6 data-[state=active]:bg-orange-600 data-[state=active]:text-white">Messages</TabsTrigger>
            </TabsList>

            <TabsContent value="blog" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold uppercase tracking-wide">Articles de Blog</h2>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger render={<Button onClick={() => setEditingPost(null)} variant="trendy" className="gap-2 px-6 py-3 h-auto text-xs" />}>
                    <Plus className="w-4 h-4" /> Nouvel Article
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>{editingPost ? 'Modifier l\'article' : 'Créer un nouvel article'}</DialogTitle>
                      <DialogDescription>Remplissez les informations ci-dessous pour publier un article.</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSavePost} className="space-y-6 py-4">
                      <div className="space-y-2">
                        <Label>Titre</Label>
                        <Input name="title" defaultValue={editingPost?.title} required />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Catégorie</Label>
                          <Input name="category" defaultValue={editingPost?.category} placeholder="SEO, SEA..." required />
                        </div>
                        <div className="space-y-2">
                          <Label>Statut</Label>
                          <select name="status" defaultValue={editingPost?.status || 'published'} className="w-full h-10 px-3 rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-600">
                            <option value="draft">Brouillon</option>
                            <option value="published">Publié</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Extrait (Excerpt)</Label>
                        <Textarea name="excerpt" defaultValue={editingPost?.excerpt} />
                      </div>
                      <div className="space-y-2">
                        <Label>Contenu (Markdown)</Label>
                        <Textarea name="content" defaultValue={editingPost?.content} className="min-h-[200px]" required />
                      </div>
                      <div className="space-y-2">
                        <Label>URL Image</Label>
                        <Input name="imageUrl" defaultValue={editingPost?.imageUrl} placeholder="https://..." />
                      </div>
                      <DialogFooter>
                        <Button type="submit" variant="trendy" className="px-8 py-3 h-auto text-xs">Enregistrer</Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/50">
                      <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider">Article</th>
                      <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider">Catégorie</th>
                      <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider">Statut</th>
                      <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {posts.map((post) => (
                      <tr key={post.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-bold text-slate-900">{post.title}</div>
                          <div className="text-xs text-slate-400">/{post.slug}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-600">{post.category}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            post.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {post.status === 'published' ? 'Publié' : 'Brouillon'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500">
                          {post.createdAt?.toDate ? post.createdAt.toDate().toLocaleDateString() : '-'}
                        </td>
                        <td className="px-6 py-4 text-right space-x-2">
                          <Button variant="ghost" size="icon" onClick={() => { setEditingPost(post); setIsDialogOpen(true); }}>
                            <Edit className="w-4 h-4 text-orange-600" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDeletePost(post.id)}>
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="messages" className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/50">
                      <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider">Expéditeur</th>
                      <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider">Sujet</th>
                      <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider">Statut</th>
                      <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {messages.map((m) => (
                      <tr key={m.id} className={`hover:bg-slate-50 transition-colors ${m.status === 'new' ? 'font-bold bg-orange-50/10' : ''}`}>
                        <td className="px-6 py-4">
                          <div className="text-slate-900">{m.name}</div>
                          <div className="text-xs text-slate-400 font-normal">{m.email}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="max-w-[300px] truncate">{m.subject}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            m.status === 'new' ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {m.status === 'new' ? 'Nouveau' : 'Lu'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right space-x-2">
                          <Button variant="ghost" size="icon" onClick={() => handleToggleMessageStatus(m.id, m.status)}>
                            {m.status === 'new' ? <Check className="w-4 h-4 text-green-600" /> : <Eye className="w-4 h-4 text-slate-400" />}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="testimonials" className="text-center py-20 bg-white rounded-2xl">
              <p className="text-slate-500">Gestion des témoignages bientôt disponible.</p>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </main>
  );
}
