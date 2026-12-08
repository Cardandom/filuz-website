import { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    palletCount: 30,
    cargoType: 'Carga General Paletizada',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Requerido';
    if (!formData.company.trim()) errs.company = 'Requerido';
    if (!formData.phone.trim()) errs.phone = 'Requerido';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Correo inválido';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      confetti({
        particleCount: 70,
        spread: 55,
        origin: { y: 0.6 },
        colors: ['#F59E0B', '#38BDF8', '#FFFFFF'],
      });
    }, 600);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hola FILUZ, mi nombre es ${formData.name || 'un cliente'} de ${formData.company || 'mi empresa'}. Deseo cotizar servicios logísticos. Detalles: ${formData.message || `carga ${formData.cargoType}, ${formData.palletCount} pallets`}.`
    );
    window.open(`https://wa.me/584124741020?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg bg-ui-surface border border-ui-border/80 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-brand-primary/20 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-ui-secondary hover:text-ui-heading hover:bg-ui-surface-muted transition-colors"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <div className="text-xs font-mono uppercase tracking-widest text-ui-accent mb-1">
            FILUZ C.A. · Puerto Cabello
          </div>
          <h3 className="text-2xl font-bold text-ui-heading">
            Solicita tu cotización
          </h3>
          <p className="text-xs text-ui-secondary mt-1">
            Cuéntanos qué servicios logísticos necesita tu empresa para evaluar las opciones disponibles.
          </p>
        </div>

        {submitted ? (
          <div className="py-8 text-center animate-in fade-in">
            <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-ui-heading mb-2">¡Solicitud Registrada!</h4>
            <p className="text-xs text-ui-body max-w-sm mx-auto mb-6">
              Nos comunicaremos al número proporcionado a la brevedad posible.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handleWhatsApp}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirmar por WhatsApp</span>
              </button>
              <button
                onClick={onClose}
                className="px-5 py-2.5 text-xs font-semibold text-ui-body bg-ui-surface-muted hover:bg-ui-surface-strong rounded-lg"
              >
                Cerrar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-ui-body mb-1">Nombre *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Tu nombre"
                  className={`w-full rounded-lg bg-ui-surface-muted border px-3 py-2 text-xs text-ui-heading placeholder-ui-secondary focus:outline-none ${
                    errors.name ? 'border-rose-500' : 'border-ui-border focus:border-brand-secondary'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ui-body mb-1">Empresa *</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Nombre comercial"
                  className={`w-full rounded-lg bg-ui-surface-muted border px-3 py-2 text-xs text-ui-heading placeholder-ui-secondary focus:outline-none ${
                    errors.company ? 'border-rose-500' : 'border-ui-border focus:border-brand-secondary'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-ui-body mb-1">Teléfono / WhatsApp *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Tu número de teléfono"
                  className={`w-full rounded-lg bg-ui-surface-muted border px-3 py-2 text-xs text-ui-heading placeholder-ui-secondary focus:outline-none ${
                    errors.phone ? 'border-rose-500' : 'border-ui-border focus:border-brand-secondary'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ui-body mb-1">Correo Electrónico *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="correo@empresa.com"
                  className={`w-full rounded-lg bg-ui-surface-muted border px-3 py-2 text-xs text-ui-heading placeholder-ui-secondary focus:outline-none ${
                    errors.email ? 'border-rose-500' : 'border-ui-border focus:border-brand-secondary'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-ui-body mb-1">Paletas Estimadas</label>
                <input
                  type="number"
                  min={1}
                  max={2000}
                  value={formData.palletCount}
                  onChange={(e) => setFormData({ ...formData, palletCount: Number(e.target.value) })}
                  className="w-full rounded-lg bg-ui-surface-muted border border-ui-border px-3 py-2 text-xs text-ui-heading focus:outline-none focus:border-brand-secondary font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ui-body mb-1">Tipo de Carga</label>
                <select
                  value={formData.cargoType}
                  onChange={(e) => setFormData({ ...formData, cargoType: e.target.value })}
                  className="w-full rounded-lg bg-ui-surface-muted border border-ui-border px-3 py-2 text-xs text-ui-heading focus:outline-none focus:border-brand-secondary"
                >
                  <option value="Carga General Paletizada">Carga General Paletizada</option>
                  <option value="Mercancía Seca Industrial">Mercancía Seca Industrial</option>
                  <option value="Materia Prima">Materia Prima</option>
                  <option value="Maquinaria y Repuestos">Maquinaria y Repuestos</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-ui-body mb-1">Detalles Adicionales</label>
              <textarea
                rows={2}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Servicios requeridos, tipo de operación y detalles de la carga..."
                className="w-full rounded-lg bg-ui-surface-muted border border-ui-border px-3 py-2 text-xs text-ui-heading placeholder-ui-secondary focus:outline-none focus:border-brand-secondary"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-all shadow-md shadow-brand-primary/15"
              >
                {loading ? (
                  <span>Enviando...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Solicitar cotización</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
