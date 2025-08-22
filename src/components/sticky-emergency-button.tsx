"use client";

import { Button } from '@/components/ui/button';
import { PhoneCall } from 'lucide-react';

export function StickyEmergencyButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        size="lg"
        variant="destructive"
        className="rounded-full h-16 w-16 p-4 shadow-2xl animate-pulse"
        aria-label="Emergency Contact"
        asChild
      >
        <a href="tel:911">
          <PhoneCall className="h-8 w-8" />
        </a>
      </Button>
    </div>
  );
}
