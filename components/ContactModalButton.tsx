'use client';

import type { ReactNode } from 'react';
import { useContactModal } from '@/lib/contact-context';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ContactModalButtonProps {
  children: ReactNode;
  className?: string;
}

export default function ContactModalButton({
  children,
  className,
}: ContactModalButtonProps) {
  const { openModal } = useContactModal();

  return (
    <Button
      type="button"
      onClick={openModal}
      variant="trendy"
      className={cn('px-9 py-4 h-auto text-xs', className)}
    >
      {children}
    </Button>
  );
}
