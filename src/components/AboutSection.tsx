import { ArrowUpRight, Crosshair, MoveRight, ShieldCheck } from 'lucide-react';
import teamPhoto from '../assets/images/Equipo corporativo frente a muro industrial.png';
import forkliftPhoto from '../assets/images/filuz-instalaciones/filuz-montacargas.webp';
import { EditorialHeading, ServiceRibbon } from './EditorialLayout';

const pillars = [
  { title: 'Precisión', description: 'Experiencia y organización en el manejo de mercancías.', icon: Crosshair },
  { title: 'Confianza', description: 'Resguardo, atención personalizada y respaldo operativo.', icon: ShieldCheck },
  { title: 'Movimiento', description: 'Soluciones logísticas, portuarias y de transporte para acompañar tus operaciones comerciales.', icon: MoveRight },
];

const figures = [
  { value: '32.000 m²', label: 'Patios abiertos' },
  { value: '7.000 m²', label: 'Galpones cerrados' },
  { value: '39.000 m²', label: 'Superficie conjunta' },
  { value: '24 horas', label: 'Monitoreo permanente' },
];

export default function AboutSection() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="scroll-mt-20 bg-ui-surface text-brand-primary">
      <ServiceRibbon />
      <div className="filuz-editorial-shell filuz-editorial-section">
        <EditorialHeading id="nosotros-title" label="Conoce FILUZ">
          Tu aliado estratégico en logística <br className="hidden sm:block" />y comercio internacional.
        </EditorialHeading>

        <div className="grid items-center gap-4 min-[800px]:grid-cols-2 min-[800px]:gap-[clamp(2.5rem,3.4vw,3rem)]">
          <div className="relative grid h-[clamp(15rem,69vw,20.625rem)] grid-rows-2 gap-2 min-[800px]:h-[clamp(18rem,24vw,21rem)]">
            <img src={teamPhoto} alt="Equipo de FILUZ frente al muro metálico de las instalaciones" width={1024} height={1536}
              loading="lazy" decoding="async" className="size-full min-h-0 rounded-[9px] object-cover object-center" />
            <img src={forkliftPhoto} alt="Montacargas junto a un camión en un galpón de FILUZ" width={1016} height={762}
              loading="lazy" decoding="async" className="size-full min-h-0 rounded-[9px] object-cover object-[50%_46%]" />
            <div aria-hidden="true" className="pointer-events-none absolute top-1/2 right-1 flex size-[4.25rem] -translate-y-1/2 flex-col items-center justify-center rounded-full border-[5px] border-ui-surface bg-brand-accent text-center font-display text-[10px] leading-[1.05] font-extrabold uppercase min-[800px]:right-0 min-[800px]:translate-x-1/2">
              <span>FILUZ</span><span>Puerto</span><span>Cabello</span>
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-[15px] leading-relaxed text-ui-secondary">
              Somos <strong className="font-semibold text-brand-primary">FILUZ, C.A.</strong>, una empresa venezolana especializada en almacenamiento de mercancías, operaciones portuarias, régimen In-Bond y soluciones integrales de logística y transporte. Desde Puerto Cabello atendemos a empresas importadoras, exportadoras, industriales y comercializadoras.
            </p>
            <ul className="mt-2">
              {pillars.map(({ title, description, icon: Icon }) => (
                <li key={title} className="flex items-center gap-3 border-b border-ui-border-subtle py-2.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ui-background-alt text-ui-accent"><Icon aria-hidden="true" className="size-4" /></span>
                  <div>
                    <h3 className="text-[15px] leading-tight font-extrabold">{title}</h3>
                    <p className="mt-0.5 text-sm leading-snug text-ui-secondary">{description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a href="#servicios" aria-label="Importa, exporta y avanza. Conocer los servicios de FILUZ" className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-primary px-5 text-[13px] font-bold text-[#fff] transition-colors hover:bg-brand-secondary">
              Importa, exporta y avanza. <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-y-4 border-t border-ui-border pt-4 min-[800px]:grid-cols-4">
          {figures.map(({ value, label }) => (
            <div key={label} className="flex min-w-0 flex-col-reverse gap-1 border-ui-border px-2.5 odd:border-r sm:px-4 min-[800px]:not-last:border-r">
              <dt className="text-xs leading-snug text-ui-secondary sm:text-[13px]">{label}</dt>
              <dd className="flex items-baseline gap-2 font-display text-[clamp(1.375rem,3.05vw,2.5rem)] leading-tight font-extrabold tracking-[-0.055em]">
                {value}<span aria-hidden="true" className="inline-block size-1.5 shrink-0 rotate-45 bg-brand-accent" />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
