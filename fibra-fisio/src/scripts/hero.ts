/*
 * Hero da home: o único momento "orquestrado" do site.
 * 1) fibras entram desenhando, emaranhadas; 2) título sobe letra por letra (só CSS, sem esperar o JS);
 * 3) com a rolagem: as fibras se alinham numa fibra torcida, a fibra vira uma linha só,
 *    a linha se levanta em corredores e, por fim, a ponta direita desce e vira o fio que
 *    conduz pelo resto da página (scripts/thread.ts). O título e os botões ficam firmes.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createFibers } from './fibers';

export function initHero(reduce: boolean) {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const svg = hero.querySelector<SVGSVGElement>('[data-fibers]')!;

  const field = createFibers(svg, { reduce });

  // vídeo de fundo opcional: só em tela grande, sem economia de dados e sem "reduzir movimento"
  const bg = hero.querySelector<HTMLVideoElement>('[data-hero-video]');
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (bg && !reduce && !saveData && window.matchMedia('(min-width: 900px)').matches) {
    bg.src = bg.dataset.heroVideo!;
    bg.play().catch(() => {});
  } else bg?.remove();

  // o botão flutuante do WhatsApp só aparece depois do hero (o hero já tem o seu)
  ScrollTrigger.create({
    trigger: hero,
    start: 'top top',
    end: 'bottom 40%',
    refreshPriority: -1,
    onEnter: () => document.body.setAttribute('data-hero-on', ''),
    onEnterBack: () => document.body.setAttribute('data-hero-on', ''),
    onLeave: () => document.body.removeAttribute('data-hero-on'),
    onLeaveBack: () => document.body.setAttribute('data-hero-on', ''),
  });
  document.body.setAttribute('data-hero-on', '');

  if (reduce) {
    field.state.align = 1;
    field.render(0);
    return;
  }

  // rolagem (criado antes de tudo para os outros gatilhos calcularem depois do pin)
  const mm = gsap.matchMedia();
  mm.add({ desktop: '(min-width: 900px)', mobile: '(max-width: 899px)' }, (ctx) => {
    const desktop = !!ctx.conditions?.desktop;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: desktop ? '+=190%' : '+=165%',
        scrub: 0.8,
        pin: true,
        anticipatePin: 1,
      },
    });
    // fibra (0 → 0.3), pausa, linha (0.42 → 0.58), corredores (0.56 → 0.84), fio (0.84 → 1)
    tl.fromTo(field.state, { align: 0 }, { align: 1, ease: 'none', duration: 0.3 }, 0)
      .fromTo(field.state, { line: 0 }, { line: 1, ease: 'none', duration: 0.16 }, 0.42)
      .fromTo(field.state, { run: 0 }, { run: 1, ease: 'none', duration: 0.28 }, 0.56)
      .fromTo(field.state, { converge: 0 }, { converge: 1, ease: 'none', duration: 0.16 }, 0.84);
    return () => tl.scrollTrigger?.kill();
  });

  // entrada: as fibras se desenham; o título e o texto entram por CSS (global.css, .hero__title .c / .hero__in)
  gsap.to(field.state, { intro: 1, duration: 2.4, ease: 'power2.out' });
}

/* Cabeçalhos das páginas internas: fibras já alinhadas, só respirando. */
export function initQuietFibers(reduce: boolean) {
  document.querySelectorAll<SVGSVGElement>('[data-fibers="quiet"]').forEach((svg) => {
    const field = createFibers(svg, { quiet: true, reduce });
    if (reduce) field.render(0);
  });
}
