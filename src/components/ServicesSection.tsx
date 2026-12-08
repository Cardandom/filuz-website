import { ArrowUpRight } from 'lucide-react';
import goodsPhoto from '../assets/images/filuz-instalaciones/filuz-almacen-mercancias.webp';
import forkliftPhoto from '../assets/images/filuz-instalaciones/filuz-montacargas.webp';
import portPhoto from '../assets/images/port_terminal_puerto_cabello_1794432625411.jpg';
import { EditorialLabel } from './EditorialLayout';

const featuredServices = [
  {
    number: '01', category: 'Depósito', title: 'Almacén General de Depósito e In-Bond',
    description: 'Almacenamiento y resguardo de mercancías, incluyendo operaciones bajo régimen In-Bond, de acuerdo con las condiciones aplicables.',
    photo: goodsPhoto, alt: 'Sacos de mercancía en el galpón de FILUZ',
  },
  {
    number: '02', category: 'Puerto', title: 'Operaciones portuarias',
    description: 'Servicios como operador portuario en Bolipuertos y UCOCAR, con acompañamiento en operaciones de importación y exportación.',
    photo: portPhoto, alt: 'Grúas y contenedores en una terminal portuaria', port: true,
  },
  {
    number: '03', category: 'Carga', title: 'Manejo especializado de carga',
    description: 'Manipulación y descarga de carga suelta, a granel, contenerizada, vehículos y maquinaria, según la naturaleza de cada mercancía.',
    photo: forkliftPhoto, alt: 'Montacargas junto a un camión cargado con sacos en FILUZ',
  },
];

const complementaryServices = [
  {
    number: '04', title: 'Reconocimiento de cargas',
    description: 'Área destinada al reconocimiento de cargas contenerizadas como parte de las operaciones logísticas.',
  },
  {
    number: '05', title: 'Almacenaje y movilización autorizada',
    description: 'Permisos RASDA, RUNSAI y RESQUIM para operaciones de almacenaje y movilización dentro de sus respectivos alcances.',
  },
  {
    number: '06', title: 'Fianzas para traslado de mercancías',
    description: 'Respaldo mediante fianzas para trámites de traslado desde costado de buque y carga bajo régimen In-Bond.',
  },
  {
    number: '07', title: 'Transporte de carga',
    description: 'Movilización de mercancías mediante chasis y bateas, según los requerimientos de cada operación.',
  },
  {
    number: '08', title: 'Soluciones de línea de frío',
    description: 'Equipos de línea de frío y personal con experiencia en operaciones relacionadas con este tipo de carga, previa evaluación de los requerimientos.',
  },
  {
    number: '09', title: 'Asesoría logística, marítima y portuaria',
    description: 'Acompañamiento integral y personalizado en operaciones logísticas, marítimas, portuarias, de transporte y almacenamiento.',
  },
];

export default function ServicesSection({ onOpenQuoteModal }: { onOpenQuoteModal: () => void }) {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="filuz-editorial-section scroll-mt-20 bg-brand-primary text-brand-light">
      <div className="filuz-editorial-shell">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="max-w-[43rem]">
            <div className="text-brand-accent"><EditorialLabel>Nuestros servicios</EditorialLabel></div>
            <h2 id="servicios-title" className="filuz-editorial-title mt-2 max-w-[20ch] text-[#fff]">Soluciones logísticas integrales.</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
              Desde el almacenamiento de mercancías hasta las operaciones portuarias y el transporte de carga, ofrecemos soluciones adaptadas a las necesidades del comercio nacional e internacional.
            </p>
          </div>
          <button type="button" onClick={onOpenQuoteModal} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ui-surface px-5 text-sm font-bold text-brand-primary transition-colors hover:bg-brand-light">
            Solicitar cotización <ArrowUpRight aria-hidden="true" className="size-4" />
          </button>
        </div>

        <div className="grid gap-3.5 min-[900px]:grid-cols-3">
          {featuredServices.map((service) => {
            const photo = (
              <img src={service.photo} alt={service.alt} loading="lazy" decoding="async"
                className="h-[clamp(8rem,23vw,12rem)] w-full rounded-md object-cover min-[900px]:h-[clamp(9rem,11vw,11rem)]" />
            );
            return (
              <article key={service.number} className={`grid min-w-0 items-center gap-3 rounded-[10px] p-3 min-[360px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] min-[900px]:flex min-[900px]:flex-col min-[900px]:items-stretch ${service.port ? 'bg-brand-accent text-brand-primary' : 'bg-[#1b4054] text-[#fff]'}`}>
                {!service.port && photo}
                <div className="min-w-0">
                  <p className={`text-[11px] font-extrabold tracking-[0.11em] uppercase ${service.port ? 'text-brand-primary' : 'text-[#ffc46c]'}`}>{service.number} / {service.category}</p>
                  <h3 className="my-1.5 font-display text-[clamp(1.125rem,2vw,1.4rem)] leading-[1.13] font-extrabold tracking-tight">{service.title}</h3>
                  <p className={`text-sm leading-snug ${service.port ? 'text-brand-primary' : 'text-slate-300'}`}>{service.description}</p>
                  {service.port && <p className="mt-1 text-xs leading-snug">Fotografía portuaria de referencia.</p>}
                  <button type="button" onClick={onOpenQuoteModal} aria-label={`Consultar servicio: ${service.title}`}
                    className={`mt-1 inline-flex min-h-10 items-center gap-1 text-[13px] font-bold hover:underline focus-visible:outline-current ${service.port ? 'text-brand-primary' : 'text-[#ffc46c]'}`}>
                    Consultar servicio <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </button>
                </div>
                {service.port && <div className="min-[900px]:mt-auto">{photo}</div>}
              </article>
            );
          })}
        </div>

        <ul className="mt-3 grid gap-x-4 min-[381px]:grid-cols-2 lg:grid-cols-3 lg:gap-x-6">
          {complementaryServices.map((service) => (
            <li key={service.number} className="flex min-w-0 items-start gap-2 border-t border-[#416073] py-3.5 sm:gap-3">
              <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-secondary text-[11px] font-bold text-[#fff]">{service.number}</span>
              <div className="min-w-0">
                <h3 className="text-base leading-tight font-bold tracking-tight">{service.title}</h3>
                <p className="mt-1 text-[13px] leading-snug text-slate-300">{service.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
