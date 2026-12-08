import { useEffect, useState } from 'react';
import isotipoNegativo from '../assets/filuz-brand/isotipo-negativo.png';

interface PreloaderProps {
  onComplete: () => void;
  imageUrls: string[];
}

export default function Preloader({ onComplete, imageUrls }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('Bienvenido a FILUZ...');
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const totalAssets = imageUrls.length + 1; // images + font ready check

    const checkAllLoaded = () => {
      loadedCount++;
      const currentPercent = Math.min(Math.round((loadedCount / totalAssets) * 100), 100);
      setProgress(currentPercent);

      if (currentPercent < 35) {
        setStatusMessage('Preparando contenido...');
      } else if (currentPercent < 70) {
        setStatusMessage('Cargando recursos...');
      } else if (currentPercent < 100) {
        setStatusMessage('Preparando el sitio...');
      } else {
        setStatusMessage('Todo listo.');
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            onComplete();
          }, 800);
        }, 400);
      }
    };

    // Preload images
    imageUrls.forEach((url) => {
      const img = new Image();
      img.src = url;
      img.onload = checkAllLoaded;
      img.onerror = checkAllLoaded;
    });

    // Font ready check
    if (document.fonts) {
      document.fonts.ready.then(checkAllLoaded).catch(checkAllLoaded);
    } else {
      setTimeout(checkAllLoaded, 300);
    }

    // Safety timeout in case of slow connection
    const fallbackTimeout = setTimeout(() => {
      setProgress(100);
      setExiting(true);
      setTimeout(onComplete, 800);
    }, 4500);

    return () => clearTimeout(fallbackTimeout);
  }, [imageUrls, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-brand-primary p-8 md:p-14 text-slate-100 transition-all duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        exiting ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Top telemetry */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <div className="flex items-center gap-3">
          <span className="font-semibold tracking-widest text-amber-400">FILUZ C.A.</span>
          <span>·</span>
          <span>ALMACÉN GENERAL DE DEPÓSITO</span>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <span>PTO. CABELLO, CARABOBO</span>
          <span>·</span>
          <span>10.473° N, 68.013° W</span>
        </div>
      </div>

      {/* Middle Brand Focus */}
      <div className="max-w-xl mx-auto my-auto w-full text-center">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4" aria-label="FILUZ, C.A.">
          <img src={isotipoNegativo} alt="" className="h-16 sm:h-20 w-auto object-contain mx-auto" />
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-light tracking-wide mb-8">
          Tu aliado confiable en almacenamiento de mercancías.
        </p>

        {/* Progress bar */}
        <div className="w-full bg-slate-900 border border-slate-800 rounded-full h-1.5 overflow-hidden mb-4">
          <div
            className="h-full bg-gradient-to-r from-blue-600 via-sky-400 to-amber-400 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between items-center text-xs font-mono text-slate-400">
          <span className="truncate pr-4 text-left">{statusMessage}</span>
          <span className="tabular-nums font-semibold text-amber-400">{progress}%</span>
        </div>
      </div>

      {/* Bottom slogan */}
      <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-900 pt-4">
        <span>© FILUZ C.A. Todos los derechos reservados</span>
        <span className="font-medium tracking-wide text-slate-300 italic">«Importa, exporta y avanza»</span>
      </div>
    </div>
  );
}
