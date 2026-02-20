import Link from 'next/link';
import { KloverLogo } from '@/components/icons';

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        <div className="space-y-4">
          <KloverLogo className="[&>span]:text-background [&>svg]:text-primary" />
          <p className="text-sm text-muted-foreground [&_a]:text-primary-foreground">
            Asesoría en Calidad, Medio Ambiente y Prevención de Riesgos.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="font-semibold uppercase">Contacto</h4>
          <ul className="space-y-2 text-sm text-muted-foreground [&_a]:text-primary-foreground">
            <li>Santiago, Chile</li>
            <li>
              <a href="mailto:contacto@klover.cl" className="hover:text-primary">
                contacto@klover.cl
              </a>
            </li>
            <li>
              <a href="tel:+56212345678" className="hover:text-primary">
                +56 2 1234 5678
              </a>
            </li>
            <li>Lunes a Viernes: 09:00 - 18:00</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-semibold uppercase">Legal</h4>
          <ul className="space-y-2 text-sm text-muted-foreground [&_a]:text-primary-foreground">
            <li>
              <Link href="#" className="hover:text-primary">
                Política de Privacidad
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-primary">
                Términos y Condiciones
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/20">
        <div className="container mx-auto flex items-center justify-between px-4 py-4 text-sm text-muted-foreground md:px-6">
          <p>&copy; {new Date().getFullYear()} Klover Asesores. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
