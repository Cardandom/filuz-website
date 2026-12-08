import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import isotipoPrincipal from '../assets/filuz-brand/isotipo-principal.png';

interface NavbarProps {
  onOpenQuoteModal: () => void;
  onMenuOpenChange?: (open: boolean) => void;
}

export default function Navbar({ onOpenQuoteModal, onMenuOpenChange }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    onMenuOpenChange?.(menuOpen);
  }, [menuOpen, onMenuOpenChange]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Instalaciones', href: '#instalaciones' },
    { label: 'Contacto', href: '#contacto' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFFFF] border-b border-[#e5eeee] backdrop-blur-md py-3.5 shadow-sm'
          : 'bg-[#FFFFFF] py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single element brand wordmark */}
        <a
          href="#inicio"
          aria-label="FILUZ, C.A. — Inicio"
          className="text-xl sm:text-2xl font-black tracking-tight text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
        >
          <img src={isotipoPrincipal} alt="" className="h-10 sm:h-12 w-auto object-contain" />
        </a>

        {/* Zone 2: 4–5 clean single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-900">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:text-blue-600 active:text-blue-600 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenQuoteModal}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-all shadow-md hover:shadow-amber-400/20 whitespace-nowrap shrink-0"
          >
            <span>Solicitar cotización</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-[#102B3F] hover:text-[#087E80] rounded-lg focus:outline-none"
            aria-label="Abrir menú"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] bg-brand-primary/95 backdrop-blur-xl border-t border-slate-800 p-8 flex flex-col justify-between z-50 animate-in fade-in duration-200">
          <div className="flex flex-col gap-6 pt-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-bold text-white hover:text-amber-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-4 pt-6 border-t border-slate-800">
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full py-3.5 text-center text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-all"
            >
              Solicitar cotización
            </button>
            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 font-mono">
              <span>+58 412-4741020</span>
              <span>Puerto Cabello, VE</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
