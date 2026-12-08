import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSmooth } from './smooth';
import { initTone } from './tone';
import { initHero, initQuietFibers } from './hero';
import { initThread } from './thread';
import { initDrawings } from './drawings';
import { initHeader, initReels, initYouTube, initFabAvoid } from './ui';
import { initDrawer } from './drawer';
import { initEspPreview } from './preview';
import { initOndeDoi } from './bodymap';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* A preparação é dividida em três partes, com uma pausa entre elas: no celular, uma tarefa única
   de ~300 ms travava o toque logo depois de abrir a página. O que aparece primeiro vem primeiro. */
const pausa = () => new Promise<void>((r) => setTimeout(r, 0));

async function iniciar() {
  // 1. o que está na tela ao abrir: cabeçalho, menu e o hero (o hero tem "pin": vem antes dos outros)
  initSmooth(reduce);
  initHeader();
  initFabAvoid();
  initDrawer(reduce);
  initHero(reduce);
  await pausa();
  // 2. o resto da página (ordem importa: o trilho horizontal com "pin" é criado aqui, depois do hero)
  initReels(reduce);
  initYouTube();
  initEspPreview(reduce);
  initOndeDoi(reduce);
  initDrawings(reduce);
  await pausa();
  // 3. tons, fibras paradas e o fio (o fio mede a página já com os "pins" no lugar)
  initTone(reduce);
  initQuietFibers(reduce);
  initThread(reduce);
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}

// recalcula posições depois que fontes e imagens terminam de carregar
window.addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());
iniciar();
