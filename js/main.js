(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const { profile, projects, events, skills, team } = portfolio;

  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
  const safeUrl = url => {
    const raw = String(url ?? '').trim();
    if (/^(https?:|mailto:|#|\.?\/)/i.test(raw) || /^[a-z0-9_.-]+\//i.test(raw)) return esc(raw);
    return '#';
  };

  let fallback = null;
  let hovered = null;
  let total = 1;
  let offsets = [];

  const header = $('header');
  const progress = $('.progress');
  const menu = $('.menu-toggle');
  const linksInPage = all('nav a');
  const sections = linksInPage.map(link => $(link.hash)).filter(Boolean);
  const cursor = $('.cursor');
  const dot = $('.cursor i');
  const ring = $('.cursor span');
  const browseMotion = () => !reduced.matches && !['recruiter', 'deep'].includes(document.documentElement.dataset.path);

  const paths = {
    sprout: 'M12 22V11C11 4 5 4 2 4c0 7 4 10 10 10m0 2C12 8 17 7 22 7c0 7-4 10-10 10M4 22h16',
    network: 'M5 8v8m3-10 8 0m3 2v8M8 18h8M7 8l10 8M7 16l10-8 M2 6a3 3 0 1 0 6 0 3 3 0 1 0-6 0M16 6a3 3 0 1 0 6 0 3 3 0 1 0-6 0M2 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0M16 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
    wallet: 'M20 9V7H5a2 2 0 0 1 0-4h13v4M3 5v14q0 2 2 2h15v-5m2-5h-6a2.5 2.5 0 0 0 0 5h6zM17 13.5h.1',
    layers: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5',
    cpu: 'M9 9h6v6H9zM4 9h2M4 15h2M18 9h2M18 15h2M9 4v2M15 4v2M9 18v2M15 18v2M6 6h12v12H6z',
    building: 'M2 9h20L12 2zM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
    merge: 'M3 5h3c6 0 6 7 10 7h5M3 19h3c6 0 6-7 10-7m1-4 4 4-4 4',
    ball: 'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M4 18 18 4M6 20 20 6',
    portal: 'M2 4h20v16H2zM2 9h20M8 9v11M5 6.5h.5',
    users: 'M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 8v6M23 11h-6',
    compass: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm3.6 6.4-2.2 5-5 2.2 2.2-5z',
    globe: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2ZM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z',
    book: 'M12 6C9 3 5 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-2-10 2v15',
    shirt: 'M8 3 2 7l3 5 2-1v10h10V11l2 1 3-5-6-4Q12 9 8 3z',
    box: 'm12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
    cloud: 'M12 3v.1M7 6v.1M17 6v.1M2 9v.1M12 9v.1M22 9v.1M7 12v.1M17 12v.1M2 15v.1M12 15v.1M22 15v.1M7 18v.1M17 18v.1M12 21v.1',
    radio: 'M12 22V12M9 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0M7 4Q2 9 7 14M17 4q5 5 0 10M4 1Q-4 9 4 17M20 1q8 8 0 16',
    cup: 'M3 8h14v5a7 7 0 0 1-14 0zM17 9h2a3 3 0 0 1 0 6h-2M2 22h17M7 2v3m5-3v3'
  };

  function icon(id) {
    return `<svg aria-hidden="true"><use href="#${esc(id)}"/></svg>`;
  }
  function links(project) {
    return (project.links || []).map(([label, url]) =>
      `<a class="inline" href="${safeUrl(url)}">${esc(label)}</a>`
    ).join('');
  }
  function tags(stack) {
    return (stack || []).map(item => `<span>${esc(item)}</span>`).join('');
  }

  function position() {
    const scrolled = scrollY;
    progress.style.transform = 'scaleX(' + Math.min(1, scrolled / total) + ')';
    const last = sections[sections.length - 1];
    const marker = scrolled + innerHeight * .28;
    let i = -1;
    offsets.forEach((offset, index) => {
      if (offset < marker && (i < 0 || offset > offsets[i])) i = index;
    });
    if (!last.hidden && (scrolled >= total - 4 || last.getBoundingClientRect().top <= innerHeight * .65)) {
      i = sections.length - 1;
    }
    linksInPage.forEach((a, k) => a.classList.toggle('current', i === k));
  }
  function measure() {
    total = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    offsets = sections.map(s => s.getClientRects().length ? s.getBoundingClientRect().top + scrollY : Infinity);
    position();
  }

  function cursorLabel(target) {
    if (target.dataset.cursor) return target.dataset.cursor;
    if (target.id === 'pause') return $('.ticker').classList.contains('paused') ? 'Resume' : 'Pause';
    if (target.matches('.menu-toggle')) return target.getAttribute('aria-expanded') === 'true' ? 'Close' : 'Menu';
    if (target.matches('.filters button')) return 'Filter';
    if (target.matches('.cue')) return 'Scroll';
    if (target.matches('.brand')) return 'Home';
    if (target.matches('a[href="#main"]')) return 'Top';
    if (target.matches('nav a, .bottom a[href^="#"]')) return 'Jump';
    if (target.matches('summary')) {
      const panel = target.parentNode;
      return (panel.open && !panel.dataset.closing) ? 'Close' : 'Open';
    }
    if (target.matches('a[href^="http"]')) return 'Visit';
    return 'Open';
  }

  const categories = {
    'All': projects.map(project => project.id),
    'AI & ML': ['smith-ai', 'papersmith', 'modelsmith', 'amazon', 'superr', 'stylix', 'gaussian-crf'],
    'Data & graphs': ['field-shift', 'sahyog', 'wallet-explorer', 'gyan', 'rice'],
    'Apps & systems': ['sih', 'genesis', 'ideathon-directory', 'iic-website', 'measure-ar', 'lora', 'canteen']
  };

  $('.filters').innerHTML = Object.keys(categories).map((label, index) =>
    `<button type="button" aria-pressed="${index === 0}">${esc(label)}</button>`
  ).join('');

  $('.projects').innerHTML = projects.map(project => {
    const study = project.caseStudy;
    const studyLink = study?.link ? `<a class="inline" href="${safeUrl(study.link[1])}">${esc(study.link[0])}</a>` : '';
    const studyContent = study ? `<details class="study">
      <summary>Case study · ${esc(study.title)}</summary>
      <p>${esc(study.body)}</p>
      ${studyLink}
    </details>` : '';
    const heroImg = project.featuredImage
      ? `<img class="fields" src="${safeUrl(project.featuredImage)}" width="1500" height="625" loading="lazy" alt="">`
      : '';
    const statusPill = project.status ? `<span class="status-pill">${esc(project.status)}</span>` : '';
    const taglineText = project.bannerTag || project.tag || '';
    const subCopy = project.tag
      ? `<p class="project-sub">${esc(project.tag)}</p>`
      : '';
    const highlightsList = (project.highlights && project.highlights.length)
      ? `<ul class="highlights">${project.highlights.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`
      : '';
    const creditLine = project.builtBy
      ? `<p class="project-credit">${esc(project.builtBy)}</p>`
      : '';
    return `<details class="project" id="${esc(project.id)}">
      <summary aria-labelledby="${esc(project.id)}-title">
        ${heroImg ? `<span class="project-cover">${heroImg}</span>` : ''}
        <span class="emblem"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[project.icon] || paths.layers}"/></svg></span>
        <span class="label"><span>${esc(project.category)}</span>${statusPill}</span>
        <span class="project-title" id="${esc(project.id)}-title">${esc(project.name)}</span>
        <span class="tagline">${esc(taglineText)}</span>
        <span class="project-impact">${esc(project.impact)}</span>
        <span class="project-preview"></span>
        <span class="expand" aria-hidden="true"></span>
      </summary>
      <div class="project-copy">
        <span class="project-full"><span class="project-description">${esc(project.description)}</span>
          <span class="tags">${tags(project.stack)}</span></span>
        ${subCopy}
        ${highlightsList}
        ${creditLine}
        ${studyContent}
        <div class="links">${links(project)}</div>
      </div>
    </details>`;
  }).join('');

  const showInPath = setupPaths(projects, categories, measure);

  $('.events').innerHTML = events.map(event => {
    const project = projects.find(item => item.id === event.project);
    const title = `<span>${esc(event.name)}</span><span class="result">${esc(event.result)}</span>`;
    if (!event.description) return `<div class="event-row">${title}</div>`;
    return `<details class="event">
      <summary class="event-row">${title}<span class="expand" aria-hidden="true"></span></summary>
      <div class="event-body">
        ${event.description === event.result ? '' : `<p>${esc(event.description)}</p>`}
        ${project ? `<p><strong>${esc(project.name)}</strong> — ${esc(project.description)}</p>
          <div class="links"><a class="inline" href="#${esc(project.id)}">View project</a>${links(project)}</div>` : ''}
      </div>
    </details>`;
  }).join('');

  $('.bio').textContent = profile.bio;
  if ($('#status')) $('#status').textContent = profile.status || '';
  $('#education').textContent = profile.education;
  for (const id of ['certifications', 'leadership']) {
    $('#' + id).innerHTML = profile[id].map(line => `<li>${esc(line)}</li>`).join('');
  }
  $('.skills').innerHTML = Object.entries(skills).map(([title, stack]) =>
    `<div><h4>${esc(title)}</h4><div class="tags">${tags(stack)}</div></div>`
  ).join('');
  const ticker = `<span>${Object.values(skills).flat().map(esc).join(' <i>✳</i> ')} <i>✳</i> </span>`;
  $('.ticker div').innerHTML = ticker.repeat(2);
  $('#pause').addEventListener('click', event => {
    const btn = event.currentTarget;
    const paused = $('.ticker').classList.toggle('paused');
    btn.textContent = paused ? 'Resume ticker' : 'Pause ticker';
    btn.setAttribute('aria-pressed', String(paused));
    if (hovered === btn) ring.textContent = cursorLabel(btn);
  });
  $('.people').innerHTML = team.map(person => `<li><a href="${safeUrl(person.url)}">
    <img loading="lazy" width="65" height="65" src="assets/img/${esc(person.image)}.webp" alt="">
    ${esc(person.name)}${icon('arrow')}</a></li>`).join('');
  for (const group of all('.socials')) {
    group.innerHTML = `<a href="${safeUrl(profile.github)}" aria-label="GitHub" data-cursor="GitHub">${icon('github')}</a>
      <a href="${safeUrl(profile.linkedin)}" aria-label="LinkedIn" data-cursor="LinkedIn">${icon('linkedin')}</a>`;
  }
  $('#email').href = 'mailto:' + profile.email;
  $('#email').firstChild.textContent = profile.email + ' ';

  function updateHeader() {
    header.classList.toggle('scrolled', scrollY > 30);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    header.classList.toggle('menu-open', open);
    if (hovered === menu) ring.textContent = cursorLabel(menu);
    if (open) requestAnimationFrame(() => $('#nav a')?.focus({ preventScroll: true }));
  }
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });

  function openTarget(hash) {
    if (!hash || hash.length < 2) return null;
    const target = document.getElementById(hash.slice(1));
    showInPath(target);
    if (target?.matches('.project')) target.open = true;
    return target;
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link || !event.target.closest('header')) setMenu(false);
  });
  if (location.hash) {
    const target = openTarget(location.hash);
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }));
  }
  const syncFromLocation = () => {
    const target = openTarget(location.hash);
    if (target) {
      const top = Math.max(0, target.getBoundingClientRect().top + scrollY - header.clientHeight - 12);
      window.scrollTo({ top, behavior: 'instant' });
    }
  };
  window.addEventListener('hashchange', syncFromLocation);
  document.addEventListener('toggle', event => {
    if (event.target.matches('details')) measure();
  }, true);

  const cover = $('.intro-cover');
  const headline = [];
  for (const word of all('h1 b')) {
    const chars = [...word.textContent].map(symbol => {
      const letter = document.createElement('span');
      letter.textContent = symbol === ' ' ? '\u00a0' : symbol;
      letter.style.display = 'inline-block';
      headline.push(letter);
      return letter;
    });
    word.replaceChildren(...chars);
  }

  let entranceAnims = [];
  function skipIntro() {
    cover.hidden = true;
    entranceAnims.forEach(a => a.finish?.());
  }
  if (!browseMotion() || location.hash || performance.now() > 780) {
    skipIntro();
  } else {
    cover.addEventListener('animationend', event => {
      if (event.target === cover) skipIntro();
    });
    for (const type of ['click', 'keydown', 'wheel']) {
      addEventListener(type, skipIntro, { once: true, passive: true });
    }
    const delay = Math.max(0, 390 - performance.now());
    const lead = [$('.identity'), ...headline, $('.description'), $('.actions'), $('.hero-foot')].filter(Boolean);
    entranceAnims = lead.map((element, index) => element.animate(
      [{ transform: 'translateY(60%)', opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 780, delay: delay + index * 34, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }
    ));
  }

  function countUp(element) {
    const end = Number(element.dataset.count);
    const start = performance.now();
    const format = new Intl.NumberFormat('en-US', { maximumFractionDigits: end % 1 ? 2 : 0 });
    function tick(now) {
      const elapsed = browseMotion() ? Math.min(1, (now - start) / 1100) : 1;
      element.textContent = format.format(end * (1 - (1 - elapsed) ** 3));
      if (elapsed < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const counterObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      counterObserver.unobserve(entry.target);
      if (browseMotion()) countUp(entry.target);
    }
  });
  all('[data-count]').forEach(item => counterObserver.observe(item));

  const revealTargets = '.block h2, .project:not(#field-shift), .bio-grid > *, .numbers > p, .people > li, .team-grid figure, .events > *, .skills > div, footer h2, .kural';

  function setupMotion() {
    fallback?.disconnect();
    if (!browseMotion()) {
      skipIntro();
      for (const animation of document.getAnimations()) {
        if (animation.id === 'browse-motion') animation.finish();
      }
      return;
    }
    fallback = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      visible.forEach(({ target }, index) => {
        fallback.unobserve(target);
        target.dataset.revealed = '1';
        if (!browseMotion()) return;
        const animation = target.animate(
          [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }],
          { duration: 680, delay: (index % 6) * 50, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.2,1)' }
        );
        animation.id = 'browse-motion';
      });
    });
    all(revealTargets).filter(el => el.dataset.revealed !== '1').forEach(item => fallback.observe(item));
  }
  setupMotion();
  reduced.addEventListener('change', setupMotion);
  document.addEventListener('portfolio:path', setupMotion);

  // Let the native hash and focus history survive animated in-page jumps.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = openTarget(link.hash);
    if (!target || link.matches('.skip')) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    const top = Math.max(0, target.getBoundingClientRect().top + scrollY - header.clientHeight - 12);
    const focus = () => {
      const focusTarget = target.matches('.project') ? target.querySelector(':scope > summary') : target;
      if (!focusTarget) return;
      if (!focusTarget.hasAttribute('tabindex') && !focusTarget.matches('summary')) focusTarget.tabIndex = -1;
      focusTarget.focus({ preventScroll: true });
    };
    window.scrollTo({ top, behavior: browseMotion() ? 'smooth' : 'instant' });
    focus();
  });

  new ResizeObserver(measure).observe(document.body);
  addEventListener('scroll', position, { passive: true });
  addEventListener('resize', measure);
  measure();

  // Browsing keeps the original soft transitions on native disclosure controls.
  const activeTweens = new Set();
  for (const panel of all('.project,.event,.study,.kural')) {
    const summary = panel.querySelector(':scope > summary');
    if (!summary) continue;
    let tween;
    summary.addEventListener('click', event => {
      if (!browseMotion() || !panel.animate || event.target.closest('a')) return;
      event.preventDefault();
      const start = panel.getBoundingClientRect().height;
      const opening = !panel.open || !!panel.dataset.closing;
      tween?.cancel();
      panel.open = true;
      if (opening) delete panel.dataset.closing; else panel.dataset.closing = 'true';
      const end = opening ? panel.getBoundingClientRect().height : summary.getBoundingClientRect().height;
      panel.style.overflow = 'clip';
      tween = panel.animate(
        [{ height: start + 'px' }, { height: end + 'px' }],
        { duration: opening ? 480 : 330, easing: 'cubic-bezier(.22,.8,.2,1)' }
      );
      activeTweens.add(tween);
      tween.onfinish = () => {
        activeTweens.delete(tween);
        panel.open = opening;
        panel.style.removeProperty('overflow');
        delete panel.dataset.closing;
        tween = null;
        if (hovered === summary) ring.textContent = cursorLabel(summary);
        measure();
      };
      tween.oncancel = () => activeTweens.delete(tween);
    });
  }
  function finishTweens() {
    if (!browseMotion()) activeTweens.forEach(tween => tween.finish());
  }
  reduced.addEventListener('change', finishTweens);
  document.addEventListener('portfolio:path', finishTweens);

  // Preserve the original framing when a visitor opens a photograph.
  const viewer = $('#viewer');
  const full = viewer.querySelector('img');
  const shots = all('.photo');
  for (const link of shots) {
    link.addEventListener('click', event => {
      if (!viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const thumb = link.querySelector('img');
      full.alt = thumb.alt;
      if (thumb.getAttribute('width') && thumb.getAttribute('height')) {
        full.setAttribute('width', thumb.getAttribute('width'));
        full.setAttribute('height', thumb.getAttribute('height'));
      }
      full.src = link.href;
      hideCursor();
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    full.removeAttribute('src');
    full.removeAttribute('width');
    full.removeAttribute('height');
  });

  const photoObserver = new IntersectionObserver(entries => {
    let delay = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      photoObserver.unobserve(entry.target);
      if (!browseMotion() || !entry.target.animate) continue;
      const animation = entry.target.animate([
        { clipPath: 'inset(0 0 100% 0 round 18px)', transform: 'translateY(24px)' },
        { clipPath: 'inset(0 0 0 0 round 18px)', transform: 'none' }
      ], { duration: 950, delay, fill: 'backwards', easing: 'cubic-bezier(.21,.78,.19,1)' });
      animation.id = 'browse-motion';
      entry.target.addEventListener('focus', () => animation.finish(), { once: true });
      delay += 55;
    }
  }, { rootMargin: '0px 0px -3% 0px' });
  shots.forEach(link => photoObserver.observe(link));

  // Scroll-linked image drift and a widening aperture on the featured project.
  const frames = all('.stage,.team-grid figure');
  const feature = $('#field-shift');
  const stages = [feature, ...frames].filter(Boolean);
  const inView = new Set();
  let scheduled = false;
  function travel() {
    scheduled = false;
    if (!browseMotion()) return;
    const poses = Array.from(inView, el => [el, el.getBoundingClientRect()]);
    for (const [el, box] of poses) {
      const ratio = Math.max(0, Math.min(1, (innerHeight - box.top) / (innerHeight + box.height)));
      const img = el.querySelector('img');
      if (!img) continue;
      if (el === feature) {
        if (el.open) {
          el.style.removeProperty('clip-path');
        } else {
          const amount = Math.max(0, Math.min(1, (box.top / innerHeight - .24) / .76));
          el.style.clipPath = 'inset(0 ' + (amount * amount * 12) + '% round 20px)';
        }
        img.style.transform = 'translate3d(0,' + ((ratio - .5) * 13) + '%,0)';
      } else {
        img.style.transform = 'translate3d(0,' + ((ratio - .5) * 9) + '%,0) scale(1.105)';
      }
    }
  }
  function queueTravel() {
    if (!scheduled && inView.size && browseMotion()) {
      scheduled = true;
      requestAnimationFrame(travel);
    }
  }
  const seen = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting ? inView.add(e.target) : inView.delete(e.target));
    queueTravel();
  }, { rootMargin: '120px' });
  stages.forEach(el => seen.observe(el));
  addEventListener('scroll', queueTravel, { passive: true });
  addEventListener('resize', queueTravel);
  function resetTravel() {
    for (const el of stages) {
      el.style.removeProperty('clip-path');
      el.querySelector('img')?.style.removeProperty('transform');
    }
    queueTravel();
  }
  reduced.addEventListener('change', resetTravel);
  document.addEventListener('portfolio:path', resetTravel);

  for (const fig of frames) {
    fig.addEventListener('pointermove', e => {
      if (!browseMotion() || !fine.matches || e.pointerType !== 'mouse') return;
      const rect = fig.getBoundingClientRect();
      fig.style.rotate = (.5 - (e.clientY - rect.top) / rect.height) + ' ' + ((e.clientX - rect.left) / rect.width - .5) + ' 0 4deg';
    });
    fig.addEventListener('pointerleave', () => fig.style.removeProperty('rotate'));
  }

  const magnets = new WeakMap();
  const tracker = element => (x, y) => {
    element.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
  };
  const moveDot = tracker(dot);
  const moveRing = tracker(ring);
  cursor.classList.add('native-trail');

  function release() {
    if (hovered) magnets.get(hovered)?.(0, 0);
    hovered = null;
    cursor.classList.remove('over');
    ring.textContent = '';
  }
  function hideCursor() {
    release();
    document.body.classList.remove('custom');
  }
  document.addEventListener('pointermove', event => {
    if (viewer.open || !browseMotion() || !fine.matches || event.pointerType !== 'mouse') {
      if (document.body.classList.contains('custom')) hideCursor();
      return;
    }
    const { clientX: x, clientY: y } = event;
    if (!document.body.classList.contains('custom')) {
      document.body.classList.add('custom');
    }
    moveDot(x, y);
    moveRing(x, y);
    const target = event.target.closest('button, a, summary');
    if (target !== hovered) release();
    if (!target) return;
    if (!hovered) {
      hovered = target;
      if (target.matches('.button, .socials a') && !magnets.has(target)) {
        target.classList.add('native-pull');
        magnets.set(target, tracker(target));
      }
    }
    const label = cursorLabel(target);
    if (ring.textContent !== label) ring.textContent = label;
    cursor.classList.toggle('flip-x', x > window.innerWidth - 110);
    cursor.classList.toggle('flip-y', y > window.innerHeight - 64);
    cursor.classList.add('over');
    if (target.matches('.button, .socials a')) {
      const rect = target.getBoundingClientRect();
      const pullX = (x - rect.left - rect.width / 2) * .09;
      const pullY = (y - rect.top - rect.height / 2) * .16;
      magnets.get(target)?.(pullX, pullY);
    }
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', hideCursor);
  document.addEventListener('keydown', hideCursor);
  window.addEventListener('scroll', release, { passive: true });
  window.addEventListener('blur', hideCursor);
  reduced.addEventListener('change', hideCursor);

  document.addEventListener('portfolio:path', hideCursor);
})();
