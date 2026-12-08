/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import CinematicScrollExperience from './components/CinematicScrollExperience';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import FacilitySection from './components/FacilitySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import WhatsAppButton from './components/WhatsAppButton';
import preloadPort from './assets/images/port_terminal_puerto_cabello_1794432625411.jpg';
import preloadForklift from './assets/images/filuz-instalaciones/filuz-montacargas.webp';
import preloadWarehouse from './assets/images/filuz-instalaciones/filuz-nave-principal.webp';
import preloadGoods from './assets/images/filuz-instalaciones/filuz-almacen-mercancias.webp';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaded, setPreloaded] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const assetImages = [
    preloadPort,
    preloadForklift,
    preloadWarehouse,
    preloadGoods,
  ];

  // Lenis smooth scroll setup
  useEffect(() => {
    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-ui-background text-ui-heading selection:bg-amber-400 selection:text-slate-950">
      {/* Real Preloader with asset verification */}
      {!preloaded && (
        <Preloader
          imageUrls={assetImages}
          onComplete={() => {
            setPreloaded(true);
            // Refresh ScrollTrigger once preloader slides away
            setTimeout(() => {
              ScrollTrigger.refresh();
            }, 300);
          }}
        />
      )}

      {/* Top Navigation */}
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} onMenuOpenChange={setMobileMenuOpen} />

      {/* Main Cinematic Scroll Story Experience */}
      <main className="relative">
        <CinematicScrollExperience onOpenQuoteModal={() => setQuoteModalOpen(true)} />

        {/* Corporate Sections */}
        <AboutSection />
        <ServicesSection onOpenQuoteModal={() => setQuoteModalOpen(true)} />
        <FacilitySection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {preloaded && !quoteModalOpen && !mobileMenuOpen && <WhatsAppButton />}

      {/* Quote Request Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
