/*
 * Campo de fibras.
 * Hero, com a rolagem: riscos emaranhados (tecido desorganizado) -> uma fibra torcida
 * (feixe fusiforme, pontas finas) -> uma linha só -> a linha se levanta em corredores
 * -> a ponta direita desce e vira o fio que conduz pelo resto da página.
 * Cada fibra "respira" devagar e reage ao cursor.
 */
import { gsap } from 'gsap';
import { runPoses, type Pose } from '../lib/poses';

type P = { x: number; y: number };
type Kind = 'bone' | 'green' | 'glow' | 'ribbon';
type Strand = {
  el: SVGPathElement;
  tangled: P[];
  aligned: P[];
  phase: number;
  amp: number;
  speed: number;
  delay: number;
};
type Runner = {
  g: SVGGElement;
  near: SVGPathElement;
  far: SVGPathElement;
  head: SVGCircleElement;
  joints: SVGCircleElement[];
};

export type FiberField = {
  state: { align: number; intro: number; line: number; run: number; converge: number };
  render: (time?: number) => void;
  start: () => void;
  stop: () => void;
  destroy: () => void;
};

const SVG_NS = 'http://www.w3.org/2000/svg';

/* gerador pseudoaleatório com semente: o desenho é sempre o mesmo */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Catmull-Rom -> curvas de Bézier: traço suave passando por todos os pontos */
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

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function createFibers(svg: SVGSVGElement, opts: { quiet?: boolean; reduce?: boolean } = {}): FiberField {
  const quiet = !!opts.quiet;
  const reduce = !!opts.reduce;
  const seed = Number(svg.dataset.seed ?? 7);
  const layers = {
    back: svg.querySelector<SVGGElement>('[data-layer="back"]')!,
    mid: svg.querySelector<SVGGElement>('[data-layer="mid"]')!,
    glow: svg.querySelector<SVGGElement>('[data-layer="glow"]')!,
  };
  const runLayer = svg.querySelector<SVGGElement>('[data-layer="run"]');

  const state = { align: quiet ? 1 : 0, intro: quiet || reduce ? 1 : 0, line: 0, run: 0, converge: 0 };
  const pointer = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4, on: false };
  let W = 0;
  let H = 0;
  let strands: Strand[] = [];
  // linha e corredores
  let groundY = 0;
  let gx1 = 0;
  let rs = 1;
  let rx0 = 0;
  let runN = 7;
  let runners: Runner[] = [];
  let diveX = 0.975;

  let introDone = state.intro >= 1;
  let running = false;

  function build() {
    const r = svg.getBoundingClientRect();
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    svg.setAttribute('viewBox', `0 0 ${W.toFixed(0)} ${H.toFixed(0)}`);
    Object.values(layers).forEach((g) => g.replaceChildren());

    const small = W < 760;
    const N = quiet ? (small ? 9 : 14) : small ? 20 : 34;
    const K = quiet ? (small ? 7 : 9) : small ? 9 : 13;
    const rand = rng(seed);

    // feixe alinhado: centro, espessura no "ventre" e nas "pontas" (tendões)
    const cy = quiet ? H * 0.52 : H * (small ? 0.33 : 0.31);
    // no celular a tela é alta: ventre mais baixo para não virar uma bola
    const maxS = quiet ? H * 0.5 : H * (small ? 0.32 : 0.36);
    const minS = quiet ? H * 0.012 : H * 0.006;
    const x0 = quiet ? W * 0.28 : -0.1 * W;
    const span = quiet ? W * 0.85 : 1.2 * W;

    // linha do chão e corredores (só no hero)
    // linha e corredores ficam acima do título (no celular, entre a perna e o título)
    groundY = H * (small ? 0.35 : 0.28);
    const gx0 = W * (small ? 0.07 : 0.5);
    gx1 = W * (small ? 0.8 : 0.83);
    diveX = 0.975;
    runN = small ? 5 : 7;
    rs = (gx1 - gx0) / ((runN - 1) * 46 + 52);
    rx0 = gx0 + 30 * rs;
    buildRunners();


    strands = [];
    for (let i = 0; i < N; i++) {
      const roll = rand();
      let kind: Kind = quiet
        ? roll < 0.12 ? 'ribbon' : roll < 0.44 ? 'green' : roll < 0.54 ? 'glow' : 'bone'
        : roll < 0.08 ? 'ribbon' : roll < 0.6 ? 'green' : roll < 0.74 ? 'glow' : 'bone';
      const el = document.createElementNS(SVG_NS, 'path');
      el.setAttribute('class', `fib fib--${kind}`);
      let w =
        kind === 'ribbon' ? 7 + rand() * 9 : kind === 'glow' ? 1.8 + rand() * 1.4 : kind === 'green' ? 1.1 + rand() * 1.9 : 0.8 + rand() * 1.1;
      el.setAttribute('stroke-width', (small ? w * 0.8 : w).toFixed(2));
      (kind === 'ribbon' ? layers.back : kind === 'glow' ? layers.glow : layers.mid).appendChild(el);

      const phase = rand() * Math.PI * 2;
      const ph2 = rand() * Math.PI * 2;
      // no celular a tela é estreita: menos ondas por fibra, senão vira rabisco
      const f1 = small ? 0.45 + rand() * 0.7 : 0.9 + rand() * 1.5;
      const f2 = small ? 1.2 + rand() * 1.2 : 2.2 + rand() * 2.2;
      const a1 = H * (small ? 0.1 + rand() * 0.16 : 0.12 + rand() * 0.22);
      const a2 = H * (small ? 0.02 + rand() * 0.05 : 0.03 + rand() * 0.09);
      const yc = H * (0.16 + rand() * 0.62);
      const lane = i / (N - 1) - 0.5;
      // posição em volta do feixe (como num cilindro): dá a torção suave entre as fibras
      const theta = (i / N) * Math.PI * 2 + rand() * 0.25;

      const tangled: P[] = [];
      const aligned: P[] = [];
      for (let k = 0; k < K; k++) {
        const u = k / (K - 1);
        const bx = x0 + u * span;
        const jitter = k > 0 && k < K - 1 ? (rand() - 0.5) * (K > 9 ? 0.13 : 0.2) * W : 0;
        tangled.push({
          x: bx + jitter,
          y: yc + a1 * Math.sin(2 * Math.PI * f1 * u + phase) + a2 * Math.sin(2 * Math.PI * f2 * u + ph2),
        });
        if (quiet) {
          const belly = Math.pow(Math.sin(Math.PI * clamp01((u - 0.04) / 0.92)), 1.6);
          const spread = minS + (maxS - minS) * belly;
          aligned.push({ x: bx, y: cy + lane * spread + H * 0.022 * Math.sin(2 * Math.PI * u * 0.85 + 0.6) });
        } else {
          // fuso inteiro dentro da tela (ventre no meio, pontas finas como tendão) + meia volta de torção
          const belly = Math.pow(Math.sin(Math.PI * clamp01((u - 0.16) / 0.68)), 1.25);
          const spread = minS + (maxS - minS) * belly;
          const off = 0.5 * spread * Math.sin(theta + Math.PI * u);
          aligned.push({ x: bx, y: cy + off + H * 0.018 * Math.sin(2 * Math.PI * u * 0.8 + 0.4) });
        }
      }
      strands.push({
        el,
        tangled,
        aligned,
        phase,
        amp: (quiet ? 2 : 5) + rand() * (quiet ? 5 : 13),
        speed: 0.3 + rand() * 0.45,
        delay: rand() * 0.45,
      });
    }
    render(gsap.ticker.time);
  }

  function buildRunners() {
    runners = [];
    if (!runLayer || quiet) return;
    runLayer.replaceChildren();
    const mk = <T extends SVGElement>(tag: string, cls: string, parent: Element) => {
      const el = document.createElementNS(SVG_NS, tag) as T;
      el.setAttribute('class', cls);
      parent.appendChild(el);
      return el;
    };
    for (let i = 0; i < runN; i++) {
      const g = mk<SVGGElement>('g', i === runN - 1 ? 'run-f run-f--lead' : 'run-f', runLayer);
      g.style.opacity = (0.32 + 0.68 * (i / (runN - 1))).toFixed(2);
      const far = mk<SVGPathElement>('path', 'run__far', g);
      const near = mk<SVGPathElement>('path', 'run__near', g);
      const head = mk<SVGCircleElement>('circle', 'run__head', g);
      const joints = Array.from({ length: 10 }, () => mk<SVGCircleElement>('circle', 'run__j', g));
      runners.push({ g, near, far, head, joints });
    }
  }

  // corredores: em p = 0 todos os pontos estão deitados na linha; em p = 1, de pé
  function renderRunners() {
    if (!runners.length) return;
    const rp = clamp01(state.run);
    const on = rp > 0.001;
    runLayer!.style.display = on ? '' : 'none';
    if (!on) return;
    const poses = runPoses(runN, rp * 0.55 + clamp01(state.converge) * 0.45);
    const shift = smooth(clamp01(state.converge)) * W * 0.03;
    const stag = 0.45;
    const f = (n: number) => n.toFixed(1);
    runners.forEach((r, i) => {
      const p = smooth(clamp01(rp * (1 + stag * (runN - 1)) - stag * i));
      r.g.style.display = p > 0.001 ? '' : 'none';
      if (p <= 0.001) return;
      const { pose, dx, dy } = poses[i];
      const X = (q: [number, number]) => rx0 + (dx + q[0]) * rs + shift;
      const Y = (q: [number, number]) => groundY + (dy + q[1] - 96) * rs * p;
      const poly = (keys: (keyof Pose)[]) => keys.map((k, n) => `${n ? 'L' : 'M'}${f(X(pose[k]))} ${f(Y(pose[k]))}`).join('');
      r.near.setAttribute('d', poly(['neck', 'sh', 'hip']) + poly(['sh', 'nEl', 'nWr']) + poly(['hip', 'nKn', 'nAn', 'nTo']));
      r.far.setAttribute('d', poly(['sh', 'fEl', 'fWr']) + poly(['hip', 'fKn', 'fAn', 'fTo']));
      r.head.setAttribute('cx', f(X(pose.head)));
      r.head.setAttribute('cy', f(Y(pose.head)));
      r.head.setAttribute('r', f(6.2 * rs * p));
      (['sh', 'hip', 'nEl', 'nWr', 'nKn', 'nAn', 'fEl', 'fWr', 'fKn', 'fAn'] as (keyof Pose)[]).forEach((k, n) => {
        const c = r.joints[n];
        c.setAttribute('cx', f(X(pose[k])));
        c.setAttribute('cy', f(Y(pose[k])));
        c.setAttribute('r', f(1.5 * rs * p));
      });
    });
  }

  const pts: P[] = [];
  function render(time = 0) {
    const e = smooth(clamp01(state.align));
    const ln = smooth(clamp01(state.line));
    const rn = smooth(clamp01(state.run));
    const cv = smooth(clamp01(state.converge));
    if (!quiet) {
      // a sombra larga some quando vira linha; a linha fica mais discreta quando os corredores sobem
      layers.back.style.opacity = (1 - ln).toFixed(3);
      const o = (1 - 0.4 * rn).toFixed(3);
      layers.mid.style.opacity = o;
      layers.glow.style.opacity = o;
    }
    const still = 0.78; // quanto o "respirar" diminui quando alinhado
    pointer.x += (pointer.tx - pointer.x) * 0.12;
    pointer.y += (pointer.ty - pointer.y) * 0.12;
    const R = 190;

    for (const s of strands) {
      pts.length = 0;
      for (let k = 0; k < s.tangled.length; k++) {
        const a = s.tangled[k];
        const b = s.aligned[k];
        let x = a.x + (b.x - a.x) * e;
        let y = a.y + (b.y - a.y) * e;
        // uma linha só: todas as fibras deitam na linha do chão, de ponta a ponta
        if (ln > 0) {
          const lx = W * (-0.1 + 1.2 * (k / (s.tangled.length - 1)));
          x += (lx - x) * ln;
          y += (groundY - y) * ln;
        }
        // depois dos corredores, a ponta direita da linha faz a curva e desce: vira o fio da página
        if (cv > 0 && x > gx1 && W >= 720) {
          const q = clamp01((x - gx1) / (1.1 * W - gx1));
          const tx = gx1 + (W * diveX - gx1) * Math.sin((q * Math.PI) / 2);
          const ty = groundY + (H * 1.06 - groundY) * (1 - Math.cos((q * Math.PI) / 2));
          x += (tx - x) * cv;
          y += (ty - y) * cv;
        }
        if (!reduce) y += Math.sin(time * s.speed + s.phase + k * 0.9) * s.amp * (1 - still * e) * (1 - ln);
        if (pointer.on) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / R) ** 2;
            const calm = 1 - 0.5 * e;
            y += (dy / d) * f * 42 * calm * (1 - 0.7 * ln);
            x += (dx / d) * f * 14 * calm * (1 - 0.7 * ln);
          }
        }
        pts.push({ x, y });
      }
      s.el.setAttribute('d', toPath(pts));

      if (!introDone) {
        const p = easeOut(clamp01((state.intro * 1.45 - s.delay) / 1));
        const L = s.el.getTotalLength();
        s.el.style.strokeDasharray = `${L} ${L}`;
        s.el.style.strokeDashoffset = `${L * (1 - p)}`;
      }
    }
    renderRunners();
    if (!introDone && state.intro >= 1) {
      introDone = true;
      for (const s of strands) {
        s.el.style.strokeDasharray = '';
        s.el.style.strokeDashoffset = '';
      }
    }
  }

  // Movimento automático só enquanto alguém interage: depois de 6 s parado, as fibras ficam quietas
  // (acessibilidade: nada se mexe sozinho por muito tempo) e o celular economiza bateria.
  // Rolar a página ou mexer o mouse acorda de novo.
  const IDLE = 6000;
  let lastActive = performance.now();
  let visible = false;
  const tick = (time: number) => {
    render(time);
    if (introDone && performance.now() - lastActive > IDLE) stop();
  };
  const start = () => {
    if (running || reduce) return;
    running = true;
    gsap.ticker.add(tick);
  };
  const wake = () => {
    lastActive = performance.now();
    if (visible) start();
  };
  window.addEventListener('scroll', wake, { passive: true });
  const stop = () => {
    running = false;
    gsap.ticker.remove(tick);
  };

  // cursor (só em telas com mouse)
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const onMove = (ev: PointerEvent) => {
    wake();
    const r = svg.getBoundingClientRect();
    pointer.tx = ev.clientX - r.left;
    pointer.ty = ev.clientY - r.top;
    if (!pointer.on) {
      pointer.x = pointer.tx;
      pointer.y = pointer.ty;
    }
    pointer.on = true;
  };
  const onLeave = () => {
    pointer.on = false;
  };
  const host = svg.parentElement!;
  if (fine && !reduce) {
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);
  }

  // recalcula só quando a largura muda (evita pulo da barra do navegador no celular)
  let lastW = 0;
  const ro = new ResizeObserver(() => {
    const w = svg.getBoundingClientRect().width;
    if (Math.abs(w - lastW) < 2) return;
    lastW = w;
    build();
  });
  ro.observe(svg);
  lastW = svg.getBoundingClientRect().width;
  build();

  // só anima enquanto aparece na tela. IntersectionObserver olha a posição real:
  // um ScrollTrigger aqui seria medido antes do pin do hero e pararia no meio dele.
  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible) wake();
      else stop();
    },
    { rootMargin: '80px' },
  );
  io.observe(host);

  return {
    state,
    render,
    start,
    stop,
    destroy() {
      stop();
      window.removeEventListener('scroll', wake);
      io.disconnect();
      ro.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    },
  };
}
