/*
 * Camada de desenhos translúcidos e movimentos horizontais:
 * - estudos de movimento: cada quadro acende em sequência com a rolagem;
 * - goniômetro: o joelho ganha amplitude (95° → 172°);
 * - lista em onda: linhas deslizam na horizontal;
 * - trilho de equipamentos: rolagem vertical vira movimento horizontal (desktop);
 * - nomes de atletas correndo sobre uma curva;
 * - objetos dos atletas (bola, luva, esquis...) se desenham traço a traço.
 */
import { gsap } from 'gsap';

export function initDrawings(reduce: boolean) {
  const gonios = document.querySelectorAll<SVGSVGElement>('[data-gonio]');
  gonios.forEach((g) => setGonio(g, reduce ? 172 : 95));

  if (reduce) {
    document.querySelectorAll<SVGGElement>('[data-motion] [data-frame]').forEach((f) => (f.style.opacity = '1'));
    return;
  }

  // estudos de movimento
  document.querySelectorAll<SVGSVGElement>('[data-motion]').forEach((svg) => {
    const frames = svg.querySelectorAll<SVGGElement>('[data-frame]');
    gsap.fromTo(
      frames,
      { opacity: 0.08 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.18,
        scrollTrigger: { trigger: svg, start: 'top 90%', end: 'bottom 35%', scrub: 0.5 },
      },
    );
    gsap.fromTo(svg, { xPercent: -3 }, { xPercent: 3, ease: 'none', scrollTrigger: { trigger: svg, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // objetos dos atletas: cada traço se desenha ao entrar na tela
  document.querySelectorAll<SVGSVGElement>('[data-obj]').forEach((svg) => {
    const strokes = svg.querySelectorAll<SVGElement>('path, circle');
    const txt = svg.querySelectorAll<SVGElement>('text');
    const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 92%', end: 'center 50%', scrub: 0.6 } });
    tl.fromTo(strokes, { strokeDashoffset: 1.05 }, { strokeDashoffset: 0, ease: 'none', stagger: 0.12, duration: 0.6 }, 0);
    if (txt.length) tl.fromTo(txt, { opacity: 0 }, { opacity: 1, ease: 'none', duration: 0.3 }, '>-0.2');
    gsap.fromTo(svg, { rotate: -6 }, { rotate: 6, ease: 'none', scrollTrigger: { trigger: svg, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // goniômetro
  gonios.forEach((g) => {
    const st = { a: 95 };
    gsap.to(st, {
      a: 172,
      ease: 'none',
      onUpdate: () => setGonio(g, st.a),
      scrollTrigger: { trigger: g, start: 'top 85%', end: 'bottom 40%', scrub: 0.6 },
    });
  });

  // lista em onda: linhas pares e ímpares deslizam em sentidos opostos
  // (no celular e tablet o deslize é curto: com 48 px o fim das linhas saía da tela)
  const passo = window.matchMedia('(max-width: 899px)').matches ? 10 : 48;
  document.querySelectorAll<HTMLElement>('[data-flow] > li').forEach((li, i) => {
    const dir = i % 2 ? -1 : 1;
    gsap.fromTo(li, { x: passo * dir }, { x: -passo * dir, ease: 'none', scrollTrigger: { trigger: li, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // trilho horizontal (só desktop; no celular é arrastar com o dedo)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const sec = document.querySelector<HTMLElement>('[data-hscroll]');
    const track = sec?.querySelector<HTMLElement>('[data-hscroll-track]');
    if (!sec || !track) return;
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
    const tl = gsap.timeline({
      scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    tl.to(track, { x: () => -dist(), ease: 'none' }, 0);
    const lanes = sec.querySelector<SVGElement>('[data-hscroll-lanes]');
    if (lanes) tl.to(lanes, { xPercent: -14, ease: 'none' }, 0);
    return () => tl.scrollTrigger?.kill();
  });

  // nomes sobre a curva
  document.querySelectorAll<SVGSVGElement>('[data-curve]').forEach((svg) => {
    const tp = svg.querySelector<SVGTextPathElement>('textPath')!;
    const text = svg.querySelector<SVGTextElement>('text')!;
    const st = { o: 0 };
    // anda só ~45% da largura da tela enquanto a seção cruza a tela (antes: um nome inteiro por vez)
    const travel = () => Math.min(text.getComputedTextLength() / 2, 620); // unidades da curva (viewBox 1440)
    gsap.fromTo(
      st,
      { o: 0 },
      {
        o: 1,
        ease: 'none',
        onUpdate: () => tp.setAttribute('startOffset', String(-st.o * travel())),
        scrollTrigger: { trigger: svg, start: 'top bottom', end: 'bottom top', scrub: 0.4 },
      },
    );
  });
}

function setGonio(g: SVGSVGElement, angle: number) {
  const leg = g.querySelector<SVGGElement>('[data-gonio-leg]');
  const sweep = g.querySelector<SVGPathElement>('[data-gonio-sweep]');
  const value = g.querySelector<SVGTextElement>('[data-gonio-value]');
  const cx = 200;
  const cy = 170;
  const phi = 180 - angle; // ângulo da perna na tela (0 = reta para a direita)
  if (leg) leg.style.transform = `rotate(${phi}deg)`;
  if (sweep) {
    const r = 62;
    const rad = (phi * Math.PI) / 180;
    const x1 = cx + r * Math.cos(rad);
    const y1 = cy + r * Math.sin(rad);
    sweep.setAttribute('d', `M${cx} ${cy}L${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 0 1 ${cx - r} ${cy}Z`);
  }
  if (value) value.textContent = `${Math.round(angle)}°`;
}
