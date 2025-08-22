"use client";

import Link from 'next/link';
import Image from 'next/image';
import { HeartHandshake, Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const quickLinks = [
  { href: '#services', label: 'Services' },
  { href: '#why-choose-us', label: 'Why Choose Us' },
  { href: '#team', label: 'Our Team' },
  { href: '#assessment', label: 'Care Assessment' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#about', label: 'About Us' },
  { href: '#testimonials', label: 'Testimonials' },
];

const socialLinks = [
  { href: '#', icon: <Facebook className="h-6 w-6" />, label: "Facebook" },
  { href: '#', icon: <Twitter className="h-6 w-6" />, label: "Twitter" },
  { href: '#', icon: <Instagram className="h-6 w-6" />, label: "Instagram" },
  { href: '#', icon: <Linkedin className="h-6 w-6" />, label: "LinkedIn" },
];

const accreditationLogos = [
    { src: "https://placehold.co/120x50.png", alt: "Accreditation Logo 1", hint: "accreditation seal" },
    { src: "https://placehold.co/120x50.png", alt: "Accreditation Logo 2", hint: "quality care award" },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <HeartHandshake className="h-10 w-10 text-primary" />
              <span className="font-headline text-3xl font-bold text-primary">Caring Hearts</span>
            </Link>
            <p className="text-muted-foreground">Providing compassionate and professional in-home care services for your loved ones.</p>
            <div className="flex space-x-4 pt-2">
                {socialLinks.map(link => (
                    <Button key={link.label} variant="ghost" size="icon" asChild>
                        <a href={link.href} aria-label={link.label} className="text-muted-foreground hover:text-primary">{link.icon}</a>
                    </Button>
                ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-headline font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-headline font-semibold">Contact Us</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 text-primary shrink-0" />
                <span>123 Care Street, Suite 456<br />Wellville, ST 78901</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a href="tel:+1234567890" className="hover:text-primary">(123) 456-7890</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href="mailto:contact@caringhearts.com" className="hover:text-primary">contact@caringhearts.com</a>
              </li>
            </ul>
          </div>
          
          {/* Newsletter Signup */}
          <div className="space-y-4">
            <h3 className="text-xl font-headline font-semibold">Newsletter</h3>
            <p className="text-muted-foreground">Stay up to date with our latest news and offers.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Your Email" className="bg-background" />
              <Button type="submit" variant="secondary" size="icon" aria-label="Subscribe to newsletter">
                <Send className="h-5 w-5" />
              </Button>
            </form>
             <div className="pt-4">
                <h4 className="font-semibold text-muted-foreground mb-2">Accreditations</h4>
                <div className="flex items-center gap-4 opacity-70">
                    {accreditationLogos.map((logo, index) => (
                         <Image key={index} src={logo.src} alt={logo.alt} data-ai-hint={logo.hint} width={120} height={50} className="object-contain" />
                    ))}
                </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-border/50" />

        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Caring Hearts. All Rights Reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
