/*
 * "Onde dói?": escolher uma região acende as fibras dela e mostra o cartão com as especialidades.
 * Enquanto a pessoa não mexe, as regiões acendem uma de cada vez (mostra que dá para tocar).
 */
export function initOndeDoi(reduce: boolean) {
  const sec = document.querySelector<HTMLElement>('[data-body]');
  if (!sec) return;
  const svg = sec.querySelector<SVGSVGElement>('.doi__svg')!;
  const chips = [...sec.querySelectorAll<HTMLButtonElement>('[data-doi]')];
  const cards = [...sec.querySelectorAll<HTMLElement>('[data-doi-card]')];
  const ids = chips.map((c) => c.dataset.doi!);
  let mexeu = false;
  let ciclo = 0;
  let timer = 0;

  const escolher = (id: string, doCorpo = false) => {
    mexeu = true;
    clearInterval(timer);
    svg.removeAttribute('data-hover');
    const ja = svg.dataset.active === id;
    if (ja) {
      svg.removeAttribute('data-active');
    } else {
      svg.dataset.active = id;
    }
    for (const c of chips) c.setAttribute('aria-pressed', String(!ja && c.dataset.doi === id));
    for (const c of cards) c.hidden = ja || c.dataset.doiCard !== id;
    // no celular o cartão fica abaixo do corpo: se a escolha veio do desenho, rola até ele
    const card = cards.find((c) => !c.hidden);
    if (doCorpo && card && card.getBoundingClientRect().bottom > window.innerHeight) {
      card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'end' });
    }
  };

  for (const c of chips) {
    c.addEventListener('click', () => escolher(c.dataset.doi!));
    // teclado: ao focar um botão, a região dele acende no desenho (sem abrir o cartão)
    c.addEventListener('focus', () => {
      mexeu = true;
      clearInterval(timer);
      svg.dataset.hover = c.dataset.doi!;
    });
    c.addEventListener('blur', () => svg.removeAttribute('data-hover'));
  }
  for (const h of sec.querySelectorAll<SVGGElement>('[data-hit]')) {
    h.addEventListener('click', () => escolher(h.dataset.hit!, true));
    h.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      mexeu = true;
      clearInterval(timer);
      svg.dataset.hover = h.dataset.hit!;
    });
    h.addEventListener('pointerleave', () => svg.removeAttribute('data-hover'));
  }

  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        sec.classList.add('is-in');
        if (!reduce && !mexeu && !timer) {
          // espera o desenho terminar e então passeia pelas regiões
          window.setTimeout(() => {
            if (mexeu) return;
            // só três regiões e para (nada pisca sozinho por mais de 5 s)
            const mostra = ['cabeca', 'coluna', 'joelho'].filter((id) => ids.includes(id));
            timer = window.setInterval(() => {
              if (mexeu || ciclo >= mostra.length) {
                clearInterval(timer);
                if (!mexeu) svg.removeAttribute('data-hover');
                return;
              }
              svg.dataset.hover = mostra[ciclo++];
            }, 1300);
          }, 1800);
        }
      } else if (timer) {
        clearInterval(timer);
        timer = 0;
        svg.removeAttribute('data-hover');
      }
    },
    { threshold: 0.25 },
  );
  io.observe(sec);
}
