import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const steps = [
  {
    step: '01',
    title: 'Diagnóstico Inicial',
    description: 'Evaluamos el estado actual de su organización frente a los requisitos de la norma, identificando brechas y oportunidades de mejora.',
  },
  {
    step: '02',
    title: 'Plan de Implementación',
    description: 'Diseñamos un plan de trabajo a medida, con hitos, responsables y plazos definidos para cerrar las brechas detectadas.',
  },
  {
    step: '03',
    title: 'Seguimiento y Mejora',
    description: 'Acompañamos en la ejecución del plan, capacitando al personal, desarrollando la documentación y verificando la eficacia de las acciones.',
  },
  {
    step: '04',
    title: 'Auditoría y Certificación',
    description: 'Realizamos auditorías internas para validar el sistema y preparamos a su equipo para enfrentar con éxito la auditoría de certificación externa.',
  },
];

export function Methodology() {
  return (
    <section id="methodology" className="w-full bg-secondary py-20 sm:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Nuestra Metodología de Trabajo
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Seguimos un proceso estructurado y probado para garantizar una implementación exitosa y sostenible de su sistema de gestión.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <Card key={step.step} className="flex flex-col border-t-4 border-primary bg-card shadow-subtle transition-shadow hover:shadow-hover">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-primary/10 text-xl font-bold text-primary">
                  {step.step}
                </div>
                <CardTitle className="text-xl">{step.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
