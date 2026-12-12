'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setLoading(false);
    setSuccess(true);
    toast.success('Message envoyé avec succès.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl border border-slate-200 overflow-hidden flex flex-col lg:flex-row bg-white">
          {/* Info Side */}
          <div className="lg:w-2/5 bg-[#0B132B] text-white p-10 md:p-12 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <div className="text-xs font-medium text-blue-300">
                Brief projet · Réponse sous 24h ouvrées
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-balance">
                Parlons de votre croissance
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Décrivez vos enjeux SEO, Paid Media ou Data. Un consultant senior Reflexeo analyse votre site avant de vous recontacter.
              </p>

              <ul className="space-y-3.5 pt-2 text-sm text-slate-200">
                {[
                  'Audit Flash SEO & Paid offert',
                  'Devis structuré par priorités ROI',
                  'Échange direct avec un expert senior',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-white/10 text-xs text-slate-400">
              En soumettant ce formulaire, vous acceptez nos mentions légales et notre politique de confidentialité.
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-10 md:p-12 bg-white">
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full min-h-[320px] flex flex-col items-center justify-center text-center space-y-5"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-50 border border-blue-200 text-[#1D4ED8] flex items-center justify-center">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold font-display text-[#0B132B]">
                  Demande reçue
                </h3>
                <p className="text-slate-600 max-w-sm text-sm leading-relaxed">
                  Votre message a bien été transmis. Un consultant senior Reflexeo reviendra vers vous sous 24 heures ouvrées.
                </p>
                <Button
                  onClick={() => setSuccess(false)}
                  variant="trendy"
                  className="px-6 py-3 h-auto text-sm"
                >
                  Envoyer un autre message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs font-semibold text-slate-700">
                      Nom complet
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Jean Dupont"
                      required
                      className="h-11 bg-[#F7F8FA] border-slate-200 focus:border-[#1D4ED8] focus:ring-0 rounded-md text-sm text-[#0B132B] placeholder:text-slate-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs font-semibold text-slate-700">
                      Email professionnel
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="jean@entreprise.com"
                      required
                      className="h-11 bg-[#F7F8FA] border-slate-200 focus:border-[#1D4ED8] focus:ring-0 rounded-md text-sm text-[#0B132B] placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-xs font-semibold text-slate-700">
                    Sujet
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="Audit SEO / Estimation Google Ads / Meta Ads..."
                    required
                    className="h-11 bg-[#F7F8FA] border-slate-200 focus:border-[#1D4ED8] focus:ring-0 rounded-md text-sm text-[#0B132B] placeholder:text-slate-400"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xs font-semibold text-slate-700">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Décrivez votre site, vos objectifs et vos leviers actuels..."
                    required
                    className="min-h-[150px] bg-[#F7F8FA] border-slate-200 focus:border-[#1D4ED8] focus:ring-0 rounded-md text-sm text-[#0B132B] placeholder:text-slate-400 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  variant="trendy"
                  className="w-full h-12 text-sm gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Envoyer ma demande
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
