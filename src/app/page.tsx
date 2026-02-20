import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { Services } from '@/components/landing/services';
import { Methodology } from '@/components/landing/methodology';
import { IsoStandards } from '@/components/landing/iso-standards';
import { About } from '@/components/landing/about';
import { ContactSection } from '@/components/landing/contact-section';
import { Footer } from '@/components/landing/footer';

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Methodology />
        <IsoStandards />
        <About />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
