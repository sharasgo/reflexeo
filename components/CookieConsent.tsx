'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';

export default function CookieConsent() {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem('cookieConsent');
    if (!hasAccepted) {
      setShowConsent(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true');
    setShowConsent(false);
  };

  return (
    <AnimatePresence>
      {showConsent && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-lg z-50 p-5 bg-white border border-slate-200 rounded-xl shadow-[0_12px_36px_rgba(11,19,43,0.12)]"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-600 leading-relaxed">
              Ce site utilise des cookies de mesure d&apos;audience pour améliorer votre expérience.
            </p>
            <Button
              onClick={acceptCookies}
              variant="trendy"
              className="px-5 py-2.5 h-auto text-xs shrink-0"
            >
              Accepter
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
