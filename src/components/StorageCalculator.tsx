import { useState } from 'react';
import { Calculator, ArrowRight, Check } from 'lucide-react';

interface StorageCalculatorProps {
  onSelectEstimate: (details: { palletCount: number; durationMonths: number; cargoType: string }) => void;
}

export default function StorageCalculator({ onSelectEstimate }: StorageCalculatorProps) {
  const [palletCount, setPalletCount] = useState<number>(40);
  const [durationMonths, setDurationMonths] = useState<number>(3);
  const [cargoType, setCargoType] = useState<string>('Carga General Paletizada');
  const [copied, setCopied] = useState(false);

  // Standard industrial approximations (1 standard EUR/ISO pallet ≈ 1.2 x 1.0m ≈ 1.8m³ with safety clearance)
  const estimatedVolumeM3 = Math.round(palletCount * 1.8);
  const estimatedAreaM2 = Math.round(palletCount * 1.4);

  const cargoTypes = [
    'Carga General Paletizada',
    'Mercancía Seca e Industrial',
    'Materia Prima en Sacos/Bultos',
    'Maquinaria y Repuestos',
  ];

  const handleApply = () => {
    onSelectEstimate({
      palletCount,
      durationMonths,
      cargoType,
    });
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-ui-surface/60 border border-ui-border rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
      <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-ui-accent mb-2">
        <Calculator className="w-4 h-4" />
        <span>Estimador Rápido de Almacenaje</span>
      </div>
      <h3 className="text-xl font-bold text-ui-heading mb-2">
        Calcula el espacio estimado para tu carga
      </h3>
      <p className="text-xs text-ui-secondary mb-6">
        Ajusta los parámetros para obtener una estimación aproximada de volumen y transferirla a tu solicitud comercial.
      </p>

      <div className="space-y-6">
        {/* Pallets Slider */}
        <div>
          <div className="flex justify-between items-center text-xs font-medium text-ui-body mb-2">
            <span>Cantidad de Paletas / Tarimas:</span>
            <span className="font-mono text-ui-accent font-bold text-sm tabular-nums">
              {palletCount} pallets
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={500}
            step={5}
            value={palletCount}
            onChange={(e) => setPalletCount(Number(e.target.value))}
            className="w-full accent-brand-secondary bg-ui-surface-muted h-2 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-ui-secondary mt-1">
            <span>5 pallets</span>
            <span>250 pallets</span>
            <span>500+ pallets</span>
          </div>
        </div>

        {/* Duration Slider */}
        <div>
          <div className="flex justify-between items-center text-xs font-medium text-ui-body mb-2">
            <span>Tiempo de Permanencia Estimado:</span>
            <span className="font-mono text-ui-accent font-bold text-sm tabular-nums">
              {durationMonths} {durationMonths === 1 ? 'mes' : 'meses'}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={12}
            step={1}
            value={durationMonths}
            onChange={(e) => setDurationMonths(Number(e.target.value))}
            className="w-full accent-brand-secondary bg-ui-surface-muted h-2 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-ui-secondary mt-1">
            <span>1 mes</span>
            <span>6 meses</span>
            <span>12 meses</span>
          </div>
        </div>

        {/* Cargo Type Selector */}
        <div>
          <label className="block text-xs font-medium text-ui-body mb-2">
            Tipo de Mercancía:
          </label>
          <select
            value={cargoType}
            onChange={(e) => setCargoType(e.target.value)}
            className="w-full rounded-lg bg-ui-surface-muted border border-ui-border/80 px-3.5 py-2.5 text-xs text-ui-body focus:outline-none focus:border-brand-secondary"
          >
            {cargoTypes.map((t) => (
              <option key={t} value={t} className="bg-ui-surface text-ui-heading">
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Estimated metrics bar */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-ui-surface-muted/80 border border-ui-border">
          <div>
            <div className="text-[10px] font-mono uppercase text-ui-secondary">
              Volumen Estimado
            </div>
            <div className="text-lg font-bold font-mono text-ui-heading tabular-nums">
              ≈ {estimatedVolumeM3} <span className="text-xs text-ui-accent">m³</span>
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-ui-secondary">
              Huella en Piso
            </div>
            <div className="text-lg font-bold font-mono text-ui-heading tabular-nums">
              ≈ {estimatedAreaM2} <span className="text-xs text-ui-accent">m²</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleApply}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold rounded-xl text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors shadow-md shadow-brand-primary/15"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-slate-950" />
              <span>¡Parámetros cargados a la cotización!</span>
            </>
          ) : (
            <>
              <span>Cargar estos datos en la Cotización</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
        <p className="text-xs leading-relaxed text-ui-secondary">
          Los resultados son aproximados y están sujetos a las características de la mercancía y disponibilidad de espacio.
        </p>
      </div>
    </div>
  );
}
