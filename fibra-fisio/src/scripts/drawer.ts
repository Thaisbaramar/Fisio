/*
 * Painel lateral do celular.
 * - Puxe a aba da borda direita para a esquerda (o painel acompanha o dedo).
 * - Ou toque na aba / no botão "Menu".
 * - Fecha arrastando o painel para a direita, tocando fora, no "Fechar" ou com Esc.
 * Acessível: o resto da página fica inerte enquanto o painel está aberto e o foco volta para quem abriu.
 */
import { gsap } from 'gsap';

export function initDrawer(reduce: boolean) {
  const drawerEl = document.querySelector<HTMLElement>('[data-drawer]');
  const panelEl = drawerEl?.querySelector<HTMLElement>('[data-drawer-panel]');
  const backdropEl = drawerEl?.querySelector<HTMLElement>('.drawer__backdrop');
  const tabEl = document.querySelector<HTMLButtonElement>('[data-pull-tab]');
  const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  if (!drawerEl || !panelEl || !backdropEl || !tabEl) return;
  const drawer: HTMLElement = drawerEl;
  const panel: HTMLElement = panelEl;
  const backdrop: HTMLElement = backdropEl;
  const tab: HTMLButtonElement = tabEl;

  const items = panel.querySelectorAll<HTMLElement>('.drawer__list li, .drawer__foot .btn');
  const triggers = [tab, menuBtn].filter(Boolean) as HTMLElement[];
  const dur = (d: number) => (reduce ? 0 : d);
  let isOpen = false;
  let opener: HTMLElement | null = null;

  const width = () => panel.offsetWidth || window.innerWidth * 0.86;
  const others = () =>
    [...document.body.children].filter((el) => el !== drawer && el.tagName !== 'SCRIPT') as HTMLElement[];

  const setProgress = (p: number) => {
    gsap.set(panel, { x: (1 - p) * width() * 1.05 });
    gsap.set(backdrop, { opacity: p });
    gsap.set(tab, { x: -p * width() });
  };

  function reveal() {
    drawer.classList.add('is-visible');
  }

  function open(by?: HTMLElement | null, fromDrag = false, viaKeyboard = false) {
    reveal();
    isOpen = true;
    opener = by ?? (document.activeElement as HTMLElement);
    others().forEach((el) => (el.inert = true));
    document.documentElement.style.overflow = 'hidden';
    triggers.forEach((t) => t.setAttribute('aria-expanded', 'true'));
    window.dispatchEvent(new CustomEvent('drawer:toggle', { detail: true }));
    gsap.to(panel, { x: 0, duration: dur(0.5), ease: 'power3.out' });
    gsap.to(backdrop, { opacity: 1, duration: dur(0.35) });
    gsap.to(tab, { x: -width(), opacity: 0, duration: dur(0.35) });
    if (!fromDrag && !reduce) gsap.fromTo(items, { x: 36, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: 'power2.out', delay: 0.08 });
    // teclado: foco no primeiro link; toque/arrasto: foco no painel (sem contorno)
    window.setTimeout(() => {
      const target = viaKeyboard ? panel.querySelector<HTMLElement>('.drawer__btn') : panel;
      target?.focus({ preventScroll: true });
    }, reduce ? 0 : 320);
  }

  function close(returnFocus = true) {
    isOpen = false;
    others().forEach((el) => (el.inert = false));
    document.documentElement.style.overflow = '';
    triggers.forEach((t) => t.setAttribute('aria-expanded', 'false'));
    window.dispatchEvent(new CustomEvent('drawer:toggle', { detail: false }));
    gsap.to(panel, { x: width() * 1.05, duration: dur(0.38), ease: 'power3.in', onComplete: () => drawer.classList.remove('is-visible') });
    gsap.to(backdrop, { opacity: 0, duration: dur(0.3) });
    gsap.to(tab, { x: 0, opacity: 1, duration: dur(0.35), delay: dur(0.15) });
    if (returnFocus) opener?.focus({ preventScroll: true });
  }

  // toque / clique
  menuBtn?.addEventListener('click', (e) => open(menuBtn, false, e.detail === 0));
  // teclado na aba (Enter/Espaço geram "click" sem ponteiro)
  tab.addEventListener('click', (e) => {
    if (e.detail === 0 && !isOpen) open(tab, false, true);
  });
  drawer.querySelectorAll('[data-drawer-close]').forEach((el) => el.addEventListener('click', () => close()));
  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => close(false)));

  // arrastar a aba: direita → esquerda abre
  let dragging = false;
  let startX = 0;
  let lastX = 0;
  let lastT = 0;
  let vx = 0;
  let moved = false;

  tab.addEventListener('pointerdown', (e) => {
    dragging = true;
    moved = false;
    startX = lastX = e.clientX;
    lastT = performance.now();
    tab.setPointerCapture(e.pointerId);
    reveal();
    setProgress(0);
  });
  tab.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = startX - e.clientX;
    if (Math.abs(dx) > 6) moved = true;
    const now = performance.now();
    vx = (lastX - e.clientX) / Math.max(1, now - lastT);
    lastX = e.clientX;
    lastT = now;
    setProgress(Math.min(1, Math.max(0, dx / width())));
  });
  const endTabDrag = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    const p = Math.min(1, Math.max(0, (startX - e.clientX) / width()));
    if (!moved) return open(menuBtn ?? tab); // foi um toque
    if (p > 0.3 || vx > 0.4) open(menuBtn ?? tab, true);
    else {
      isOpen = true; // reaproveita o fechamento animado
      close(false);
    }
  };
  tab.addEventListener('pointerup', endTabDrag);
  tab.addEventListener('pointercancel', endTabDrag);

  // arrastar o painel: esquerda → direita fecha
  let pDrag = false;
  let pStart = 0;
  let pStartY = 0;
  let pMoved = false;
  panel.addEventListener('pointerdown', (e) => {
    if (!isOpen || e.pointerType === 'mouse') return;
    pDrag = true;
    pMoved = false;
    pStart = lastX = e.clientX;
    pStartY = e.clientY;
    lastT = performance.now();
  });
  panel.addEventListener('pointermove', (e) => {
    if (!pDrag) return;
    const dx = e.clientX - pStart;
    const dy = e.clientY - pStartY;
    if (!pMoved && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      pMoved = true;
      panel.setPointerCapture(e.pointerId);
    }
    if (!pMoved) return;
    const now = performance.now();
    vx = (e.clientX - lastX) / Math.max(1, now - lastT);
    lastX = e.clientX;
    lastT = now;
    setProgress(1 - Math.min(1, Math.max(0, dx / width())));
  });
  const endPanelDrag = (e: PointerEvent) => {
    if (!pDrag) return;
    pDrag = false;
    if (!pMoved) return;
    const p = 1 - Math.min(1, Math.max(0, (e.clientX - pStart) / width()));
    if (p < 0.7 || vx > 0.4) close();
    else open(opener, true);
  };
  panel.addEventListener('pointerup', endPanelDrag);
  panel.addEventListener('pointercancel', endPanelDrag);

  // tela ficou larga (menu de desktop aparece): fecha
  window.matchMedia('(min-width: 1120px)').addEventListener('change', (e) => e.matches && isOpen && close(false));
}
