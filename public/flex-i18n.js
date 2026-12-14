(() => {
  'use strict';
  const languages = [
    ['ko', '한국어', 'KO'], ['en', 'English', 'EN'], ['ja', '日本語', 'JA'],
    ['zh-CN', '简体中文', '简中'], ['zh-TW', '繁體中文', '繁中'],
    ['de', 'Deutsch', 'DE'], ['fr', 'Français', 'FR'], ['es', 'Español', 'ES'], ['ru', 'Русский', 'RU']
  ];
  const valid = new Set(languages.map(x => x[0]));
  const normalize = value => {
    const s = String(value || '').toLowerCase();
    if (/^zh/.test(s)) return /hant|tw|hk|mo/.test(s) ? 'zh-TW' : 'zh-CN';
    const base = s.split('-')[0];
    return valid.has(base) ? base : null;
  };
  let saved;
  try { saved = localStorage.getItem('flex.language'); } catch (_) {}
  const requested = new URL(location.href).searchParams.get('lang');
  const browserChoice = (navigator.languages || [navigator.language]).map(normalize).find(Boolean);
  let locale = normalize(requested) || normalize(saved) || browserChoice || 'en';
  document.documentElement.lang = locale;
  const cache = new Map([['ko', {}]]);
  const originals = new WeakMap();
  const originalAttrs = new WeakMap();
  const attrs = ['aria-label', 'placeholder', 'title', 'alt', 'data-summary', 'data-invalid'];
  let activeMap = {}, generation = 0, renderedLocale = 'ko';

  const operations = new URL('https://app.flexcentersync.com');
  const accountOrigins = new Set(['https://www.flexcentersync.com', 'https://flexcentersync.com']);
  const accountLabels = {
    ko: ['운영공간', '최고관리자', '작업자', '로그아웃'],
    en: ['Workspace', 'Owner', 'Staff', 'Log out'],
    ja: ['運用画面', '最高管理者', 'スタッフ', 'ログアウト'],
    'zh-CN': ['运营工作台', '超级管理员', '操作员', '退出登录'],
    'zh-TW': ['營運工作台', '最高管理員', '操作員', '登出'],
    de: ['Arbeitsbereich', 'Hauptadministrator', 'Mitarbeiter', 'Abmelden'],
    fr: ['Espace de travail', 'Administrateur principal', 'Opérateur', 'Se déconnecter'],
    es: ['Espacio de trabajo', 'Administrador principal', 'Operador', 'Cerrar sesión'],
    ru: ['Рабочая область', 'Главный администратор', 'Оператор', 'Выйти'],
  };

  function setupAccountHeader() {
    const login = document.querySelector('.fc-header-account > .fc-header-login');
    if (!login) return;
    const loginPath = new URL(login.href);
    login.href = new URL(loginPath.pathname + loginPath.search, operations).href;
    if (!accountOrigins.has(location.origin)) return;

    const guestLinks = [login, ...login.parentElement.querySelectorAll('a[href^="/join"]')];
    const profile = document.createElement('a');
    profile.href = new URL('/workspace/profile', operations).href;
    profile.className = 'flex-account-link';
    profile.translate = false;
    const email = document.createElement('span');
    const role = document.createElement('small');
    profile.append(email, role);

    const workspace = document.createElement('a');
    workspace.href = new URL('/workspace', operations).href;
    workspace.className = 'fc-header-login';
    workspace.translate = false;

    const signOut = document.createElement('form');
    signOut.className = 'flex-signout';
    signOut.method = 'post';
    signOut.action = new URL('/signout-with-chatgpt?home=1', operations).href;
    signOut.translate = false;
    const signOutButton = document.createElement('button');
    signOutButton.type = 'submit';
    signOut.append(signOutButton);

    profile.hidden = workspace.hidden = signOut.hidden = true;
    login.after(profile, workspace, signOut);

    let account = null;
    let checking = false;
    function render() {
      const [workspaceLabel, ownerLabel, staffLabel, signOutLabel] = accountLabels[document.documentElement.lang] || accountLabels.en;
      workspace.textContent = workspaceLabel;
      signOutButton.textContent = signOutLabel;
      email.textContent = account?.email || '';
      role.textContent = account?.role === 'owner' ? ownerLabel : account?.role === 'staff' ? staffLabel : '';
      role.hidden = !role.textContent;
      profile.hidden = workspace.hidden = signOut.hidden = !account;
      guestLinks.forEach(link => { link.hidden = checking || Boolean(account); });
    }

    async function refresh() {
      if (checking) return;
      checking = true;
      render();
      try {
        const response = await fetch(new URL('/auth/session-status', operations), {
          credentials: 'include', cache: 'no-store', signal: AbortSignal.timeout(6000),
        });
        if (!response.ok) throw new Error('Session unavailable');
        const result = await response.json();
        account = result.authenticated === true && typeof result.account?.email === 'string' && result.account.email.trim()
          ? result.account : null;
      } catch (_) {
        account = null;
      } finally {
        checking = false;
        render();
      }
    }

    document.addEventListener('flex:languagechanged', render);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) void refresh(); });
    window.addEventListener('pageshow', event => { if (event.persisted) void refresh(); });
    void refresh();
  }
  const excluded = el => !el || el.closest('script,style,svg,[data-flex-language],[translate="no"],.brand,.fc-unified-word') ||
    (el.closest('h1') && !/[가-힣]/.test(el.closest('h1').textContent));
  function setLinks() {
    document.querySelectorAll('a[href]').forEach(a => {
      const raw = a.getAttribute('href');
      if (!raw || raw.startsWith('#')) return;
      let u; try { u = new URL(raw, location.href); } catch (_) { return; }
      if (u.origin !== location.origin || !/^https?:$/.test(u.protocol)) return;
      if (/signin|signout|\/workspace|signup|privacy|terms/.test(u.pathname)) return;
      u.searchParams.set('lang', locale);
      a.setAttribute('href', u.pathname + u.search + u.hash);
    });
  }
  function translate(root = document) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) if (!excluded(walker.currentNode.parentElement)) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const raw = originals.get(node), key = raw.trim();
      if (!key) continue;
      const value = activeMap[key];
      node.nodeValue = value ? raw.replace(key, value) : raw;
    }
    const elements = root.querySelectorAll ? root.querySelectorAll('*') : [];
    for (const el of elements) {
      if (excluded(el)) continue;
      if (!originalAttrs.has(el)) {
        const saved = {};
        attrs.forEach(a => { if (el.hasAttribute(a)) saved[a] = el.getAttribute(a); });
        originalAttrs.set(el, saved);
      }
      Object.entries(originalAttrs.get(el)).forEach(([a,v]) => el.setAttribute(a, activeMap[v] || v));
    }
    document.querySelectorAll('[data-estimate] select[name="country"]').forEach(select => {
      const region = new Intl.DisplayNames([locale], {type:'region'});
      [...select.options].forEach(option => {
        if (option.value) option.textContent = region.of(option.value) + ' (' + option.value + ')';
      });
    });
    const short = languages.find(x => x[0] === locale)[2];
    document.querySelectorAll('[data-language-current]').forEach(el => el.textContent = short);
    document.querySelectorAll('[data-language-option]').forEach(el => {
      const chosen = el.dataset.languageOption === locale;
      el.setAttribute('aria-checked', String(chosen));
      el.classList.toggle('is-current', chosen);
    });
    setLinks();
  }
  async function apply(next, persist = false) {
    const thisGeneration = ++generation;
    const previous = locale;
    locale = next;
    try {
      if (!cache.has(next)) {
        const response = await fetch('/flex-locale-' + next + '.json');
        if (!response.ok) throw new Error('Language file unavailable');
        cache.set(next, await response.json());
      }
      if (thisGeneration !== generation) return;
      activeMap = cache.get(next); renderedLocale = next;
      document.documentElement.lang = next;
      translate();
      if (persist) {
        try { localStorage.setItem('flex.language', next); } catch (_) {}
        const u = new URL(location.href); u.searchParams.set('lang', next);
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      }
      document.dispatchEvent(new CustomEvent('flex:languagechanged', {detail:{locale:next}}));
    } catch (_) {
      locale = renderedLocale;
      document.documentElement.lang = renderedLocale;
      translate();
      const status = document.querySelector('[data-language-status]');
      if (status) status.textContent = 'Language could not load. Please try again.';
    }
  }
  function boot() {
    document.querySelectorAll('.fc-language').forEach(old => {
      const wrapper = document.createElement('div');
      wrapper.className = 'flex-language'; wrapper.dataset.flexLanguage = '';
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'flex-language-trigger';
      button.setAttribute('aria-label', 'Language / 언어 선택');
      button.setAttribute('aria-expanded', 'false');
      button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/></svg><span data-language-current></span>';
      const panel = document.createElement('div');
      panel.className = 'flex-language-panel'; panel.hidden = true;
      panel.setAttribute('role', 'menu'); panel.setAttribute('aria-label', 'Language');
      languages.forEach(([code,name]) => {
        const item = document.createElement('button'); item.type = 'button'; item.lang = code;
        item.textContent = name; item.dataset.languageOption = code;
        item.setAttribute('role', 'menuitemradio'); item.setAttribute('aria-checked', 'false');
        item.addEventListener('click', async () => {
          panel.hidden = true; button.setAttribute('aria-expanded', 'false');
          await apply(code, true); button.focus();
        });
        panel.append(item);
      });
      const close = () => { panel.hidden = true; button.setAttribute('aria-expanded', 'false'); };
      button.addEventListener('click', () => { panel.hidden = !panel.hidden; button.setAttribute('aria-expanded', String(!panel.hidden)); });
      wrapper.addEventListener('keydown', e => {
        if (e.key === 'Escape') { close(); button.focus(); }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault(); panel.hidden = false; button.setAttribute('aria-expanded', 'true');
          const options = [...panel.querySelectorAll('button')], current = options.indexOf(document.activeElement);
          options[(current + (e.key === 'ArrowDown' ? 1 : options.length - 1) + options.length) % options.length].focus();
        }
      });
      document.addEventListener('click', e => { if (!wrapper.contains(e.target)) close(); });
      const status = document.createElement('span'); status.dataset.languageStatus = ''; status.className = 'flex-language-status'; status.setAttribute('role','status');
      wrapper.append(button, panel, status); old.replaceWith(wrapper);
    });
    setupAccountHeader();
    apply(locale);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
