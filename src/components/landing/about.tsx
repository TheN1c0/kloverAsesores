import { CheckCircle2 } from 'lucide-react';

const strengths = [
  {
    name: 'Experiencia técnica comprobada',
    description: 'Nuestro equipo posee un profundo conocimiento de las normativas y procesos de certificación.',
  },
  {
    name: 'Enfoque en cumplimiento y evidencia',
    description: 'Trabajamos con rigor para asegurar la conformidad y una gestión documental robusta y auditable.',
  },
  {
    name: 'Acompañamiento y seguimiento real',
    description: 'No solo implementamos; le acompañamos en cada etapa para garantizar la mejora continua y el éxito.',
  },
];

export function About() {
  return (
    <section id="about" className="w-full bg-secondary py-20 sm:py-28">
      <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Sobre Nosotros
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            KLOVER es una consultora chilena especializada en la implementación y mantenimiento de Sistemas de Gestión de Calidad, Medio Ambiente, y Seguridad y Salud en el Trabajo. Nuestra misión es ser un socio estratégico para las organizaciones que buscan la excelencia, el cumplimiento normativo y la mejora continua a través de estándares internacionales.
          </p>
        </div>
        <div className="space-y-6">
          <ul className="space-y-4">
            {strengths.map((strength) => (
              <li key={strength.name} className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">{strength.name}</h3>
                  <p className="text-muted-foreground">{strength.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
