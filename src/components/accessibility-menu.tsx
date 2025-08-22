"use client";

import { useState, useEffect } from 'react';
import { Accessibility, Monitor, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const FONT_SIZES = {
  sm: 0.9,
  md: 1.0,
  lg: 1.1,
};
type FontSizeKey = keyof typeof FONT_SIZES;

export function AccessibilityMenu() {
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState<FontSizeKey>('md');

  useEffect(() => {
    const root = document.documentElement;
    if (isHighContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
  }, [isHighContrast]);

  useEffect(() => {
    document.documentElement.style.fontSize = `${FONT_SIZES[fontSize]}rem`;
  }, [fontSize]);

  const increaseFontSize = () => {
    setFontSize(prev => (prev === 'sm' ? 'md' : 'lg'));
  };

  const decreaseFontSize = () => {
    setFontSize(prev => (prev === 'lg' ? 'md' : 'sm'));
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size="lg"
            variant="secondary"
            className="rounded-full h-16 w-16 p-4 shadow-2xl"
            aria-label="Accessibility Settings"
          >
            <Accessibility className="h-8 w-8" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64 mb-2" side="top" align="start">
          <DropdownMenuLabel>Accessibility Options</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="focus:bg-transparent">
            <div className="flex items-center justify-between w-full">
              <Label htmlFor="high-contrast-switch" className="flex items-center gap-2 cursor-pointer">
                <Monitor className="h-4 w-4" />
                <span>High Contrast</span>
              </Label>
              <Switch
                id="high-contrast-switch"
                checked={isHighContrast}
                onCheckedChange={setIsHighContrast}
              />
            </div>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Font Size</DropdownMenuLabel>
           <DropdownMenuItem className="focus:bg-transparent">
              <div className="flex items-center justify-between w-full gap-2">
                 <Button variant="outline" size="icon" onClick={decreaseFontSize} disabled={fontSize === 'sm'}>
                   <Minus className="h-4 w-4" />
                   <span className="sr-only">Decrease font size</span>
                 </Button>
                 <span className="text-center font-semibold w-8">{fontSize.toUpperCase()}</span>
                 <Button variant="outline" size="icon" onClick={increaseFontSize} disabled={fontSize === 'lg'}>
                   <Plus className="h-4 w-4" />
                   <span className="sr-only">Increase font size</span>
                 </Button>
              </div>
           </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
