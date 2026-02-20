'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

import { KloverLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Servicios', href: 'services' },
  { name: 'Metodología', href: 'methodology' },
  { name: 'Sobre Nosotros', href: 'about' },
  { name: 'Normas ISO', href: 'iso-standards' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 72; // 72px is navbar height
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-background transition-all',
        isScrolled ? 'shadow-sm' : 'border-transparent'
      )}
    >
      <div className="container mx-auto flex h-[72px] items-center justify-between px-4 md:px-6">
        <Link href="#" onClick={(e) => handleScrollTo(e, 'hero')}>
          <KloverLogo />
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={`#${link.href}`}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
          <Button asChild size="sm">
            <Link href="#contact" onClick={(e) => handleScrollTo(e, 'contact')}>
              Contacto
            </Link>
          </Button>
        </nav>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          <span className="sr-only">Toggle menu</span>
        </Button>
      </div>
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <nav className="flex flex-col items-center gap-4 border-t p-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={`#${link.href}`}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="w-full text-center text-lg font-medium text-muted-foreground"
              >
                {link.name}
              </Link>
            ))}
            <Button asChild className="w-full">
              <Link href="#contact" onClick={(e) => handleScrollTo(e, 'contact')}>
                Contacto
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
