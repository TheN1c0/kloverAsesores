import { Award, Leaf, HardHat } from 'lucide-react';

const standards = [
  {
    icon: Award,
    name: 'ISO 9001',
    area: 'Gestión de Calidad',
  },
  {
    icon: Leaf,
    name: 'ISO 14001',
    area: 'Gestión Ambiental',
  },
  {
    icon: HardHat,
    name: 'ISO 45001',
    area: 'Seguridad y Salud Laboral',
  },
];

export function IsoStandards() {
  return (
    <section id="iso-standards" className="w-full bg-background py-20 sm:py-28">
      <div className="container mx-auto px-4 text-center md:px-6">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Normas ISO que Implementamos
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
            Nos especializamos en los principales estándares internacionales que impulsan la eficiencia, sostenibilidad y seguridad de su organización.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
          {standards.map((standard) => (
            <div
              key={standard.name}
              className="rounded-lg border bg-card p-6 text-center shadow-subtle transition-shadow hover:shadow-hover"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <standard.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">{standard.name}</h3>
              <p className="text-muted-foreground">{standard.area}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
