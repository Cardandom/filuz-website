import { useState } from 'react';
import { ArrowUpRight, Clock3, FileCheck2, HardHat, MessagesSquare } from 'lucide-react';
import warehousePhoto from '../assets/images/filuz-instalaciones/filuz-nave-metalica.webp';
import mainWarehousePhoto from '../assets/images/filuz-instalaciones/filuz-nave-principal.webp';
import entrancePhoto from '../assets/images/filuz-instalaciones/filuz-entrada-original.webp';
import forkliftPhoto from '../assets/images/filuz-instalaciones/filuz-montacargas.webp';
import goodsPhoto from '../assets/images/filuz-instalaciones/filuz-almacen-mercancias.webp';
import { EditorialHeading, ServiceRibbon } from './EditorialLayout';

const strengths = [
  { title: 'Personal capacitado', description: 'Experiencia en diferentes modalidades de carga.', icon: HardHat },
  { title: 'Monitoreo permanente', description: 'Seguimiento de las operaciones las 24 horas.', icon: Clock3 },
  { title: 'Fianzas de traslado', description: 'Respaldo para operaciones de traslado e In-Bond.', icon: FileCheck2 },
  { title: 'Atención personalizada', description: 'Acompañamiento integral y tarifas competitivas.', icon: MessagesSquare },
];

const areas = [
  {
    id: 'galpones', label: '01 / 7.000 m²', title: 'Galpones cerrados',
    image: warehousePhoto, alt: 'Interior de un galpón de FILUZ con estructura metálica y mercancía al fondo',
    description: '7.000 m² de espacios cubiertos destinados al almacenamiento y resguardo de mercancías.',
    details: ['Infraestructura industrial.', 'Almacenamiento bajo techo.'],
  },
  {
    id: 'patios', label: '02 / 32.000 m²', title: 'Patios abiertos',
    image: entrancePhoto, alt: 'Portón y letrero en el acceso a FILUZ', position: 'object-[50%_45%]',
    description: '32.000 m² de patios en concreto destinados al manejo y almacenamiento de mercancías.',
    caption: 'Fotografía contextual del acceso a FILUZ.',
    details: ['Superficie en concreto.', 'Áreas para operaciones de carga.'],
  },
  {
    id: 'manejo', label: '03 / Operaciones', title: 'Área de manejo de carga',
    image: forkliftPhoto, alt: 'Montacargas junto a un camión con sacos dentro de una nave de FILUZ',
    description: 'Instalaciones y equipos de apoyo para la manipulación de diferentes modalidades de mercancía.',
    details: ['Carga suelta, a granel y contenerizada.', 'Vehículos y maquinaria.', 'Personal capacitado.'],
  },
  {
    id: 'reconocimiento', label: '04 / Reconocimiento', title: 'Área de reconocimiento de cargas',
    image: goodsPhoto, alt: 'Sacos de mercancía almacenados en un galpón de FILUZ',
    description: 'Espacio destinado al reconocimiento de mercancías contenerizadas.',
    caption: 'Fotografía contextual de almacenamiento.',
    details: ['Reconocimiento de cargas contenerizadas.', 'Apoyo a operaciones logísticas.'],
  },
];

export default function FacilitySection() {
  const [openArea, setOpenArea] = useState<string | null>(null);

  return (
    <>
      <section aria-labelledby="respaldo-title" className="filuz-editorial-section bg-ui-surface text-brand-primary">
        <div className="filuz-editorial-shell">
          <EditorialHeading id="respaldo-title" label="Respaldo operativo">
            Infraestructura y equipo a tu servicio.
          </EditorialHeading>
          <div className="grid gap-3 min-[800px]:grid-cols-[1fr_1.1fr]">
            <figure className="relative aspect-[1.8] overflow-hidden rounded-[9px] min-[800px]:aspect-auto">
              <img src={mainWarehousePhoto} alt="Vista interior del galpón principal de FILUZ" width={1040} height={780}
                loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
              <figcaption className="absolute right-0 bottom-0 rounded-tl-[9px] bg-brand-accent px-5 py-3 text-sm font-bold sm:px-6 sm:py-4">
                <strong className="block font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-extrabold tracking-tight">39.000 m²</strong>
                Superficie conjunta
              </figcaption>
            </figure>
            <ul className="grid grid-cols-2 rounded-[9px] bg-brand-primary px-3 py-2 text-[#fff] sm:px-4">
              {strengths.map(({ title, description, icon: Icon }) => (
                <li key={title} className="min-w-0 border-[#3d5b6c] p-3 odd:border-r [&:nth-child(-n+2)]:border-b sm:p-4">
                  <span className="mb-2 grid size-7 place-items-center rounded-full bg-brand-accent text-brand-primary"><Icon aria-hidden="true" className="size-4" /></span>
                  <h3 className="text-base leading-tight font-bold tracking-tight sm:text-lg">{title}</h3>
                  <p className="mt-1 text-[13px] leading-snug text-slate-300 sm:text-sm">{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="instalaciones" aria-labelledby="instalaciones-title" className="scroll-mt-20 bg-ui-surface text-brand-primary">
        <ServiceRibbon />
        <div className="filuz-editorial-shell filuz-editorial-section">
          <EditorialHeading id="instalaciones-title" label="Nuestras instalaciones">
            Espacios para cada operación.
          </EditorialHeading>
          <div className="grid gap-x-4 gap-y-5 min-[381px]:grid-cols-2 md:gap-x-5 md:gap-y-6">
            {areas.map((area) => {
              const expanded = openArea === area.id;
              return (
                <article key={area.id} className="min-w-0">
                  <img src={area.image} alt={area.alt} loading="lazy" decoding="async"
                    className={`aspect-[2/1] w-full rounded-lg object-cover min-[381px]:aspect-[4/3] sm:aspect-[2/1] lg:max-h-[15rem] ${area.position ?? 'object-center'}`} />
                  <div className="relative pt-3 sm:pr-12">
                    <p className="text-[11px] leading-4 font-extrabold tracking-[0.1em] text-ui-accent uppercase">{area.label}</p>
                    <h3 className="my-1 font-display text-[clamp(1.05rem,2.1vw,1.4rem)] leading-tight font-extrabold tracking-tight">{area.title}</h3>
                    <p className="text-[13px] leading-snug text-ui-secondary sm:text-sm">{area.description}</p>
                    {area.caption && <p className="mt-1 text-xs leading-snug text-ui-secondary">{area.caption}</p>}
                    <button type="button" aria-expanded={expanded} aria-controls={`detalles-${area.id}`} aria-label={`Características de ${area.title.toLowerCase()}`}
                      onClick={() => setOpenArea(expanded ? null : area.id)}
                      className="group absolute right-1.5 bottom-[calc(100%+0.375rem)] grid size-11 place-items-center rounded-full sm:top-2 sm:right-0 sm:bottom-auto">
                      <span className="grid size-8 place-items-center rounded-full bg-brand-accent text-brand-primary transition-colors group-hover:bg-amber-300">
                        <ArrowUpRight aria-hidden="true" className={`size-4 transition-transform motion-reduce:transition-none ${expanded ? 'rotate-90' : ''}`} />
                      </span>
                    </button>
                    <ul id={`detalles-${area.id}`} hidden={!expanded} className="mt-2 list-disc space-y-1 border-t border-ui-border pt-2 pl-4 text-sm text-ui-body marker:text-brand-secondary">
                      {area.details.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
