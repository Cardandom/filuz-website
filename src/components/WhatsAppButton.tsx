import { useEffect, useRef, useState } from 'react';

const message = 'Hola FILUZ, estoy interesado en conocer sus servicios logísticos. ¿Podrían brindarme información?';
const href = `https://wa.me/584124741020?text=${encodeURIComponent(message)}`;

export default function WhatsAppButton() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [bottom, setBottom] = useState<number | null>(16);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const button = buttonRef.current;
        if (!button) return;
        const size = button.getBoundingClientRect().width;
        const right = button.getBoundingClientRect().right;
        const obstacles = Array.from(document.querySelectorAll<HTMLElement>(
          'button, a, input, textarea, select, .filuz-hero__highlights, .filuz-hero__text, [class*="right-8"][class*="top-1/2"]'
        )).flatMap((element) => {
          if (element === button || button.contains(element)) return [];
          const rect = element.getBoundingClientRect();
          if (!rect.width || !rect.height || rect.right < right - size - 8 || rect.left > right + 8 || rect.bottom < 0 || rect.top > window.innerHeight) return [];
          let parent: HTMLElement | null = element;
          while (parent) {
            const style = window.getComputedStyle(parent);
            if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) < 0.05) return [];
            parent = parent.parentElement;
          }
          return [rect];
        });
        let available: number | null = null;
        for (let offset = 16; offset + size < window.innerHeight - 80; offset += 16) {
          const top = window.innerHeight - offset - size;
          const collision = obstacles.some((rect) => rect.width && rect.height &&
            right > rect.left - 8 && right - size < rect.right + 8 &&
            top + size > rect.top - 8 && top < rect.bottom + 8);
          if (!collision) { available = offset; break; }
        }
        setBottom(available);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <a
      ref={buttonRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a FILUZ por WhatsApp"
      className="fixed z-40 flex h-[50px] w-[50px] sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1da851] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E]"
      style={{ right: 'calc(16px + env(safe-area-inset-right, 0px))', bottom: `calc(${bottom ?? 16}px + env(safe-area-inset-bottom, 0px))`, visibility: bottom === null ? 'hidden' : 'visible' }}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 fill-current">
        <path d="M20.52 3.48A11.87 11.87 0 0 0 12.04 0C5.44 0 .07 5.36.07 11.96c0 2.1.55 4.15 1.59 5.96L0 24l6.23-1.63a11.95 11.95 0 0 0 5.81 1.48h.01C18.64 23.85 24 18.49 24 11.9c0-3.18-1.24-6.17-3.48-8.42ZM12.05 21.83h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.89 9.89 0 0 1-1.52-5.27c0-5.49 4.47-9.95 9.96-9.95 2.66 0 5.16 1.04 7.04 2.92a9.87 9.87 0 0 1 2.91 7.04c0 5.49-4.47 9.96-9.96 9.96Zm5.46-7.45c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      </svg>
    </a>
  );
}
