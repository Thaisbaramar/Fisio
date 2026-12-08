/*
 * O fio: continua o feixe do hero pela margem e reaparece na chamada final,
 * encostando no botão de WhatsApp. Nunca passa por cima de texto.
 * A ponta do fio acompanha a rolagem, sempre perto de 78% da altura da tela.
 */
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type P = { x: number; y: number };

function toPath(pts: P[]) {
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(pts[0].x)} ${f(pts[0].y)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    d += `C${f(p1.x + (p2.x - p0.x) / 6)} ${f(p1.y + (p2.y - p0.y) / 6)} ${f(p2.x - (p3.x - p1.x) / 6)} ${f(p2.y - (p3.y - p1.y) / 6)} ${f(p2.x)} ${f(p2.y)}`;
  }
  return d;
}

export function initThread(reduce: boolean) {
  const layerEl = document.querySelector<HTMLElement>('[data-thread]');
  if (!layerEl) return;
  // no celular o fio fica escondido (CSS): nem calcula, economiza processamento no carregamento
  if (window.matchMedia('(max-width: 719px)').matches) return;
  const layer: HTMLElement = layerEl;
  const svg = layer.querySelector('svg')!;
  const paths = [...svg.querySelectorAll<SVGPathElement>('[data-thread-path]')];
  const tip = svg.querySelector<SVGGElement>('[data-thread-tip]');
  const host = layer.parentElement!;
  const startEl = document.querySelector<HTMLElement>(layer.dataset.threadStart!)!;
  const endEl = document.querySelector<HTMLElement>(layer.dataset.threadEnd!)!;
  if (!startEl || !endEl) return;

  let total = 0;
  let samples: { y: number; l: number }[] = [];
  let hidden: [number, number] = [Infinity, Infinity]; // faixa (y) em que o fio está apagado

  const docTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;

  function build() {
    const hostTop = docTop(host);
    const hostLeft = host.getBoundingClientRect().left;
    const top = docTop(startEl) - hostTop;
    const er = endEl.getBoundingClientRect();
    const bottom = er.top + window.scrollY - hostTop + er.height / 2;
    const W = host.clientWidth;
    const H = Math.max(10, bottom - top);
    // posição por transform (não conta como "pulo" de layout) e só aparece depois de posicionado
    layer.style.transform = `translateY(${top.toFixed(1)}px)`;
    layer.style.height = `${H}px`;
    svg.setAttribute('viewBox', `0 0 ${W.toFixed(0)} ${H.toFixed(0)}`);

    // O fio só aparece em duas passagens, sempre na margem (fora da coluna de texto):
    //  A) continua o feixe do topo pela margem direita e se dissolve no fim da primeira seção;
    //  B) reaparece na margem esquerda no começo da chamada final e encosta no botão.
    // Entre as duas ele segue invisível (máscara), então a troca de lado nunca cruza texto.
    const wrap = host.querySelector('.wrap') ?? document.querySelector('.wrap');
    const wr = wrap?.getBoundingClientRect();
    const g = wr ? Math.max(16, wr.left - hostLeft) : W * 0.05;
    const gxR = W - g / 2;
    const x0raw = Number((W < 900 ? layer.dataset.threadXm : layer.dataset.threadX) ?? 0.86) * W;
    const fadeIn = x0raw < W - g; // começo dentro da coluna (páginas internas): nasce já na margem, aparecendo aos poucos
    const x0 = fadeIn ? gxR : x0raw;
    const vh = window.innerHeight;
    const startSec = startEl.closest('section') ?? startEl;
    const cta = endEl.closest('section');
    const ctaTop = cta ? docTop(cta) - hostTop - top : H - 200;
    const btnX = er.left - hostLeft;
    const lx = Math.max(8, Math.min(g / 2, btnX - 24));
    const bOn = Math.max(0, ctaTop - 110);
    const bFull = ctaTop + 30;
    let aEnd = Math.min(startSec.getBoundingClientRect().height, vh * 1.2);
    aEnd = Math.max(160, Math.min(aEnd, bOn - 480));
    // pontos repetidos na mesma margem deixam o fio reto enquanto está visível;
    // a curva de troca de lado acontece inteira na faixa apagada
    const pts: P[] = [
      { x: x0, y: 0 },
      { x: gxR, y: Math.min(aEnd * 0.3, 220) },
      { x: gxR, y: aEnd + 40 },
      { x: gxR, y: aEnd + 200 },
      { x: lx, y: bOn - 200 },
      { x: lx, y: bOn - 60 },
      { x: lx, y: bFull },
      { x: lx, y: H - 50 },
      { x: btnX - 8, y: H },
    ];
    const px = (n: number) => `${Math.max(0, n).toFixed(0)}px`;
    const mask = `linear-gradient(to bottom, ${fadeIn ? `transparent 0px, #000 ${px(140)}, ` : ''}#000 ${px(aEnd - 280)}, transparent ${px(aEnd)}, transparent ${px(bOn)}, #000 ${px(bFull)})`;
    layer.style.setProperty('-webkit-mask-image', mask);
    layer.style.maskImage = mask;
    hidden = [aEnd - 120, bFull - 20];

    const d = toPath(pts);
    paths.forEach((p) => p.setAttribute('d', d));
    total = paths[0].getTotalLength();
    samples = [];
    let maxY = -Infinity;
    const N = 500;
    for (let i = 0; i <= N; i++) {
      const l = (total * i) / N;
      maxY = Math.max(maxY, paths[0].getPointAtLength(l).y);
      samples.push({ y: maxY, l });
    }
    paths.forEach((p) => (p.style.strokeDasharray = `${total} ${total}`));
    update();
  }

  function lengthAtY(y: number) {
    if (y <= samples[0].y) return 0;
    if (y >= samples[samples.length - 1].y) return total;
    let lo = 0;
    let hi = samples.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].y < y) lo = mid;
      else hi = mid;
    }
    const a = samples[lo];
    const b = samples[hi];
    return a.l + (b.l - a.l) * ((y - a.y) / Math.max(1e-6, b.y - a.y));
  }

  function update() {
    if (!samples.length) return;
    const y = window.innerHeight * 0.78 - layer.getBoundingClientRect().top;
    const l = reduce ? total : lengthAtY(y);
    for (const p of paths) p.style.strokeDashoffset = String(total - l);
    if (tip) {
      const pt = paths[0].getPointAtLength(Math.max(0.01, Math.min(total, l)));
      tip.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      tip.style.opacity = l > 2 && l < total - 2 && !(pt.y > hidden[0] && pt.y < hidden[1]) ? '1' : '0';
    }
  }

  build();
  layer.classList.add('is-ready');
  ScrollTrigger.addEventListener('refresh', build);
  ScrollTrigger.create({ trigger: host, start: 'top top', end: 'bottom bottom', onUpdate: update });
  window.addEventListener('scroll', update, { passive: true });
}
