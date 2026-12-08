import type { ReactNode } from 'react';
import './EditorialLayout.css';

const topics = ['Almacenamiento', 'In-Bond', 'Operaciones portuarias', 'Transporte', 'Manejo de carga', 'Asesoría logística'];

export function ServiceRibbon() {
  const items = topics.map((topic) => <li key={topic}>{topic}</li>);
  return (
    <div className="filuz-ribbon">
      <div className="filuz-ribbon__track">
        <ul aria-label="Servicios de FILUZ">{items}</ul>
        <ul aria-hidden="true">{items}</ul>
      </div>
    </div>
  );
}

export function EditorialLabel({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[11px] leading-4 font-extrabold tracking-[0.12em] uppercase">
      <span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-brand-accent" />
      {children}
    </p>
  );
}

export function EditorialHeading({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="mx-auto mb-5 flex max-w-[54rem] flex-col items-center gap-2 text-center text-brand-secondary md:mb-6">
      <EditorialLabel>{label}</EditorialLabel>
      <h2 id={id} className="filuz-editorial-title text-brand-primary">{children}</h2>
    </div>
  );
}
