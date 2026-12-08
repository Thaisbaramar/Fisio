/* Partes de interface: cabeçalho, menu, vídeo, YouTube, lista que alonga e marquee. */

/* Cabeçalho fica sólido depois de rolar um pouco */
export function initHeader() {
  const hdr = document.querySelector<HTMLElement>('[data-header]');
  if (!hdr) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    hdr.toggleAttribute('data-solid', window.scrollY > 24);
  };
  update();
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
}

/* Vídeo: só baixa e toca quando aparece; botão de pausa; respeita "reduzir movimento" */
export function initReels(reduce: boolean) {
  document.querySelectorAll<HTMLElement>('[data-reel]').forEach((reel) => {
    const video = reel.querySelector('video')!;
    const btn = reel.querySelector<HTMLButtonElement>('[data-reel-toggle]')!;
    let userPaused = reduce;
    const label = () => {
      btn.textContent = video.paused ? 'Reproduzir vídeo' : 'Pausar vídeo';
      btn.setAttribute('aria-pressed', String(!video.paused));
    };
    video.addEventListener('play', label);
    video.addEventListener('pause', label);
    label();
    btn.addEventListener('click', () => {
      if (video.paused) {
        userPaused = false;
        video.play().catch(() => {});
      } else {
        userPaused = true;
        video.pause();
      }
    });
    new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused) video.play().catch(() => {});
        else if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.35 },
    ).observe(reel);
  });
}

/* YouTube: mostra a capa e só carrega o player ao clicar */
export function initYouTube() {
  document.querySelectorAll<HTMLElement>('[data-yt]').forEach((box) => {
    const btn = box.querySelector('button');
    btn?.addEventListener('click', () => {
      const id = box.dataset.yt!;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      iframe.title = box.dataset.title ?? 'Vídeo';
      iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      box.replaceChildren(iframe);
      iframe.focus();
    });
  });
}

/*
 * Botão flutuante do WhatsApp some quando já existe um botão de WhatsApp na tela
 * (um ao lado do outro só dividia a atenção).
 */
export function initFabAvoid() {
  const fab = document.querySelector('.wa-float');
  const inline = [...document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me"], a[href*="whatsapp.com"]')].filter(
    (a) => !a.closest('.wa-float') && !a.closest('.hdr') && !a.closest('.drawer'),
  );
  if (!fab || !inline.length || !('IntersectionObserver' in window)) return;
  const seen = new Set<Element>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
      document.body.toggleAttribute('data-wa-inline', seen.size > 0);
    },
    { rootMargin: '0px' },
  );
  inline.forEach((a) => io.observe(a));
}
