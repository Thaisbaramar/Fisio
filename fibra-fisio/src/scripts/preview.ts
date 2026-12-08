/*
 * Fotos das especialidades: toque/clique na bolinha abre ou fecha a foto ali mesmo,
 * abaixo do nome. Nada flutua por cima do texto.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initEspPreview(reduce: boolean) {
  const items = [...document.querySelectorAll<HTMLElement>('[data-pv]')];
  if (!items.length) return;

  let refreshT = 0;
  const refresh = () => {
    clearTimeout(refreshT);
    refreshT = window.setTimeout(() => ScrollTrigger.refresh(), 380);
  };

  for (const li of items) {
    const btn = li.querySelector<HTMLButtonElement>('[data-pv-btn]');
    const fig = li.querySelector<HTMLElement>('[data-pv-fig]');
    if (!btn || !fig) continue;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      fig.hidden = !open;
      if (open && !reduce) gsap.fromTo(fig, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
      refresh();
    });
  }
}
