/*
 * Desenhos de movimento no estilo "estudo de movimento" (cronofotografia):
 * esqueletos com marcadores nas articulações, repetidos em sequência e sobrepostos.
 * Tudo é gerado aqui, no build, como SVG puro (nenhuma imagem externa).
 * Unidades: figura com ~100 de altura, de frente para a direita.
 */

type Pt = [number, number];
type J =
  | 'head' | 'neck' | 'sh' | 'hip'
  | 'nEl' | 'nWr' | 'fEl' | 'fWr'
  | 'nKn' | 'nAn' | 'nTo' | 'fKn' | 'fAn' | 'fTo';
export type Pose = Record<J, Pt>;

const JOINTS: J[] = ['head', 'neck', 'sh', 'hip', 'nEl', 'nWr', 'fEl', 'fWr', 'nKn', 'nAn', 'nTo', 'fKn', 'fAn', 'fTo'];

/* ---------- corrida: 4 fases do ciclo ---------- */
const RUN_A: Pose = {
  head: [7, 8], neck: [4, 17], sh: [3, 21], hip: [-2, 50],
  nEl: [-10, 32], nWr: [-17, 40], fEl: [9, 31], fWr: [17, 22],
  nKn: [9, 70], nAn: [13, 92], nTo: [20, 94],
  fKn: [-10, 70], fAn: [-24, 80], fTo: [-30, 86],
};
const RUN_C1: Pose = {
  head: [7, 6], neck: [4, 15], sh: [3, 19], hip: [-1, 48],
  nEl: [-1, 32], nWr: [5, 40], fEl: [1, 32], fWr: [-4, 41],
  nKn: [2, 69], nAn: [0, 91], nTo: [7, 93],
  fKn: [6, 64], fAn: [-10, 71], fTo: [-14, 77],
};
const swap = (p: Pose): Pose => ({
  ...p,
  nEl: p.fEl, nWr: p.fWr, fEl: p.nEl, fWr: p.nWr,
  nKn: p.fKn, nAn: p.fAn, nTo: p.fTo, fKn: p.nKn, fAn: p.nAn, fTo: p.nTo,
});
const RUN_B = swap(RUN_A);
const RUN_C2 = swap(RUN_C1);
const RUN_CYCLE = [RUN_A, RUN_C1, RUN_B, RUN_C2];

/* ---------- salto com ataque (vôlei) ---------- */
const JUMP_CROUCH: Pose = {
  head: [11, 30], neck: [7, 38], sh: [5, 42], hip: [-6, 64],
  nEl: [-6, 54], nWr: [-17, 61], fEl: [-3, 55], fWr: [-13, 63],
  nKn: [10, 76], nAn: [4, 95], nTo: [11, 97],
  fKn: [6, 78], fAn: [-2, 96], fTo: [5, 98],
};
const JUMP_RISE: Pose = {
  head: [6, 6], neck: [4, 14], sh: [3, 18], hip: [0, 46],
  nEl: [9, 4], nWr: [13, -10], fEl: [3, 2], fWr: [6, -12],
  nKn: [3, 67], nAn: [1, 89], nTo: [7, 93],
  fKn: [-1, 67], fAn: [-3, 89], fTo: [2, 93],
};
const JUMP_SPIKE: Pose = {
  head: [4, 10], neck: [2, 18], sh: [0, 22], hip: [-4, 50],
  nEl: [-4, 6], nWr: [2, -10], fEl: [14, 28], fWr: [23, 22],
  nKn: [7, 66], nAn: [-6, 80], nTo: [-2, 85],
  fKn: [-8, 64], fAn: [-21, 76], fTo: [-25, 81],
};
const JUMP_HIT: Pose = {
  ...JUMP_SPIKE,
  nEl: [12, 4], nWr: [22, -6],
  fEl: [8, 34], fWr: [10, 44],
};

const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function mix(a: Pose, b: Pose, t: number): Pose {
  const out = {} as Pose;
  for (const j of JOINTS) out[j] = lerp(a[j], b[j], t);
  return out;
}
/* fase 0..1 ao longo de uma lista de poses (fechada = ciclo) */
const ease = (t: number) => t * t * (3 - 2 * t);
function sample(keys: Pose[], phase: number, closed: boolean): Pose {
  if (closed) {
    const n = keys.length;
    const p = (((phase % 1) + 1) % 1) * n;
    const i = Math.floor(p);
    return mix(keys[i], keys[(i + 1) % n], ease(p - i));
  }
  const n = keys.length - 1;
  const p = Math.min(Math.max(phase, 0), 1) * n;
  const i = Math.min(Math.floor(p), n - 1);
  return mix(keys[i], keys[i + 1], ease(p - i));
}

const f = (n: number) => n.toFixed(1);
const poly = (pts: Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${f(p[0])} ${f(p[1])}`).join('');

export type Frame = {
  dx: number;
  dy: number;
  near: string; // tronco + membros do lado de perto
  far: string;  // membros do lado de longe (mais apagados)
  head: Pt;
  joints: Pt[];
};

function toFrame(p: Pose, dx: number, dy: number): Frame {
  return {
    dx, dy,
    near: poly([p.neck, p.sh, p.hip]) + poly([p.sh, p.nEl, p.nWr]) + poly([p.hip, p.nKn, p.nAn, p.nTo]),
    far: poly([p.sh, p.fEl, p.fWr]) + poly([p.hip, p.fKn, p.fAn, p.fTo]),
    head: p.head,
    joints: [p.sh, p.hip, p.nEl, p.nWr, p.nKn, p.nAn, p.fEl, p.fWr, p.fKn, p.fAn],
  };
}

/* corredor: n quadros ao longo de meio ciclo e meio, avançando para a direita */
export function runSequence(n = 7, step = 46): Frame[] {
  return Array.from({ length: n }, (_, i) => toFrame(sample(RUN_CYCLE, (i / n) * 1.5, true), i * step, Math.sin(i * 1.3) * 1.5));
}

/* poses cruas da corrida (para animar no navegador): offset avança o ciclo */
export function runPoses(n = 7, offset = 0, step = 46): { pose: Pose; dx: number; dy: number }[] {
  return Array.from({ length: n }, (_, i) => ({
    pose: sample(RUN_CYCLE, (i / n) * 1.5 + offset, true),
    dx: i * step,
    dy: Math.sin(i * 1.3) * 1.5,
  }));
}

/* salto: agacha, sobe, ataca. dy faz o arco do salto */
export function jumpSequence(): Frame[] {
  const keys = [JUMP_CROUCH, JUMP_RISE, JUMP_SPIKE, JUMP_HIT];
  const ts = [0, 0.22, 0.45, 0.66, 0.85, 1];
  return ts.map((t, i) => {
    const pose = sample(keys, t, false);
    const arc = -Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.62) * 38;
    return toFrame(pose, i * 30, arc);
  });
}
