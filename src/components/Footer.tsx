import { ArrowUp, ArrowUpRight } from 'lucide-react';
import logoNegativo from '../assets/filuz-brand/logo-negativo.png';

const navigation = [
  ['Inicio', '#inicio'], ['Nosotros', '#nosotros'], ['Servicios logísticos', '#servicios'],
  ['Instalaciones', '#instalaciones'], ['Contacto comercial', '#contacto'],
];

export default function Footer() {
  return (
    <footer className="bg-brand-primary py-6 text-brand-light sm:py-8">
      <div className="filuz-editorial-shell">
        <div className="grid gap-x-8 gap-y-5 border-b border-[#3d5b6c] pb-5 min-[800px]:grid-cols-[1.15fr_0.65fr_1.2fr]">
          <div>
            <a href="#inicio" aria-label="FILUZ, C.A. — Inicio" className="inline-block rounded-sm">
              <img src={logoNegativo} alt="FILUZ, C.A. Almacenes Generales de Depósito" className="h-auto w-[155px] sm:w-[175px]" />
            </a>
            <p className="mt-2 max-w-[48ch] text-[13px] leading-relaxed text-slate-300">
              FILUZ, C.A. · Almacenes Generales de Depósito e In-Bond. Almacenamiento, operaciones portuarias y soluciones logísticas en Puerto Cabello.
            </p>
            <p className="mt-1 text-[13px] text-slate-300">RIF J-075788168</p>
            <p className="mt-2 text-sm font-semibold italic">«Importa, exporta y avanza»</p>
          </div>

          <nav aria-label="Navegación al pie">
            <h2 className="mb-2 text-sm font-bold text-[#fff]">Navegación</h2>
            <ul className="flex flex-wrap gap-x-4 text-[13px] min-[800px]:flex-col min-[800px]:items-start">
              {navigation.map(([label, href]) => (
                <li key={href}><a href={href} className="inline-block py-1.5 text-slate-300 hover:text-amber-300 hover:underline">{label}</a></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-2 text-sm font-bold text-[#fff]">Atención comercial</h2>
            <address className="text-[13px] leading-relaxed text-slate-300 not-italic">
              <div className="flex flex-wrap items-center gap-x-4">
                <a href="tel:+584124741020" className="py-1 hover:text-amber-300 hover:underline">+58 412-4741020</a>
                <a href="https://wa.me/584124741020" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 py-1 hover:text-amber-300 hover:underline">
                  WhatsApp <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </div>
              <div className="flex flex-wrap gap-x-4">
                <a href="mailto:info@filuzca.com" className="py-1 hover:text-amber-300 hover:underline">info@filuzca.com</a>
                <a href="mailto:filuzagd@hotmail.com" className="py-1 hover:text-amber-300 hover:underline">filuzagd@hotmail.com</a>
              </div>
              <a href="https://www.instagram.com/filuz.c.a/" target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:text-amber-300 hover:underline">@filuz.c.a en Instagram</a>
              <p className="mt-1">Av. 51, Zona Industrial Anauco, Puerto Cabello, estado Carabobo, Venezuela. Código postal 2050.</p>
            </address>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 pt-2 text-xs text-slate-300">
          <p>© {new Date().getFullYear()} FILUZ, C.A. Todos los derechos reservados.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex min-h-11 items-center gap-1.5 font-semibold hover:text-amber-300">
            Volver arriba <ArrowUp aria-hidden="true" className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
