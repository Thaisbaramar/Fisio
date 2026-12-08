/*
 * Rolagem suave (Lenis) só em computador com mouse/trackpad.
 * No celular fica a rolagem nativa; com "reduzir movimento", desligada.
 */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initSmooth(reduce: boolean): Lenis | null {
  if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return null;
  const lenis = new Lenis({
    lerp: 0.1,
    autoRaf: false,
    anchors: { offset: -150 },
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // painel do menu aberto: trava a rolagem
  window.addEventListener('drawer:toggle', (e) => ((e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start()));
  return lenis;
}
