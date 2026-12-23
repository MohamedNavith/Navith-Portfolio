// Independent planes move at different rates. The face remains a single photograph.
(() => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const layer = selector => hero.querySelector(selector);
  const wash = layer('.wash'), photo = layer('.portrait'), flare = layer('.flare');
  const disc = layer('.sun'), trails = layer('.trails');
  const name = layer('h1'), signature = layer('.autograph'), lead = layer('.intro');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const motion = () => !reduce.matches && !['recruiter', 'deep'].includes(document.documentElement.dataset.path);
  const mobile = matchMedia('(max-width:760px)');
  const clock = document.getElementById('clock');
  if (clock) {
    const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });
    const tick = () => { clock.textContent = time.format(new Date()) + ' IST'; };
    tick();
    setInterval(tick, 15000);
  }

  let inView = true;
  const pause = () => hero.classList.toggle('resting', document.hidden || !inView);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      pause();
      if (inView) queue();
    }).observe(hero);
  }
  document.addEventListener('visibilitychange', pause);
  pause();

  let x = 0, y = 0, toX = 0, toY = 0, raf = 0;
  let height = Math.max(1, hero.offsetHeight);
  function queue() {
    if (!raf && !document.hidden && inView && motion() && scrollY < height + 80) {
      raf = requestAnimationFrame(draw);
    }
  }
  function draw() {
    raf = 0;
    if (!motion() || !inView || document.hidden) return;
    x += (toX - x) * .095;
    y += (toY - y) * .095;
    const p = Math.min(1, Math.max(0, scrollY / height));
    const m = mobile.matches ? .42 : 1;
    wash.style.transform = 'translate3d(' + (-x * 17) + 'px,' + (p * height * .27 - y * 12) + 'px,0) scale(' + (1 + p * .105) + ')';
    // Align the photo to physical pixels and let the other layers provide depth.
    const align = n => Math.round(n * devicePixelRatio) / devicePixelRatio;
    photo.style.transform = 'translate3d(' + align(x * 8 * m) + 'px,' + align((p * height * .105 + y * 6) * m) + 'px,0)';
    disc.style.transform = 'translate3d(' + (-x * 19 * m) + 'px,' + ((p * height * .087 - y * 13) * m) + 'px,0)';
    trails.style.transform = 'translate3d(' + ((x * 31 + p * 130) * m) + 'px,0,0)';
    flare.style.transform = 'translate3d(' + (x * 34 + p * 96) + 'px,' + (-p * 48 + y * 14) + 'px,0)';
    signature.style.transform = 'translate3d(' + (x * 24 * m) + 'px,' + ((y * 15 - p * 48) * m) + 'px,0)';
    name.style.transform = 'translate3d(' + (-x * 5 * m) + 'px,' + (-p * height * .092 * m) + 'px,0)';
    lead.style.transform = 'translate3d(0,' + (-p * height * .045 * m) + 'px,0)';
    if (Math.abs(toX - x) + Math.abs(toY - y) > .001) queue();
  }
  hero.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || !motion()) return;
    toX = e.clientX / innerWidth * 2 - 1;
    toY = e.clientY / innerHeight * 2 - 1;
    queue();
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { toX = toY = 0; queue(); });
  addEventListener('scroll', queue, { passive: true });
  new ResizeObserver(() => {
    height = Math.max(1, hero.offsetHeight);
    queue();
  }).observe(hero);

  function resetMotion() {
    for (const el of [wash, photo, flare, name, signature, lead, disc, trails]) {
      el?.style.removeProperty('transform');
    }
    queue();
  }
  reduce.addEventListener('change', resetMotion);
  document.addEventListener('portfolio:path', resetMotion);

  if (motion() && !location.hash && !new URLSearchParams(location.search).has('path') && performance.now() < 780) {
    const delay = Math.max(0, 360 - performance.now());
    const opts = { duration: 1320, delay, easing: 'cubic-bezier(.16,.83,.23,1)', fill: 'backwards' };
    const introAnims = [
      layer('.model').animate([{ transform: 'translateY(12%) scale(1.1)', opacity: 0 }, { transform: 'none', opacity: 1 }], opts),
      disc.animate([{ scale: '.58', opacity: 0 }, { scale: '1', opacity: 1 }], opts),
      trails.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { ...opts, duration: 1080 }),
      layer('.light').animate([{ opacity: 0, transform: 'translateX(6%) scale(1.35)' }, {}], opts)
    ];
    for (const type of ['click', 'keydown', 'wheel']) {
      addEventListener(type, () => introAnims.forEach(a => a.finish?.()), { once: true, passive: true });
    }
  }
})();
