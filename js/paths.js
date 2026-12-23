function setupPaths(projects, categories, measure) {
  const paths = {
    recruiter: {
      label: 'Recruiter View',
      description: 'Achievements, skills, credentials and project impact at a glance.'
    },
    deep: {
      label: 'Project Deep-Dive',
      description: `All ${projects.length} projects with their writeups, stacks and links. Filter by area.`
    },
    browsing: {
      label: 'Just Browsing',
      description: 'Start with selected projects, then meet the people behind them.'
    }
  };
  const get = id => document.getElementById(id);
  const root = document.documentElement;
  const content = get('path-content');
  const contact = get('contact');
  const grid = get('project-grid');
  const overview = get('recruiter-overview');
  const switcher = get('path-switcher');
  const switchSummary = switcher.querySelector('summary');
  const filters = document.querySelector('.filters');
  const showProjects = get('show-projects');
  const byLiveOrder = projects.map(project => project.id);
  const priority = ['field-shift', 'amazon', 'smith-ai'];
  const featured = ['field-shift', 'sahyog', 'smith-ai', 'amazon', 'rice', 'stylix'];
  const recruiterOrder = [...priority, ...byLiveOrder.filter(id => !priority.includes(id))];
  const browsingOrder = [...featured, ...byLiveOrder.filter(id => !featured.includes(id))];
  const sectionOrder = ['work', 'achievements', 'about', 'team'];
  const credentials = ['skills-group', 'certifications-group', 'leadership-group', 'education-group'];
  const slots = new Map(['stats', ...credentials].map(id => {
    const marker = document.createComment(id);
    get(id).before(marker);
    return [id, marker];
  }));
  const viewFromUrl = () => {
    const path = new URLSearchParams(location.search).get('path');
    return Object.hasOwn(paths, path) ? path : null;
  };
  let active = null;
  let filter = 'All';
  let browsingAll = false;
  let lastProject = null;

  grid.addEventListener('focusin', event => { lastProject = event.target.closest('.project'); });

  for (const [id, path] of Object.entries(paths)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.path = id;
    button.className = 'path-card';
    button.innerHTML = `<strong>${path.label}</strong><span>${path.description}</span><i aria-hidden="true">↗</i>`;
    document.querySelector('.path-options').append(button);

    const option = document.createElement('button');
    option.type = 'button';
    option.dataset.path = id;
    option.textContent = path.label;
    switcher.querySelector('.path-menu').append(option);
  }

  function renderProjects() {
    const order = active === 'recruiter' ? recruiterOrder : active === 'deep' ? byLiveOrder : browsingOrder;
    const visible = active === 'deep' ? categories[filter] : active === 'browsing' && !browsingAll ? featured : byLiveOrder;
    order.forEach((id, index) => {
      const card = get(id);
      if (grid.children[index] !== card) grid.insertBefore(card, grid.children[index]);
      card.hidden = !visible.includes(id);
      const full = card.querySelector('.project-full');
      const destination = card.querySelector(active === 'deep' ? '.project-preview' : '.project-copy');
      if (full.parentElement !== destination) destination.prepend(full);
      const label = card.querySelector('.label');
      const labelParent = card.querySelector(active === 'recruiter' ? '.project-copy' : 'summary');
      if (label.parentElement !== labelParent) labelParent.prepend(label);
      const cover = card.querySelector('.project-cover');
      if (cover) {
        const parent = card.querySelector(active === 'deep' || active === 'recruiter' ? '.project-copy' : 'summary');
        if (cover.parentElement !== parent) parent.prepend(cover);
      }
    });
    filters.hidden = active !== 'deep';
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.textContent === filter));
    }
    get('project-count').textContent = visible.length === byLiveOrder.length
      ? `${byLiveOrder.length} projects` : `${visible.length} of ${byLiveOrder.length} projects`;
    showProjects.hidden = active !== 'browsing';
    showProjects.textContent = browsingAll ? 'Show featured projects' : `Show all ${byLiveOrder.length} projects`;
    showProjects.setAttribute('aria-expanded', String(browsingAll));
    measure();
  }

  function render(path) {
    active = path;
    root.dataset.path = path || '';
    content.hidden = contact.hidden = !path;
    overview.hidden = path !== 'recruiter';
    const stats = get('stats');
    if (path === 'recruiter') {
      content.prepend(overview);
      get('recruiter-stats').append(stats);
      document.querySelector('.recruiter-credentials').append(...credentials.map(get));
    } else {
      for (const [id, marker] of slots) {
        if (marker.nextElementSibling !== get(id)) marker.after(get(id));
      }
    }
    const order = path === 'recruiter' ? ['recruiter-overview', ...sectionOrder] : sectionOrder;
    let previous = null;
    for (const id of order) {
      const section = get(id);
      const next = previous ? previous.nextElementSibling : content.firstElementChild;
      if (section !== next) content.insertBefore(section, next);
      previous = section;
    }
    get('path-label').textContent = paths[path]?.label || 'Choose path';
    for (const button of document.querySelectorAll('button[data-path]')) {
      button.setAttribute('aria-pressed', String(button.dataset.path === path));
    }
    renderProjects();
    document.dispatchEvent(new Event('portfolio:path'));
  }

  function showTarget(target) {
    if (!target) return;
    if (target.id === 'recruiter-overview' && active !== 'recruiter') render('recruiter');
    if (!active && target.closest('#path-content, #contact')) render('browsing');
    if (!target.matches('.project[hidden]')) return;
    if (active === 'browsing') browsingAll = true;
    if (active === 'deep') filter = 'All';
    renderProjects();
  }

  function currentPlace() {
    const top = document.querySelector('header').offsetHeight + 16;
    const anchors = [...document.querySelectorAll('#paths, #path-content section[id], #stats, .credential, .project, #contact')];
    const visible = anchors.filter(anchor => {
      const rect = anchor.getBoundingClientRect();
      return rect.height && rect.top <= top + 2 && rect.bottom > top;
    });
    const anchor = visible.includes(lastProject)
      ? lastProject : visible.find(item => item.matches('.project[open]')) || visible.at(-1);
    return anchor ? { id: anchor.id, offset: anchor.getBoundingClientRect().top - top } : { y: scrollY };
  }

  function restorePlace(place) {
    const anchor = get(place.id === 'recruiter-overview' && active !== 'recruiter' ? 'stats' : place.id);
    if (!anchor) {
      scrollTo({ top: place.y || 0, behavior: 'instant' });
      return;
    }
    showTarget(anchor);
    const rect = anchor.getBoundingClientRect();
    const offset = Math.max(-Math.max(0, rect.height - 64), place.offset);
    const top = document.querySelector('header').offsetHeight + 16;
    scrollTo({ top: scrollY + rect.top - top - offset, behavior: 'instant' });
  }

  function select(path, fromChooser) {
    const place = currentPlace();
    const start = fromChooser || !active;
    const destination = path === 'recruiter' ? overview : get('work');
    if (path !== active || start) {
      history.replaceState({ ...history.state, portfolioPlace: place, portfolioPath: active }, '');
      const url = new URL(location.href);
      url.searchParams.set('path', path);
      // Keep project and section links valid when the layout changes.
      if (start) url.hash = destination.id;
      else if (place.id && !['paths', 'recruiter-overview'].includes(place.id)) url.hash = place.id;
      else if (url.hash === '#recruiter-overview' && path !== 'recruiter') url.hash = 'stats';
      history.pushState({ portfolioPath: path }, '', url);
      render(path);
    }
    switcher.open = false;
    if (start) {
      const heading = destination.querySelector('h2');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      destination.scrollIntoView({ behavior: 'instant' });
    } else {
      restorePlace(place);
      switchSummary.focus({ preventScroll: true });
    }
  }

  document.addEventListener('click', event => {
    const choice = event.target.closest('button[data-path]');
    if (choice) select(choice.dataset.path, choice.matches('.path-card'));
    if (!switcher.contains(event.target)) switcher.open = false;
  });
  switcher.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !switcher.open) return;
    switcher.open = false;
    switchSummary.focus();
  });
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    filter = button.textContent;
    renderProjects();
  });
  showProjects.addEventListener('click', () => {
    browsingAll = !browsingAll;
    renderProjects();
    const firstNew = get(browsingOrder[featured.length]);
    const target = browsingAll ? firstNew.querySelector('summary') : get('work-heading');
    if (!browsingAll) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    (browsingAll ? firstNew : get('work')).scrollIntoView({ behavior: 'instant' });
  });

  render(viewFromUrl());
  window.addEventListener('popstate', event => {
    const saved = event.state?.portfolioPlace;
    const path = viewFromUrl() || event.state?.portfolioPath || null;
    if (path !== active) render(path);
    if (saved) requestAnimationFrame(() => restorePlace(saved));
  });
  return showTarget;
}
