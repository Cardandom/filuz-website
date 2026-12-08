import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Instagram, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import StorageCalculator from './StorageCalculator';
import { EditorialHeading } from './EditorialLayout';
import forkliftPhoto from '../assets/images/filuz-instalaciones/filuz-montacargas.webp';

const contactFields = [
  { key: 'name', label: 'Nombre y apellido', type: 'text', autoComplete: 'name', placeholder: 'Tu nombre' },
  { key: 'company', label: 'Empresa', type: 'text', autoComplete: 'organization', placeholder: 'Razón social' },
  { key: 'phone', label: 'Teléfono / WhatsApp', type: 'tel', autoComplete: 'tel', placeholder: 'Tu teléfono' },
  { key: 'email', label: 'Correo electrónico', type: 'email', autoComplete: 'email', placeholder: 'correo@empresa.com' },
] as const;


export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    cargoType: 'Carga General Paletizada',
    palletCount: 40,
    durationMonths: 3,
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSelectEstimate = (details: { palletCount: number; durationMonths: number; cargoType: string }) => {
    setFormData((prev) => ({
      ...prev,
      palletCount: details.palletCount,
      durationMonths: details.durationMonths,
      cargoType: details.cargoType,
      message: `Solicitud de cotización para ${details.palletCount} pallets (${details.cargoType}) durante aproximadamente ${details.durationMonths} meses.`,
    }));
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Por favor indique su nombre.';
    if (!formData.company.trim()) errs.company = 'Por favor indique el nombre de su empresa.';
    if (!formData.phone.trim()) errs.phone = 'Por favor indique un número de teléfono o WhatsApp.';
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errs.email = 'Indique un correo electrónico válido.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    // Simulate reliable dispatch
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#F59E0B', '#38BDF8', '#FFFFFF'],
      });
    }, 700);
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hola FILUZ, mi nombre es ${formData.name || 'un cliente interesado'} de la empresa ${
        formData.company || 'mi empresa'
      }. Deseo información sobre Almacén General de Depósito para ${formData.palletCount} pallets (${formData.cargoType}).`
    );
    window.open(`https://wa.me/584124741020?text=${text}`, '_blank');
  };

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="filuz-editorial-section scroll-mt-20 bg-ui-background-alt text-brand-primary scheme-light">
      <div className="filuz-editorial-shell">
        <EditorialHeading id="contacto-title" label="Contacto comercial">
          Hablemos de tu próxima operación.
        </EditorialHeading>

        <div className="grid gap-4 min-[800px]:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div className="rounded-[10px] bg-brand-primary p-5 text-[#fff] sm:p-6">
            <h3 className="text-[22px] leading-tight font-extrabold tracking-tight">Estamos para ayudarte.</h3>
            <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-slate-300">
              Nuestro equipo ofrece atención comercial online para orientarte en almacenamiento, operaciones portuarias, manejo de carga, transporte y asesoría logística.
            </p>
            <address className="mt-3 divide-y divide-[#3d5b6c] text-sm not-italic">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 py-1.5">
                <a href="tel:+584124741020" className="inline-flex min-h-10 items-center gap-2 hover:underline">
                  <Phone aria-hidden="true" className="size-4 text-amber-300" /> +58 412-4741020
                </a>
                <a href="https://wa.me/584124741020" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 font-semibold text-amber-300 hover:underline">
                  WhatsApp <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </div>
              <div className="flex items-start gap-3 py-2">
                <Mail aria-hidden="true" className="mt-2.5 size-4 shrink-0 text-amber-300" />
                <div className="flex min-w-0 flex-col items-start">
                  <a href="mailto:info@filuzca.com" className="py-1.5 hover:underline">info@filuzca.com</a>
                  <a href="mailto:filuzagd@hotmail.com" className="py-1.5 hover:underline">filuzagd@hotmail.com</a>
                </div>
              </div>
              <div className="flex items-start gap-3 py-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-300" />
                <span>Av. 51, Zona Industrial Anauco, Puerto Cabello, estado Carabobo, Venezuela. Código postal 2050.</span>
              </div>
              <a href="https://www.instagram.com/filuz.c.a/" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 hover:underline">
                <Instagram aria-hidden="true" className="size-4 shrink-0 text-amber-300" /> @filuz.c.a
              </a>
            </address>
            <p className="mt-2 text-xs text-slate-300">FILUZ, C.A. · RIF J-075788168</p>
          </div>

          <div className="min-w-0 rounded-[10px] bg-ui-surface p-5 sm:p-6">
            <h3 id="cotizacion-title" className="text-[22px] leading-tight font-extrabold tracking-tight">Solicita una cotización</h3>
            {submitted ? (
              <div className="mt-4 py-6 px-4 text-center bg-ui-surface-muted/60 border border-emerald-500/30 rounded-xl animate-in fade-in">
                <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-ui-heading mb-2">
                  ¡Solicitud Enviada con Éxito!
                </h4>
                <p className="text-sm text-ui-body max-w-md mx-auto mb-6 leading-relaxed">
                  Hemos recibido tu información. Un asesor comercial de FILUZ te contactará prontamente al teléfono indicado.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleWhatsAppDirect}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Abrir Chat en WhatsApp</span>
                  </button>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        company: '',
                        phone: '',
                        email: '',
                        cargoType: 'Carga General Paletizada',
                        palletCount: 40,
                        durationMonths: 3,
                        message: '',
                      });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-ui-body bg-ui-surface-muted hover:bg-ui-surface-strong rounded-lg transition-all"
                  >
                    <span>Enviar otra consulta</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} aria-labelledby="cotizacion-title" className="mt-4 space-y-3">
                <div className="grid gap-3 min-[390px]:grid-cols-2">
                  {contactFields.map(({ key, label, type, autoComplete, placeholder }) => (
                    <div key={key} className="min-w-0">
                      <label htmlFor={`contacto-${key}`} className="mb-1 block text-xs font-semibold text-ui-body">{label} *</label>
                      <input id={`contacto-${key}`} name={key} type={type} autoComplete={autoComplete}
                        placeholder={placeholder} value={formData[key]} onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                        aria-required="true" aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `error-${key}` : undefined}
                        className="min-h-11 w-full rounded-md border border-ui-border bg-[#f7fafa] px-3 text-base text-brand-primary placeholder:text-ui-secondary focus:border-brand-secondary aria-invalid:border-rose-600 sm:text-sm" />
                      {errors[key] && <p id={`error-${key}`} className="mt-1 text-xs text-rose-700">{errors[key]}</p>}
                    </div>
                  ))}
                </div>

                <div>
                  <label htmlFor="contacto-operacion" className="mb-1 block text-xs font-semibold text-ui-body">Detalles de la operación</label>
                  <textarea id="contacto-operacion" name="message" rows={3} value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tipo de mercancía, cantidad y servicios requeridos."
                    className="w-full rounded-md border border-ui-border bg-[#f7fafa] px-3 py-2 text-base text-brand-primary placeholder:text-ui-secondary focus:border-brand-secondary sm:text-sm" />
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <button type="submit" disabled={loading} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-accent px-5 text-sm font-bold text-brand-primary transition-colors hover:bg-amber-300 disabled:opacity-60">
                    {loading ? 'Enviando solicitud...' : 'Solicitar cotización'}
                    {!loading && <ArrowUpRight aria-hidden="true" className="size-4" />}
                  </button>
                  <button type="button" onClick={handleWhatsAppDirect} className="inline-flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-ui-accent hover:underline">
                    <MessageCircle aria-hidden="true" className="size-4" /> Conversar por WhatsApp
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl">
            <div className="relative h-48 shrink-0 overflow-hidden md:h-auto md:min-h-0 md:flex-1">
              <img
                src={forkliftPhoto}
                alt="Montacargas y mercancías en una nave de FILUZ"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="bg-brand-primary p-5 text-[#fff] sm:p-6">
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-accent">Planifica tu operación</p>
              <h3 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                El espacio que tu mercancía necesita.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Estima tus requerimientos de almacenamiento y planifica tu próxima operación logística.
              </p>
              <div className="mt-4 grid grid-cols-2 divide-x divide-[#3d5b6c] border-t border-[#3d5b6c] pt-4">
                <div className="pr-3">
                  <strong className="block font-display text-xl font-extrabold sm:text-2xl">7.000 m²</strong>
                  <span className="text-xs text-slate-300">Galpones cerrados</span>
                </div>
                <div className="pl-3">
                  <strong className="block font-display text-xl font-extrabold sm:text-2xl">32.000 m²</strong>
                  <span className="text-xs text-slate-300">Patios abiertos</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-brand-secondary px-5 py-4 text-[#fff] sm:px-6">
              <ShieldCheck aria-hidden="true" className="h-6 w-6 shrink-0" />
              <div>
                <h3 className="text-sm font-bold">Resguardo y monitoreo 24 horas.</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#fff]">Infraestructura al servicio de tu operación.</p>
              </div>
            </div>
          </div>
          <div className="min-w-0">
            <StorageCalculator onSelectEstimate={handleSelectEstimate} />
          </div>
        </div>
      </div>
    </section>
  );
}
