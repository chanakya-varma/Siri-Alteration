import { useState } from 'react';
import heroAtelierImg from './assets/hero-atelier.jpg';
import southAsianCraftImg from './assets/south-asian-craft.jpg';
import bespokeFittingImg from './assets/bespoke-fitting.jpg';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProcessAndAbout } from './components/ProcessAndAbout';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Navbar />
      <main>
        <Hero
          heroImage={heroAtelierImg}
          onBookClick={() => scrollToSection('contact')}
          onExploreClick={() => scrollToSection('services')}
        />
        <ServicesSection
          traditionalImage={southAsianCraftImg}
          fittingImage={bespokeFittingImg}
          onSelectService={handleSelectService}
        />
        <ProcessAndAbout
          aboutImage={southAsianCraftImg}
          onBookClick={() => scrollToSection('contact')}
        />
        <BookingSection selectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
