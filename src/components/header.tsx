"use client";

import Link from 'next/link';
import { HeartHandshake, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { AccessibilityMenu } from './accessibility-menu';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#team', label: 'Team' },
  { href: '#about', label: 'About' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm transition-all duration-300">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" prefetch={false}>
          <HeartHandshake className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-primary">Caring Hearts</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-lg font-body text-foreground/80 transition-colors hover:text-foreground"
              prefetch={false}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
            <div className="hidden md:block">
            <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
                Get Started
            </Button>
            </div>
            <div className="md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open Menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background">
                    <div className="p-6 h-full flex flex-col">
                    <div className="mb-8">
                        <Link href="/" className="flex items-center gap-2">
                        <HeartHandshake className="h-8 w-8 text-primary" />
                        <span className="font-headline text-2xl font-bold text-primary">Caring Hearts</span>
                        </Link>
                    </div>
                    <nav className="flex flex-col gap-6">
                        {navLinks.map((link) => (
                        <SheetClose asChild key={link.href}>
                            <Link
                            href={link.href}
                            className="text-xl font-body text-foreground/80 transition-colors hover:text-foreground"
                            prefetch={false}
                            >
                            {link.label}
                            </Link>
                        </SheetClose>
                        ))}
                    </nav>
                    <div className="mt-auto">
                        <SheetClose asChild>
                        <Button
                            size="lg"
                            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                            >
                            Get Started
                            </Button>
                        </SheetClose>
                    </div>
                    </div>
                </SheetContent>
            </Sheet>
            </div>
        </div>
      </div>
    </header>
  );
}
