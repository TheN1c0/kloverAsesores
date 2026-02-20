'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';

const trustPoints = [
  'Cumplimiento normativo',
  'Mejora continua',
  'Gestión documentada',
];

export function Hero() {
  const { hero: heroImage } = placeholderImages;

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
  };

  return (
    <section id="hero" className="w-full border-b">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid min-h-[calc(100vh-72px)] max-h-[900px] items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Asesoría en Calidad, Medio Ambiente y Prevención de Riesgos
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              Implementación, seguimiento y auditorías de normas ISO para organizaciones en Chile.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href="#contact" onClick={(e) => handleScrollTo(e, 'contact')}>
                  Solicitar Asesoría
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#services" onClick={(e) => handleScrollTo(e, 'services')}>
                  Ver Servicios
                </Link>
              </Button>
            </div>
          </div>
          <div className="hidden items-center justify-center lg:flex">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              width={550}
              height={550}
              className="rounded-xl object-cover shadow-lg"
              data-ai-hint={heroImage.hint}
              priority
            />
          </div>
        </div>
      </div>
      <div className="border-t bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 gap-x-6 gap-y-4 py-6 sm:grid-cols-3">
            {trustPoints.map((point) => (
              <div key={point} className="flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground sm:justify-start">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
