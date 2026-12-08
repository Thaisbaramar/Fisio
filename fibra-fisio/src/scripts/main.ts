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

initSmooth(reduce);
initHeader();
initFabAvoid();
initDrawer(reduce);
initReels(reduce);
initYouTube();
initEspPreview(reduce);
initOndeDoi(reduce);
// ordem importa: gatilhos com "pin" primeiro, de cima para baixo
initHero(reduce);
initDrawings(reduce);
initTone(reduce);
initQuietFibers(reduce);
initThread(reduce);
ScrollTrigger.sort();

// recalcula posições depois que fontes e imagens terminam de carregar
window.addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());
