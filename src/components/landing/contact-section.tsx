import { ContactForm } from './contact-form';

export function ContactSection() {
  return (
    <section id="contact" className="w-full bg-background py-20 sm:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Solicite su Asesoría
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Complete el formulario y uno de nuestros especialistas se pondrá en contacto con usted para evaluar sus necesidades y proponerle una solución a medida.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-2xl">
            <div className="rounded-lg border bg-card p-6 shadow-subtle sm:p-8">
                <ContactForm />
            </div>
        </div>
      </div>
    </section>
  );
}
