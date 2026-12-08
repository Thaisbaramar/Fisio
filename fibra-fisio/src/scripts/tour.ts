/*
 * Tour 360° com Pannellum (só carrega na página /tour).
 * /tour?ajuste mostra pitch e yaw do ponto clicado, para configurar setas em src/data/tour.ts.
 */
import 'pannellum/build/pannellum.js';

type Cena = { id: string; nome: string; src: string; pitch: number; yaw: number; passagens: { para: string; nome: string; pitch: number; yaw: number }[] };

const TEXTOS = {
  loadButtonLabel: 'Clique para<br>carregar a foto',
  loadingLabel: 'Carregando…',
  bylineLabel: 'por %s',
  noPanoramaError: 'Nenhuma foto 360° foi indicada.',
  fileAccessError: 'Não foi possível abrir o arquivo %s.',
  malformedURLError: 'O endereço da foto está errado.',
  iOS8WebGLError: 'Este aparelho não mostra fotos 360° neste navegador.',
  genericWebGLError: 'Este navegador não consegue mostrar fotos 360°.',
  textureSizeError: 'A foto tem %s px de largura, mas este aparelho mostra no máximo %s px. Tente em outro aparelho.',
  unknownError: 'Não foi possível mostrar a foto.',
};

export function initTour() {
  const el = document.querySelector<HTMLElement>('[data-tour]');
  if (!el) return;
  const cenas: Cena[] = JSON.parse(el.dataset.tour ?? '[]');
  if (!cenas.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nameEl = document.querySelector<HTMLElement>('[data-tour-name]');
  const chips = [...document.querySelectorAll<HTMLButtonElement>('[data-tour-go]')];

  const scenes: Record<string, object> = {};
  for (const c of cenas) {
    scenes[c.id] = {
      type: 'equirectangular',
      panorama: c.src,
      pitch: c.pitch,
      yaw: c.yaw,
      hotSpots: c.passagens.map((p) => ({ type: 'scene', sceneId: p.para, pitch: p.pitch, yaw: p.yaw, text: p.nome, cssClass: 'tour__hs' })),
    };
  }

  const pannellum = (window as unknown as { pannellum: { viewer: (el: HTMLElement, cfg: object) => any } }).pannellum;
  const viewer = pannellum.viewer(el, {
    default: {
      firstScene: cenas[0].id,
      sceneFadeDuration: reduce ? 0 : 900,
      autoLoad: true,
      hfov: window.innerWidth < 720 ? 90 : 105,
      minHfov: 50,
      maxHfov: 120,
      mouseZoom: false, // a rodinha do mouse continua rolando a página
      autoRotate: reduce ? 0 : -1.2,
      autoRotateInactivityDelay: 7000,
      showFullscreenCtrl: true,
      strings: TEXTOS,
    },
    scenes,
  });

  const marcar = (id: string) => {
    const c = cenas.find((x) => x.id === id);
    if (nameEl && c) nameEl.textContent = c.nome;
    for (const b of chips) b.setAttribute('aria-pressed', String(b.dataset.tourGo === id));
  };
  viewer.on('scenechange', marcar);
  for (const b of chips) b.addEventListener('click', () => b.dataset.tourGo && viewer.loadScene(b.dataset.tourGo));

  if (new URLSearchParams(location.search).has('ajuste')) {
    const out = document.querySelector<HTMLElement>('[data-tour-coords]');
    if (!out) return;
    out.hidden = false;
    out.textContent = 'Modo ajuste: clique num ponto da foto';
    el.addEventListener('mouseup', (e) => {
      const [pitch, yaw] = viewer.mouseEventToCoords(e) as [number, number];
      out.textContent = `${viewer.getScene()}: pitch ${pitch.toFixed(1)}, yaw ${yaw.toFixed(1)}`;
    });
  }
}
