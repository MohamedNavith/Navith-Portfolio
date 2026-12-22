(() => {
  const owner = 'MohamedNavith';
  const repository = 'Navith-Portfolio';
  const branch = 'drag-and-drop';
  const path = 'Drag%20And%20Drop/portfolio-order.json';
  const contentUrl = 'https://api.github.com/repos/' + owner + '/' + repository + '/contents/' + path;
  const rawUrl = 'https://raw.githubusercontent.com/' + owner + '/' + repository + '/' + branch + '/' + path;
  const repositoryFile = contentUrl + '?ref=' + branch;
  const layout = window.portfolioLayout;
  const credentials = document.querySelector('#owner-credentials');
  const tokenInput = document.querySelector('#owner-token');
  const remember = document.querySelector('#remember-token');
  const signIn = document.querySelector('#owner-sign-in');
  const signOut = document.querySelector('#owner-sign-out');
  const save = document.querySelector('#save-layout');
  const mode = document.querySelector('#layout-mode');
  const storageKey = 'navith-portfolio/drag-and-drop/owner-token';
  const canRemember = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  remember.closest('label').hidden = !canRemember;

  let session;
  let busy = false;
  const loadStarted = layout.revision;

  function storedToken(value) {
    if (!canRemember) return null;
    try {
      if (value === undefined) return localStorage.getItem(storageKey);
      if (value) localStorage.setItem(storageKey, value);
      else localStorage.removeItem(storageKey);
    } catch {
      // Restricted browser storage still allows a tab-only session.
    }
    return null;
  }

  function updateControls() {
    mode.textContent = session
      ? 'Owner mode. Move items, then save to publish the new layout.'
      : 'Drag sections here or use the grips on the page to move items. Visitor changes reset on refresh.';
    signIn.hidden = Boolean(session);
    save.hidden = signOut.hidden = !session;
    tokenInput.disabled = busy;
    signIn.disabled = busy;
    signOut.disabled = busy;
    credentials.querySelector('button').disabled = busy;
    save.disabled = busy || !session || JSON.stringify(layout.read()) === session.published;
  }

  async function github(url, token, options) {
    const response = await fetch(url, {
      ...options,
      cache: 'no-store',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: 'Bearer ' + token,
        'X-GitHub-Api-Version': '2022-11-28',
        ...(options?.body ? { 'Content-Type': 'application/json' } : {})
      }
    });
    if (!response.ok) {
      const error = new Error('GitHub request failed.');
      error.status = response.status;
      throw error;
    }
    return response.json();
  }

  function decode(content) {
    return new TextDecoder().decode(Uint8Array.from(atob(content), char => char.charCodeAt(0)));
  }

  function encode(value) {
    const bytes = new TextEncoder().encode(JSON.stringify(value, null, 2) + '\n');
    return btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''));
  }

  async function logIn(token, keepOnDevice) {
    if (!token.startsWith('github_pat_')) {
      layout.status('Enter a GitHub fine-grained personal access token.');
      tokenInput.focus();
      return;
    }
    busy = true;
    updateControls();
    layout.status('Checking GitHub access…');
    try {
      const account = await github('https://api.github.com/user', token);
      if (account.login?.toLowerCase() !== owner.toLowerCase()) {
        layout.status('Sign in with a token from the ' + owner + ' account.');
        return;
      }
      const file = await github(repositoryFile, token);
      const current = JSON.parse(decode(file.content));
      const apply = layout.revision === loadStarted && !layout.interacting;
      const published = layout.setPublished(current, apply);
      session = { token, sha: file.sha, published: JSON.stringify(published) };
      storedToken(keepOnDevice ? token : null);
      credentials.hidden = true;
      tokenInput.value = '';
      layout.status('Signed in as ' + owner + '.');
      requestAnimationFrame(() => (save.disabled ? signOut : save).focus());
    } catch (error) {
      storedToken(null);
      const message = error.status === 401
        ? 'GitHub rejected this token. Check that it is current.'
        : 'Could not open the layout through GitHub. Check that the token can access Navith-Portfolio.';
      layout.status(message);
    } finally {
      busy = false;
      updateControls();
    }
  }

  signIn.addEventListener('click', () => {
    credentials.hidden = !credentials.hidden;
    signIn.setAttribute('aria-expanded', String(!credentials.hidden));
    if (!credentials.hidden) tokenInput.focus();
  });

  credentials.addEventListener('submit', event => {
    event.preventDefault();
    if (!busy) logIn(tokenInput.value.trim(), remember.checked);
  });

  signOut.addEventListener('click', () => {
    session = null;
    storedToken(null);
    signIn.setAttribute('aria-expanded', 'false');
    layout.status('Signed out. This page’s current order is temporary.');
    updateControls();
    signIn.focus();
  });

  save.addEventListener('click', async () => {
    if (busy || !session || save.disabled) return;
    const draft = layout.read();
    busy = true;
    updateControls();
    layout.status('Saving to GitHub…');
    try {
      const result = await github(contentUrl, session.token, {
        method: 'PUT',
        body: JSON.stringify({
          message: 'Update interactive portfolio layout',
          content: encode(draft),
          sha: session.sha,
          branch
        })
      });
      session.sha = result.content.sha;
      session.published = JSON.stringify(layout.setPublished(draft));
      layout.status('Layout published. Visitors will see this order when they reload.');
    } catch (error) {
      if (error.status === 409 || error.status === 422) {
        layout.status('GitHub rejected this revision. Sign out and sign in again to review the latest order. Your draft is still on this page.');
      } else if (error.status === 401 || error.status === 403) {
        layout.status('GitHub denied the save. Check that the token is current and has Contents read and write access.');
      } else {
        layout.status('Could not confirm the save. Check your connection and try again.');
      }
    } finally {
      busy = false;
      updateControls();
    }
  });

  document.addEventListener('portfolio:layout-changed', updateControls);

  async function loadPublicLayout() {
    const localHost = ['localhost', '127.0.0.1', ''].includes(location.hostname);
    const localFile = new URL('portfolio-order.json', location.href);
    const urls = localHost ? [localFile] : [rawUrl + '?layout=' + Date.now(), localFile];
    for (const url of urls) {
      try {
        const response = await fetch(url, {
          cache: 'no-store',
          signal: AbortSignal.timeout(4000)
        });
        if (!response.ok) continue;
        const current = await response.json();
        if (session || busy) return;
        const apply = layout.revision === loadStarted && !layout.interacting;
        layout.setPublished(current, apply);
        if (apply && location.hash) {
          document.getElementById(location.hash.slice(1))?.scrollIntoView();
        }
        return;
      } catch {
        // The standard order stays usable if the published config is unavailable.
      }
    }
  }

  updateControls();
  loadPublicLayout();
  const remembered = storedToken();
  if (remembered) {
    remember.checked = true;
    logIn(remembered, true);
  }
})();
