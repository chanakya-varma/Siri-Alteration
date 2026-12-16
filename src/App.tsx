import { useState } from 'react';
import bespokeFittingImg from './assets/bespoke-fitting.jpg';
import denimHemImg from './assets/denim-hem.jpg';
import heroAtelierImg from './assets/hero-atelier.jpg';
import salwarSuitImg from './assets/salwar-suit.jpg';
import sareeBlouseImg from './assets/saree-blouse.jpg';
import southAsianCraftImg from './assets/south-asian-craft.jpg';
import studioConsultationImg from './assets/studio-consultation.jpg';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { GalleryAndReels } from './components/GalleryAndReels';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProcessAndAbout } from './components/ProcessAndAbout';
import { ReviewsAndFaq } from './components/ReviewsAndFaq';
import { ServicesSection } from './components/ServicesSection';
import type { MediaKey } from './data/atelier';

const MEDIA_MAP: Record<MediaKey, string> = {
  hero: heroAtelierImg,
  southAsian: southAsianCraftImg,
  fitting: bespokeFittingImg,
  sareeBlouse: sareeBlouseImg,
  salwarSuit: salwarSuitImg,
  denimHem: denimHemImg,
  consultation: studioConsultationImg,
};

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
          heroImage={MEDIA_MAP.hero}
          accentImage={MEDIA_MAP.sareeBlouse}
          onBookClick={() => scrollToSection('contact')}
          onExploreClick={() => scrollToSection('services')}
        />
        <ServicesSection
          mediaMap={MEDIA_MAP}
          onSelectService={handleSelectService}
          onBookClick={() => scrollToSection('contact')}
        />
        <GalleryAndReels
          mediaMap={MEDIA_MAP}
          onSelectService={handleSelectService}
          onBookClick={() => scrollToSection('contact')}
        />
        <ProcessAndAbout
          aboutImage={MEDIA_MAP.southAsian}
          processImage={MEDIA_MAP.consultation}
          onBookClick={() => scrollToSection('contact')}
        />
        <ReviewsAndFaq onBookClick={() => scrollToSection('contact')} />
        <BookingSection selectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
