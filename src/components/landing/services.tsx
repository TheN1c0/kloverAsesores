import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Leaf, HardHat, ClipboardCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: Award,
    title: 'Implementación ISO 9001',
    description: 'Desarrollamos e implementamos su Sistema de Gestión de Calidad para optimizar procesos y aumentar la satisfacción del cliente.',
  },
  {
    icon: Leaf,
    title: 'Implementación ISO 14001',
    description: 'Le guiamos en la adopción de un Sistema de Gestión Ambiental para controlar sus impactos, cumplir la ley y mejorar su desempeño.',
  },
  {
    icon: HardHat,
    title: 'Implementación ISO 45001',
    description: 'Implementamos su Sistema de Gestión de Seguridad y Salud en el Trabajo para prevenir lesiones y proteger a sus colaboradores.',
  },
  {
    icon: ClipboardCheck,
    title: 'Auditorías Internas',
    description: 'Realizamos auditorías internas para verificar la conformidad de su sistema y preparar a su organización para la certificación externa.',
  },
];

export function Services() {
  return (
    <section id="services" className="w-full bg-background py-20 sm:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Nuestros Servicios
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Ofrecemos un portafolio completo de servicios de consultoría para guiar a su organización hacia la certificación y la mejora continua.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title} className="text-left shadow-subtle transition-shadow hover:shadow-hover">
              <CardHeader className="items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
