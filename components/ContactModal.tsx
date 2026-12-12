'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useContactModal } from '@/lib/contact-context';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function ContactModal() {
  const { isOpen, closeModal } = useContactModal();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 900));

    toast.success('Message envoyé avec succès.');
    (e.target as HTMLFormElement).reset();

    setLoading(false);
    closeModal();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent className="sm:max-w-xl bg-white border border-slate-200 text-[#0B132B] p-0 overflow-hidden rounded-xl shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-5 h-full">
          {/* Midnight Accent Side */}
          <div className="hidden md:flex md:col-span-2 bg-[#0B132B] text-white p-8 flex-col justify-between">
            <div>
              <div className="mb-5">
                <span className="text-[0.6rem] text-blue-300 font-logo font-extrabold uppercase tracking-[0.15em]">
                  Reflexeo
                </span>
              </div>
              <h3 className="text-xl font-bold font-display leading-snug mb-3">
                Un expert senior vous rappelle.
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Nous analysons votre écosystème SEO, Paid Media et Data avant notre premier échange.
              </p>
            </div>

            <div className="space-y-3 text-xs text-slate-200">
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Audit Flash offert</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Plan d&apos;action ROI</span>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="md:col-span-3 p-8 bg-white">
            <DialogHeader className="mb-6">
              <DialogTitle className="text-lg font-bold font-display text-[#0B132B]">
                Démarrer un projet
              </DialogTitle>
              <DialogDescription className="text-slate-500 text-xs">
                Renseignez vos coordonnées et décrivez brièvement vos objectifs.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="modal-name" className="text-xs font-semibold text-slate-700">
                  Nom complet
                </Label>
                <Input
                  id="modal-name"
                  name="name"
                  placeholder="Jean Dupont"
                  required
                  className="h-10 bg-[#F7F8FA] border-slate-200 focus:border-[#1D4ED8] focus:ring-0 rounded-md text-xs text-[#0B132B]"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="modal-email" className="text-xs font-semibold text-slate-700">
                  Email professionnel
                </Label>
                <Input
                  id="modal-email"
                  name="email"
                  type="email"
                  placeholder="jean@entreprise.com"
                  required
                  className="h-10 bg-[#F7F8FA] border-slate-200 focus:border-[#1D4ED8] focus:ring-0 rounded-md text-xs text-[#0B132B]"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="modal-message" className="text-xs font-semibold text-slate-700">
                  Vos objectifs
                </Label>
                <Textarea
                  id="modal-message"
                  name="message"
                  placeholder="Site web, leviers actuels, horizon souhaité..."
                  required
                  className="min-h-[100px] bg-[#F7F8FA] border-slate-200 focus:border-[#1D4ED8] focus:ring-0 rounded-md text-xs text-[#0B132B] resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                variant="trendy"
                className="w-full h-11 mt-2 text-xs"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Envoyer ma demande
                    <Send className="w-3.5 h-3.5 ml-1.5" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
