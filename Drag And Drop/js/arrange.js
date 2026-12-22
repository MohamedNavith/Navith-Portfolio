(() => {
  const main = document.querySelector('main');
  const sections = [...main.querySelectorAll(':scope > [data-layout-section]')];
  const sectionList = document.querySelector('#section-order');
  const projects = document.querySelector('.projects');
  const numbers = document.querySelector('.numbers');
  const skills = [...document.querySelectorAll('.skills .tags')];
  const ticker = document.querySelector('.ticker div');

  const settings = document.querySelector('#layout-dialog');
  const moveDialog = document.querySelector('#move-dialog');
  const moveForm = document.querySelector('#move-form');
  const moveGroup = document.querySelector('#move-group');
  const movePosition = document.querySelector('#move-position');
  const announce = document.querySelector('#layout-announcement');
  const feedback = document.querySelector('#layout-feedback');
  const sectionNames = {
    hero: 'Hero', work: 'Projects', hackathons: 'Hackathons & achievements',
    about: 'About', team: 'Team Kernels', contact: 'Contact'
  };

  function handle(kind, label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'grip ' + kind + '-grip';
    button.setAttribute('aria-label', 'Move ' + label);
    button.setAttribute('aria-haspopup', 'dialog');
    button.title = 'Drag or move ' + label;
    button.dataset.label = label;
    button.innerHTML = '<svg aria-hidden="true"><use href="#grip"/></svg>';
    return button;
  }

  for (const section of sections) {
    const id = section.dataset.layoutSection;
    section.dataset.layoutId = id;
    section.append(handle('section', sectionNames[id]));
    const row = document.createElement('li');
    row.dataset.layoutId = id;
    const title = document.createElement('span');
    title.textContent = sectionNames[id];
    row.append(title, handle('overview', sectionNames[id]));
    sectionList.append(row);
  }

  for (const card of [...projects.children]) {
    const frame = document.createElement('div');
    frame.className = 'project-shell';
    frame.dataset.layoutId = card.id;
    card.before(frame);
    frame.append(card, handle('project', card.querySelector('.project-title').textContent));
  }

  const statIds = ['nasa-top', 'nasa-submissions', 'genesis-participants', 'genesis-teams', 'amazon-score'];
  [...numbers.children].forEach((tile, index) => {
    tile.dataset.layoutId = statIds[index];
    tile.append(handle('stat', tile.querySelector('b').textContent.trim()));
  });

  const skillGroups = ['languages', 'data-ml', 'platforms', 'analytics'];
  skills.forEach((group, groupIndex) => {
    group.dataset.group = skillGroups[groupIndex];
    for (const tag of group.children) {
      const label = tag.textContent;
      tag.dataset.layoutId = label;
      tag.prepend(handle('skill', label));
    }
  });

  const ids = list => [...list.children].map(item => item.dataset.layoutId);
  const items = lists => new Map(lists.flatMap(list =>
    [...list.children].map(item => [item.dataset.layoutId, item])
  ));
  const knownSections = items([main]);
  const overviewRows = items([sectionList]);
  const knownProjects = items([projects]);
  const knownStats = items([numbers]);
  const knownSkills = items(skills);
  const skillHeaders = new Map(skills.map(group =>
    [group.dataset.group, group.parentElement.querySelector('h4').textContent]
  ));

  function readLayout() {
    return {
      sections: ids(main),
      projects: ids(projects),
      stats: ids(numbers),
      skills: Object.fromEntries(skills.map(group => [group.dataset.group, ids(group)]))
    };
  }

  const defaultLayout = readLayout();
  let published = defaultLayout;
  let revision = 0;
  let dragCount = 0;
  let projectSlots;
  let pendingMove;

  function rearrange(list, order, known) {
    let next = list.firstElementChild;
    for (const id of order) {
      const item = known.get(id);
      if (item === next) next = next.nextElementSibling;
      else list.insertBefore(item, next);
    }
  }

  function normalizeOrder(input, fallback, remaining) {
    const order = [];
    for (const id of [...(Array.isArray(input) ? input : []), ...fallback]) {
      if (remaining.delete(id)) order.push(id);
    }
    return order;
  }

  function validated(value) {
    const remaining = new Set(knownSkills.keys());
    const grouped = Object.fromEntries(skillGroups.map(group =>
      [group, normalizeOrder(value?.skills?.[group], [], remaining)]
    ));
    for (const group of skillGroups) {
      grouped[group].push(...normalizeOrder([], defaultLayout.skills[group], remaining));
    }
    return {
      sections: normalizeOrder(value?.sections, defaultLayout.sections, new Set(knownSections.keys())),
      projects: normalizeOrder(value?.projects, defaultLayout.projects, new Set(knownProjects.keys())),
      stats: normalizeOrder(value?.stats, defaultLayout.stats, new Set(knownStats.keys())),
      skills: grouped
    };
  }

  function syncTicker() {
    const chunk = document.createElement('span');
    for (const group of skills) {
      for (const id of ids(group)) {
        chunk.append(id + ' ');
        const separator = document.createElement('i');
        separator.textContent = '✳';
        chunk.append(separator, ' ');
      }
    }
    ticker.replaceChildren(chunk, chunk.cloneNode(true));
  }

  function apply(layout) {
    rearrange(main, layout.sections, knownSections);
    rearrange(sectionList, layout.sections, overviewRows);
    rearrange(projects, layout.projects, knownProjects);
    rearrange(numbers, layout.stats, knownStats);
    for (const group of skills) rearrange(group, layout.skills[group.dataset.group], knownSkills);
    syncTicker();
  }

  function changed(message, inDialog = false) {
    revision += 1;
    announce.textContent = inDialog ? '' : message;
    feedback.textContent = inDialog ? message : '';
    document.dispatchEvent(new CustomEvent('portfolio:layout-changed'));
  }

  const movable = item => item.dataset.layoutId && !item.hidden;
  function visibleItems(list, exclude) {
    return [...list.children].filter(item => item !== exclude && movable(item));
  }

  // Keep filtered-out cards in their existing slots when moving visible cards.
  function restoreProjectSlots(original) {
    const visible = visibleItems(projects).map(item => item.dataset.layoutId);
    const order = original.map(id => movable(knownProjects.get(id)) ? visible.shift() : id);
    rearrange(projects, order, knownProjects);
  }

  function finishMove(list, item, label) {
    if (list === main) rearrange(sectionList, ids(main), overviewRows);
    if (list === sectionList) rearrange(main, ids(sectionList), knownSections);
    if (list === projects && projectSlots) restoreProjectSlots(projectSlots);
    if (skills.includes(list)) syncTicker();
    const position = visibleItems(list).indexOf(item) + 1;
    const group = skillHeaders.get(list.dataset.group);
    changed(label + ' moved to position ' + position + (group ? ' in ' + group : '') + '.', list === sectionList);
  }

  function sortable(list, kind, options = {}) {
    if (!window.Sortable) return;
    const grip = '.' + kind + '-grip';
    new Sortable(list, {
      handle: grip,
      draggable: '[data-layout-id]:not([hidden])',
      animation: matchMedia('(prefers-reduced-motion: reduce)').matches || list === main ? 0 : 130,
      ghostClass: 'drag-placeholder',
      fallbackClass: 'drag-fallback',
      fallbackTolerance: 5,
      forceFallback: true,
      fallbackOnBody: list !== sectionList,
      scrollSensitivity: 70,
      scrollSpeed: 18,
      ...options,
      onStart() {
        dragCount += 1;
        document.body.classList.add('is-dragging');
        if (list === projects) projectSlots = ids(projects);
      },
      onEnd(event) {
        dragCount -= 1;
        if (!dragCount) document.body.classList.remove('is-dragging');
        const button = event.item.querySelector(':scope > ' + grip);
        finishMove(event.to, event.item, button.dataset.label);
        projectSlots = null;
      }
    });
  }

  sortable(main, 'section', { direction: 'vertical', invertSwap: true });
  sortable(sectionList, 'overview', { direction: 'vertical' });
  sortable(projects, 'project', { direction: 'vertical' });
  sortable(numbers, 'stat', { direction: 'horizontal' });
  skills.forEach(group => sortable(group, 'skill', { group: 'portfolio-skills', direction: 'horizontal', emptyInsertThreshold: 20 }));

  function updatePositions() {
    const { list, item } = pendingMove;
    const target = skills.includes(list) ? skills.find(group => group.dataset.group === moveGroup.value) : list;
    const siblings = visibleItems(target, item);
    movePosition.replaceChildren(...Array.from({ length: siblings.length + 1 }, (_, index) =>
      new Option(String(index + 1), String(index))
    ));
    const current = target === list ? visibleItems(list).indexOf(item) : siblings.length;
    movePosition.value = String(current);
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('.grip');
    if (!button || dragCount) return;
    const item = button.parentElement;
    const list = item.parentElement;
    pendingMove = { item, list, button };
    document.querySelector('#move-title').textContent = 'Move ' + button.dataset.label;
    const hasGroups = skills.includes(list);
    document.querySelector('#move-group-label').hidden = !hasGroups;
    if (hasGroups) {
      moveGroup.replaceChildren(...skillGroups.map(group => new Option(skillHeaders.get(group), group)));
      moveGroup.value = list.dataset.group;
    }
    updatePositions();
    moveDialog.showModal();
    (hasGroups ? moveGroup : movePosition).focus();
  });

  moveGroup.addEventListener('change', updatePositions);
  moveForm.addEventListener('submit', event => {
    if (event.submitter?.value !== 'move') return;
    const { list, item, button } = pendingMove;
    const target = skills.includes(list) ? skills.find(group => group.dataset.group === moveGroup.value) : list;
    const siblings = visibleItems(target, item);
    if (list === projects) projectSlots = ids(projects);
    target.insertBefore(item, siblings[Number(movePosition.value)] || null);
    finishMove(target, item, button.dataset.label);
    projectSlots = null;
  });
  moveDialog.addEventListener('close', () => {
    pendingMove?.button.focus({ preventScroll: true });
    pendingMove = null;
  });

  document.querySelector('#arrange').addEventListener('click', () => {
    feedback.textContent = '';
    settings.showModal();
  });
  document.querySelector('#reset-layout').addEventListener('click', () => {
    apply(published);
    changed('Layout reset to the published order.', true);
  });

  window.portfolioLayout = {
    read: readLayout,
    get revision() { return revision; },
    get interacting() { return Boolean(dragCount || pendingMove); },
    setPublished(layout, applyNow = false) {
      published = validated(layout);
      if (applyNow) apply(published);
      return published;
    },
    status(message) { feedback.textContent = message; }
  };
})();
