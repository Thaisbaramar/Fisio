/*
 * Tons contínuos: em vez de blocos com corte seco, o fundo e o texto da página
 * mudam devagar conforme cada seção chega ao meio da tela.
 * Sem JS, cada seção mantém o próprio fundo (classes .t-*).
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const TONES = {
  dark: { bg: '#121413', fg: '#f5f5f2', apoio: '#a3a8a5', linha: 'rgba(245,245,242,0.16)', focus: '#b7dca0', vidro: 'rgba(27,31,29,0.55)' },
  deep: { bg: '#1b1f1d', fg: '#f5f5f2', apoio: '#a3a8a5', linha: 'rgba(245,245,242,0.16)', focus: '#b7dca0', vidro: 'rgba(18,20,19,0.5)' },
  // sem fundo claro: a troca preto/branco na rolagem ficava brusca; "light" é o verde-escuro suave
  light: { bg: '#1b1f1d', fg: '#f5f5f2', apoio: '#a3a8a5', linha: 'rgba(245,245,242,0.16)', focus: '#b7dca0', vidro: 'rgba(18,20,19,0.5)' },
} as const;
type Tone = keyof typeof TONES;

export function initTone(reduce: boolean) {
  const sections = [...document.querySelectorAll<HTMLElement>('[data-tone]')];
  if (!sections.length) return;
  document.documentElement.classList.add('tone-js');
  const body = document.body;
  let current: Tone | '' = '';

  const apply = (name: Tone, instant = false) => {
    if (name === current) return;
    current = name;
    const t = TONES[name] ?? TONES.dark;
    body.dataset.currentTone = name;
    gsap.to(body, {
      '--bg': t.bg,
      '--fg': t.fg,
      '--apoio': t.apoio,
      '--linha': t.linha,
      '--focus': t.focus,
      '--vidro': t.vidro,
      duration: instant || reduce ? 0 : 0.8,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  apply((sections[0].dataset.tone as Tone) ?? 'dark', true);
  sections.forEach((sec) => {
    const tone = sec.dataset.tone as Tone;
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 35%',
      end: 'bottom 35%',
      onEnter: () => apply(tone),
      onEnterBack: () => apply(tone),
    });
  });
}
