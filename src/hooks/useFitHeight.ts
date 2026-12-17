import { useLayoutEffect, useRef } from 'react';

/** Escala un bloque, sin deformarlo, para que quepa en la altura visible. */
export function useFitHeight<T extends HTMLElement>(min = 0.8) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.zoom = '1';
      const nav = document.querySelector<HTMLElement>('[data-bottom-nav]');
      const bar = nav && getComputedStyle(nav).position === 'fixed' ? nav.offsetHeight : 0;
      const free = window.innerHeight - bar - (el.getBoundingClientRect().top + window.scrollY) - 12;
      el.style.zoom = String(Math.max(min, Math.min(1, free / el.offsetHeight)));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    if (el.parentElement) observer.observe(el.parentElement);
    window.addEventListener('resize', fit);
    void document.fonts.ready.then(fit);
    return () => { observer.disconnect(); window.removeEventListener('resize', fit); };
  }, [min]);
  return ref;
}
