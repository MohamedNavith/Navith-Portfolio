(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const { profile, projects, events, skills, team } = portfolio;

  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
  const safeUrl = url => {
    const raw = String(url ?? '').trim();
    if (/^(https?:|mailto:|#|\.?\/)/i.test(raw) || /^[a-z0-9_.-]+\//i.test(raw)) return esc(raw);
    return '#';
  };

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
      ? `<img class="fields" src="${safeUrl('../' + project.featuredImage)}" width="1942" height="809" loading="lazy" alt="">`
      : '';
    const statusPill = project.status ? `<span class="status-pill">${esc(project.status)}</span>` : '';
    const taglineText = project.bannerTag || project.tag || '';
    const subCopy = (!project.bannerTag && project.tag)
      ? `<p class="project-sub">${esc(project.tag)}</p>`
      : '';
    const highlightsList = (project.highlights && project.highlights.length)
      ? `<ul class="highlights">${project.highlights.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`
      : '';
    const creditLine = project.builtBy
      ? `<p class="project-credit">${esc(project.builtBy)}</p>`
      : '';
    return `<details class="project" id="${esc(project.id)}">
      <summary>
        ${heroImg}
        <span class="emblem"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[project.icon] || paths.layers}"/></svg></span>
        <span class="label"><span>${esc(project.category)}</span>${statusPill}</span>
        <span class="project-title">${esc(project.name)}</span>
        <span class="tagline">${esc(taglineText)}</span>
        <span class="expand" aria-hidden="true"></span>
      </summary>
      <div class="project-copy">
        ${subCopy}
        <p>${esc(project.description)}</p>
        ${highlightsList}
        <div class="tags">${tags(project.stack)}</div>
        ${creditLine}
        ${studyContent}
        <div class="links">${links(project)}</div>
      </div>
    </details>`;
  }).join('');

  function filterProjects(label) {
    const activeIds = categories[label] || categories.All;
    for (const button of all('.filters button')) {
      button.setAttribute('aria-pressed', String(button.textContent === label));
    }
    for (const item of all('.project')) {
      const frame = item.closest('.project-shell');
      (frame || item).hidden = !activeIds.includes(item.id);
    }
  }

  for (const button of all('.filters button')) {
    button.addEventListener('click', () => filterProjects(button.textContent));
  }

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
  });
  $('.people').innerHTML = team.map(person => `<li><a href="${safeUrl(person.url)}">
    <img loading="lazy" width="65" height="65" src="../assets/img/${esc(person.image)}.webp" alt="">
    ${esc(person.name)}${icon('arrow')}</a></li>`).join('');
  for (const group of all('.socials')) {
    group.innerHTML = `<a href="${safeUrl(profile.github)}" aria-label="GitHub" data-cursor="GitHub">${icon('github')}</a>
      <a href="${safeUrl(profile.linkedin)}" aria-label="LinkedIn" data-cursor="LinkedIn">${icon('linkedin')}</a>`;
  }
  $('#email').href = 'mailto:' + profile.email;
  $('#email').firstChild.textContent = profile.email + ' ';

  const menu = $('.menu-toggle');
  const header = $('header');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    header.classList.toggle('menu-open', open);
  }

  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });

  function openProject(hash) {
    const project = document.getElementById(hash.slice(1));
    if (!project?.matches('.project')) return;
    if (project.hidden || project.closest('.project-shell')?.hidden) filterProjects('All');
    project.open = true;
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link?.hash) openProject(link.hash);
    if (link || !event.target.closest('header')) setMenu(false);
  });
  window.addEventListener('hashchange', () => openProject(location.hash));
  openProject(location.hash);

  const viewer = $('#viewer');
  const full = viewer.querySelector('img');
  for (const link of all('.photo')) {
    link.addEventListener('click', event => {
      if (!viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      full.alt = link.querySelector('img').alt;
      full.src = link.href;
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => full.removeAttribute('src'));

  const clock = $('#clock');
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit'
  });
  const updateClock = () => { clock.textContent = formatter.format(new Date()) + ' IST'; };
  updateClock();
  setInterval(updateClock, 10000);
})();
