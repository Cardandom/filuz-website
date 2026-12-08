import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Globe3D from './Globe3D';
import { Anchor, Compass, Package, Warehouse, ShieldCheck, ChevronDown, ArrowRight, Truck } from 'lucide-react';
import heroPort from '../assets/images/port_terminal_puerto_cabello_1794432625411.jpg';
import heroEntrance from '../assets/images/entrada-filuz.png';
import sceneForklift from '../assets/images/filuz-instalaciones/filuz-montacargas.webp';
import sceneWarehouse from '../assets/images/filuz-instalaciones/filuz-nave-principal.webp';
import sceneGoods from '../assets/images/filuz-instalaciones/filuz-almacen-mercancias.webp';
import './CinematicHero.css';

gsap.registerPlugin(ScrollTrigger);

interface CinematicProps {
  onOpenQuoteModal: () => void;
}

export default function CinematicScrollExperience({ onOpenQuoteModal }: CinematicProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);

  // References for scene elements
  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const scene3Ref = useRef<HTMLDivElement>(null);
  const scene4Ref = useRef<HTMLDivElement>(null);
  const scene5Ref = useRef<HTMLDivElement>(null);
  const scene6Ref = useRef<HTMLDivElement>(null);

  // Image references for parallax
  const img2Ref = useRef<HTMLImageElement>(null);
  const img3Ref = useRef<HTMLImageElement>(null);
  const img4Ref = useRef<HTMLImageElement>(null);
  const img5Ref = useRef<HTMLImageElement>(null);

  const scenes = [
    {
      id: '01',
      title: 'Almacenamiento y resguardo',
      subtitle: 'FILUZ, C.A. · Puerto Cabello',
      icon: Compass,
    },
    {
      id: '02',
      title: 'Comercio internacional',
      subtitle: 'Puerto Cabello, Carabobo',
      icon: Anchor,
    },
    {
      id: '03',
      title: 'Manejo de mercancías',
      subtitle: 'Experiencia en diferentes cargas',
      icon: Package,
    },
    {
      id: '04',
      title: 'Infraestructura de almacenamiento',
      subtitle: 'Patios y galpones',
      icon: Warehouse,
    },
    {
      id: '05',
      title: 'Custodia y resguardo',
      subtitle: 'Monitoreo y respaldo',
      icon: ShieldCheck,
    },
    {
      id: '06',
      title: 'Importa, exporta y avanza',
      subtitle: 'Tu aliado en cada operación',
      icon: Compass,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!pinSectionRef.current || !containerRef.current) return;

      // Master scroll timeline pinned for 500vh of immersive scrub
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
          pin: pinSectionRef.current,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            setScrollProgress(p);
            const idx = Math.min(Math.floor(p * 5.99), 5);
            setCurrentSceneIndex(idx);
          },
        },
      });

      // SCENE 1 -> SCENE 2 (0% -> 20%)
      // Globe zooms and fades out as port scene rises
      tl.to(
        scene1Ref.current,
        {
          opacity: 0,
          scale: 1.25,
          filter: 'blur(10px)',
          ease: 'power1.inOut',
          duration: 0.2,
        },
        0.15
      );

      tl.fromTo(
        scene2Ref.current,
        { opacity: 0, scale: 1.15, filter: 'blur(12px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', ease: 'power2.out', duration: 0.2 },
        0.18
      );

      // Parallax on Port Image
      if (img2Ref.current) {
        tl.fromTo(
          img2Ref.current,
          { scale: 1.2, yPercent: -5 },
          { scale: 1.05, yPercent: 5, ease: 'none', duration: 0.3 },
          0.18
        );
      }

      // SCENE 2 -> SCENE 3 (20% -> 40%)
      tl.to(
        scene2Ref.current,
        {
          opacity: 0,
          scale: 0.92,
          filter: 'blur(8px)',
          ease: 'power1.inOut',
          duration: 0.2,
        },
        0.36
      );

      tl.fromTo(
        scene3Ref.current,
        { opacity: 0, scale: 1.15, filter: 'blur(12px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', ease: 'power2.out', duration: 0.2 },
        0.38
      );

      if (img3Ref.current) {
        tl.fromTo(
          img3Ref.current,
          { scale: 1.2, xPercent: -3 },
          { scale: 1.05, xPercent: 3, ease: 'none', duration: 0.3 },
          0.38
        );
      }

      // SCENE 3 -> SCENE 4 (40% -> 60%)
      tl.to(
        scene3Ref.current,
        {
          opacity: 0,
          scale: 0.92,
          filter: 'blur(8px)',
          ease: 'power1.inOut',
          duration: 0.2,
        },
        0.56
      );

      tl.fromTo(
        scene4Ref.current,
        { opacity: 0, scale: 1.15, filter: 'blur(12px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', ease: 'power2.out', duration: 0.2 },
        0.58
      );

      if (img4Ref.current) {
        tl.fromTo(
          img4Ref.current,
          { scale: 1.25, yPercent: 4 },
          { scale: 1.02, yPercent: -4, ease: 'none', duration: 0.3 },
          0.58
        );
      }

      // SCENE 4 -> SCENE 5 (60% -> 80%)
      tl.to(
        scene4Ref.current,
        {
          opacity: 0,
          scale: 0.92,
          filter: 'blur(8px)',
          ease: 'power1.inOut',
          duration: 0.2,
        },
        0.76
      );

      tl.fromTo(
        scene5Ref.current,
        { opacity: 0, scale: 1.15, filter: 'blur(12px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', ease: 'power2.out', duration: 0.2 },
        0.78
      );

      if (img5Ref.current) {
        tl.fromTo(
          img5Ref.current,
          { scale: 1.2, xPercent: 3 },
          { scale: 1.04, xPercent: -3, ease: 'none', duration: 0.3 },
          0.78
        );
      }

      // SCENE 5 -> SCENE 6 (80% -> 100%)
      tl.to(
        scene5Ref.current,
        {
          opacity: 0,
          scale: 0.92,
          filter: 'blur(8px)',
          ease: 'power1.inOut',
          duration: 0.18,
        },
        0.92
      );

      tl.fromTo(
        scene6Ref.current,
        { opacity: 0, scale: 0.95, yPercent: 10 },
        { opacity: 1, scale: 1, yPercent: 0, ease: 'power2.out', duration: 0.2 },
        0.93
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="inicio" ref={containerRef} className="relative w-full h-[600vh] bg-brand-primary">
      {/* Pinned Stage Container */}
      <div
        ref={pinSectionRef}
        className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-brand-primary"
      >
        {/* Subtle cinematic grain / letterbox overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-b from-brand-primary/70 via-transparent to-brand-primary/80"
          style={{ opacity: Math.min(Math.max((scrollProgress - 0.12) / 0.06, 0), 1) }}
        />

        {/* Right side progress indicators */}
        <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-30 flex-col gap-3">
          {scenes.map((sc, i) => (
            <div
              key={sc.id}
              className={`flex items-center gap-3 transition-all duration-300 ${
                i === currentSceneIndex ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-35'
              }`}
            >
              <span className={`text-[11px] font-mono ${i === currentSceneIndex ? 'text-amber-400 font-bold' : 'text-slate-400'}`}>
                {sc.id}
              </span>
              <div
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentSceneIndex
                    ? 'w-8 bg-amber-400'
                    : 'w-2 bg-slate-700'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Bottom scroll hint indicator */}
        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-xs font-mono text-slate-400 transition-opacity duration-500 ${currentSceneIndex === 0 ? 'filuz-hero__scroll-hint' : ''} ${
            scrollProgress > 0.95 ? 'opacity-0 pointer-events-none' : 'opacity-85'
          }`}
        >
          <span className="tracking-widest uppercase text-[10px]">Desliza para explorar la narrativa</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-amber-400" />
        </div>

        {/* ==================== SCENE 1: 3D GLOBE HERO ==================== */}
        <div
          ref={scene1Ref}
          className="filuz-hero absolute inset-0 z-10"
        >
          {/* The globe keeps its existing scene and interactions inside a smaller visual frame. */}
          <div className="filuz-hero__globe">
            <Globe3D scrollProgress={Math.min(scrollProgress * 4, 1)} />
          </div>

          <div className="filuz-hero__layout">
            <div className="filuz-hero__main">
              <div className="filuz-hero__images">
                <figure className="filuz-hero__image filuz-hero__image--port">
                  <img src={heroPort} alt="Operaciones en una terminal portuaria" />
                  <figcaption>
                    <span>Conexión portuaria</span>
                    <strong>Puerto Cabello</strong>
                  </figcaption>
                </figure>
                <figure className="filuz-hero__image filuz-hero__image--warehouse">
                  <img src={heroEntrance} alt="Entrada de FILUZ C.A. en Puerto Cabello" />
                  <figcaption>
                    <span>Espacio para avanzar</span>
                    <strong>Almacenamiento</strong>
                  </figcaption>
                </figure>
              </div>

              <div className="filuz-hero__copy">
                <div className="filuz-hero__text">
                  <div className="filuz-hero__eyebrow">
                    <span className="filuz-hero__eyebrow-dot" />
                    <span>Almacenes Generales de Depósito e In-Bond</span>
                    <span className="filuz-hero__eyebrow-separator">/</span>
                    <span>Puerto Cabello</span>
                  </div>

                  <h1>
                    FILUZ, C.A.
                  </h1>

                  <p>
                    Tu aliado confiable en almacenamiento, operaciones portuarias y soluciones logísticas integrales.
                  </p>
                </div>

                <div className="filuz-hero__actions">
                  <button onClick={onOpenQuoteModal} className="filuz-hero__primary-action">
                    <span>Solicitar cotización</span>
                    <ArrowRight aria-hidden="true" />
                  </button>

                  <a href="#servicios" className="filuz-hero__secondary-action">
                    Conocer servicios
                  </a>
                </div>
              </div>
            </div>

            <div className="filuz-hero__highlights" aria-label="Servicios destacados">
              <div className="filuz-hero__highlight">
                <span className="filuz-hero__highlight-icon"><Warehouse aria-hidden="true" /></span>
                <span><strong>Almacenamiento</strong><small>Espacio para tu carga.</small></span>
              </div>
              <div className="filuz-hero__highlight">
                <span className="filuz-hero__highlight-icon"><Anchor aria-hidden="true" /></span>
                <span><strong>Operaciones portuarias</strong><small>Bolipuertos y UCOCAR.</small></span>
              </div>
              <div className="filuz-hero__highlight">
                <span className="filuz-hero__highlight-icon"><Truck aria-hidden="true" /></span>
                <span><strong>Transporte</strong><small>Movilización de mercancías.</small></span>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== SCENE 2: PORT ENVIRONMENT ==================== */}
        <div
          ref={scene2Ref}
          className="absolute inset-0 z-10 flex items-center justify-center opacity-0 pointer-events-none"
        >
          {/* Background Image with Parallax & Scrim */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              ref={img2Ref}
              src={heroPort}
              alt="Terminal portuaria con contenedores"
              className="w-full h-full object-left object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/60 to-brand-primary/70" />
            <div className="absolute inset-0 bg-blue-950/20 mix-blend-multiply" />
          </div>

          {/* Narrative Content */}
          <div className="relative z-20 max-w-4xl mx-auto px-6 sm:px-12 text-center pointer-events-auto">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 mb-3 tracking-widest uppercase">
              <Anchor className="w-4 h-4" />
              <span>02. ¿POR QUÉ ELEGIRNOS?</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight text-balance">
              Conectados con el comercio internacional.
            </h2>
            <p className="text-base sm:text-xl text-slate-200 max-w-2xl mx-auto font-light leading-relaxed mb-6">
              Operaciones portuarias en Bolipuertos y UCOCAR, con soluciones logísticas para empresas importadoras y exportadoras.
            </p>
            <div className="text-xs font-mono text-slate-400">
              Operador portuario · In-Bond · Puerto Cabello
            </div>
          </div>
        </div>

        {/* ==================== SCENE 3: FORKLIFT & CARGO MANEUVERS ==================== */}
        <div
          ref={scene3Ref}
          className="absolute inset-0 z-10 flex items-center justify-center opacity-0 pointer-events-none"
        >
          <div className="absolute inset-0 overflow-hidden">
            <img
              ref={img3Ref}
              src={sceneForklift}
              alt="Montacargas junto a carga dentro de una nave industrial"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/60 to-brand-primary/70" />
            <div className="absolute inset-0 bg-amber-950/15 mix-blend-multiply" />
          </div>

          <div className="relative z-20 max-w-4xl mx-auto px-6 sm:px-12 text-center pointer-events-auto">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 mb-3 tracking-widest uppercase">
              <Package className="w-4 h-4" />
              <span>03. ¿POR QUÉ ELEGIRNOS?</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight text-balance">
              Experiencia en cada tipo de carga.
            </h2>
            <p className="text-base sm:text-xl text-slate-200 max-w-2xl mx-auto font-light leading-relaxed mb-6">
              Personal capacitado para el manejo de carga suelta, a granel, contenerizada, vehículos y maquinaria.
            </p>
            <div className="text-xs font-mono text-slate-400">
              Carga general · Contenedores · Vehículos y maquinaria
            </div>
          </div>
        </div>

        {/* ==================== SCENE 4: EXPANSIVE RACKING WAREHOUSE ==================== */}
        <div
          ref={scene4Ref}
          className="absolute inset-0 z-10 flex items-center justify-center opacity-0 pointer-events-none"
        >
          <div className="absolute inset-0 overflow-hidden">
            <img
              ref={img4Ref}
              src={sceneWarehouse}
              alt="Interior de un galpón cerrado con techo verde"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/55 to-brand-primary/75" />
            <div className="absolute inset-0 bg-blue-950/20 mix-blend-multiply" />
          </div>

          <div className="relative z-20 max-w-4xl mx-auto px-6 sm:px-12 text-center pointer-events-auto">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 mb-3 tracking-widest uppercase">
              <Warehouse className="w-4 h-4" />
              <span>04. ¿POR QUÉ ELEGIRNOS?</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight text-balance">
              39.000 m² al servicio de tu operación.
            </h2>
            <p className="text-base sm:text-xl text-slate-200 max-w-2xl mx-auto font-light leading-relaxed mb-6">
              32.000 m² de patios abiertos en concreto y 7.000 m² de galpones cerrados para el manejo y almacenamiento de mercancías.
            </p>
            <div className="text-xs font-mono text-slate-400">
              32.000 m² de patios · 7.000 m² de galpones
            </div>
          </div>
        </div>

        {/* ==================== SCENE 5: CARGO CUSTODY & BONDED DEPOSIT ==================== */}
        <div
          ref={scene5Ref}
          className="absolute inset-0 z-10 flex items-center justify-center opacity-0 pointer-events-none"
        >
          <div className="absolute inset-0 overflow-hidden">
            <img
              ref={img5Ref}
              src={sceneGoods}
              alt="Interior de un almacén con sacos de mercancía"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/60 to-brand-primary/75" />
          </div>

          <div className="relative z-20 max-w-4xl mx-auto px-6 sm:px-12 text-center pointer-events-auto">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 mb-3 tracking-widest uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>05. ¿POR QUÉ ELEGIRNOS?</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight text-balance">
              Seguridad y respaldo para tu mercancía.
            </h2>
            <p className="text-base sm:text-xl text-slate-200 max-w-2xl mx-auto font-light leading-relaxed mb-6">
              Resguardo de mercancías, monitoreo permanente las 24 horas y fianzas para operaciones de traslado y carga In-Bond.
            </p>
            <div className="text-xs font-mono text-slate-400">
              Resguardo · Monitoreo 24 horas · Fianzas de traslado
            </div>
          </div>
        </div>

        {/* ==================== SCENE 6: COMMERCIAL CLOSING & SLOGAN ==================== */}
        <div
          ref={scene6Ref}
          className="absolute inset-0 z-20 flex items-center justify-center p-6 md:p-12 opacity-0 pointer-events-none"
        >
          <div className="relative z-20 max-w-3xl mx-auto text-center pointer-events-auto">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest mb-4">
              <span>«Importa, exporta y avanza»</span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-black text-white mb-6 tracking-tight text-balance">
              Un aliado en cada etapa de tu operación.
            </h2>

            <p className="text-base sm:text-xl text-slate-300 max-w-xl mx-auto font-light leading-relaxed mb-8">
              Atención personalizada, transporte y asesoría logística, marítima y portuaria para acompañarte en tus operaciones comerciales.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-all shadow-xl hover:shadow-amber-400/25"
              >
                <span>Solicitar cotización</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="https://wa.me/584124741020"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-all"
              >
                <span>Hablar con un asesor</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
