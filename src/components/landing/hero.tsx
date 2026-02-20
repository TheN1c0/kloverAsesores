'use client';
import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

const trustPoints = [
  'Cumplimiento normativo',
  'Mejora continua',
  'Gestión documentada',
];

export function Hero() {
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
    <section id="hero" className="relative w-full h-[calc(100vh-72px)] min-h-[500px] max-h-[900px] flex items-center justify-center text-center text-white border-b">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <iframe
          src="https://www.youtube.com/embed/mmnsyatMGyM?autoplay=1&mute=1&loop=1&playlist=mmnsyatMGyM&controls=0&showinfo=0&autohide=1&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&fs=0"
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          title="background video"
        ></iframe>
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-6">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl animate-in fade-in-0 slide-in-from-top-4 duration-1000">
            Asesoría en Calidad, Medio Ambiente y Prevención de Riesgos
          </h1>
          <p className="max-w-[600px] mx-auto text-lg md:text-xl text-gray-200 animate-in fade-in-0 slide-in-from-top-2 duration-1000 delay-200">
            Implementación, seguimiento y auditorías de normas ISO para organizaciones en Chile.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row justify-center animate-in fade-in-0 duration-1000 delay-400">
            <Button asChild size="lg">
              <Link href="#contact" onClick={(e) => handleScrollTo(e, 'contact')}>
                Solicitar Asesoría
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="#services" onClick={(e) => handleScrollTo(e, 'services')}>
                Ver Servicios
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full border-t bg-background/80 backdrop-blur-sm">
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
