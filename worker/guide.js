import { header, icon, shellStyles } from './appearance.js';
import { guideSections } from './guide-sections.js';

const styles = String.raw`
  .guide-intro { padding-block: clamp(26px, 5vw, 54px) 22px; }
  .guide-intro h1, .article h1 { margin: 0; font-size: clamp(2.2rem, 1.65rem + 2.6vw, 3.9rem); line-height: 1.06; letter-spacing: -.055em; }
  .guide-intro p { margin: 10px 0 0; color: var(--muted); }
  .guide-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; padding-bottom: 42px; }
  .guide-card { display: flex; align-items: center; gap: 12px; min-height: 90px; padding: 13px; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); color: var(--ink); text-decoration: none; }
  .guide-card:hover { border-color: var(--action-border); background: var(--raised); }
  .guide-card strong, .guide-card small { display: block; }
  .guide-card strong { font-size: 1.02rem; line-height: 1.25; }
  .guide-card small { margin-top: 4px; color: var(--muted); font-size: .87rem; line-height: 1.35; }
  .guide-card > .icon { margin-inline-start: auto; color: var(--accent); }
  .guide-icon { display: grid; place-items: center; flex: none; width: 38px; height: 38px; border-radius: 9px; color: var(--accent); background: var(--selection); }

  .guide-layout { display: grid; grid-template-columns: minmax(0, 1fr); align-items: start; gap: 22px; padding-block: 24px 52px; }
  .contents { min-width: 0; padding: 8px; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
  .contents-title { display: none; align-items: center; gap: 8px; margin: 0; padding: 5px 9px 8px; font-size: .88rem; font-weight: 740; }
  .contents-title .icon { color: var(--accent); }
  .guide-links { display: grid; gap: 2px; }
  .guide-links a { display: flex; align-items: center; min-height: 44px; padding: 6px 9px; border: 1px solid transparent; border-radius: 7px; color: var(--muted); font-size: .89rem; line-height: 1.25; text-decoration: none; }
  .guide-links a:hover { color: var(--accent); background: var(--raised); }
  .guide-links a[aria-current=page] { border-color: var(--action-border); color: var(--accent); background: var(--selection); font-weight: 680; }
  .guide-toggle { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; min-height: 44px; padding: 8px 9px; border: 0; border-radius: 7px; color: var(--ink); background: var(--raised); font: inherit; font-weight: 680; cursor: pointer; }
  .guide-toggle .icon { color: var(--accent); transform: rotate(90deg); }
  .guide-toggle[aria-expanded=true] .icon { transform: rotate(-90deg); }
  .guide-toggle:not([hidden])[aria-expanded=false] + .guide-links { display: none; }
  .guide-toggle[aria-expanded=true] + .guide-links { margin-top: 6px; }

  .article { min-width: 0; }
  .article-header { padding-bottom: 18px; border-bottom: 1px solid var(--line); }
  .article-header a { display: inline-flex; align-items: center; gap: 7px; min-height: 44px; margin-bottom: 8px; font-size: .9rem; }
  .article-header a .icon { transform: rotate(180deg); }
  .article-body { max-width: 76ch; padding-top: 8px; }
  .article-body h2 { margin: 22px 0 8px; font-size: 1.16rem; line-height: 1.3; letter-spacing: -.02em; }
  .article-body p, .article-body ol, .article-body ul, .article-body dl { margin-block: 8px 13px; }
  .article-body ol, .article-body ul { padding-inline-start: 1.4em; }
  .article-body li + li { margin-top: 7px; }
  .article-body dt { margin-top: 10px; font-weight: 690; }
  .article-body dd { margin-inline-start: 0; }
  .article-body a { overflow-wrap: anywhere; }
  [id] { scroll-margin-top: 18px; }
  .small { color: var(--muted); font-size: .86rem; }
  .callout { padding: 10px 13px; border-left: 2px solid #85c6b7; background: var(--selection); border-radius: 0 7px 7px 0; }
  .article-body details { margin-block: 8px; padding-inline: 12px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); }
  .article-body details[open] { padding-bottom: 5px; }
  .platform-guide summary { color: var(--ink); }
  .platform-guide summary:hover { color: var(--accent); }
  code, pre { font: .9em/1.55 ui-monospace, monospace; overflow-wrap: anywhere; }
  pre { padding: 12px; white-space: pre-wrap; background: var(--surface); border: 1px solid var(--line); border-radius: 8px; }
  .article-body label { display: block; margin: 12px 0 5px; font-weight: 650; }
  textarea { display: block; width: 100%; max-width: 32rem; padding: 9px; border: 1px solid var(--action-border); border-radius: 8px; background: var(--raised); color: var(--ink); resize: vertical; }
  #lan-download { margin-top: 9px; }
  #lan-status { min-height: 1.6em; }

  @media (min-width: 39rem) {
    .guide-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .guide-card { padding: 16px; }
  }
  @media (min-width: 54rem) {
    .guide-layout { grid-template-columns: 224px minmax(0, 1fr); gap: 32px; padding-block: 35px 62px; }
    .contents { position: sticky; top: 18px; padding: 12px; }
    .contents-title { display: flex; }
    .guide-toggle { display: none; }
    .guide-toggle:not([hidden])[aria-expanded=false] + .guide-links { display: grid; }
    .guide-toggle[aria-expanded=true] + .guide-links { margin-top: 0; }
  }
  @media (prefers-reduced-motion: no-preference) {
    .guide-card, .guide-links a { transition: background-color .18s ease, border-color .18s ease, color .18s ease; }
    .guide-toggle .icon { transition: transform .18s ease; }
  }
`;

function frame(title, base, content, { head = '', script = '' } = {}) {
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <meta name="referrer" content="no-referrer">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#101418">
  <title>${title}</title>
  <style>${shellStyles}${styles}</style>
  ${head}
</head>
<body>
  ${header('guide', base)}
  ${content}
  ${script}
</body>
</html>`;
}

const legacy = {};
for (const { slug, body } of guideSections) {
  legacy[slug] = slug + '/';
  for (const [, id] of body.matchAll(/\bid="([a-z0-9-]+)"/g)) {
    legacy[id] = slug + '/#' + id;
  }
}

const legacyScript = `<script>
  (() => {
    const anchors = ${JSON.stringify(legacy)};
    function openArticle() {
      const target = anchors[location.hash.slice(1)];
      if (typeof target === 'string') location.replace(target);
    }
    openArticle();
    window.addEventListener('hashchange', openArticle);
  })();
  </script>`;

function card({ slug, title, symbol, description }) {
  return `<a class="guide-card" id="${slug}" href="${slug}/">
        <span class="guide-icon">${icon(symbol)}</span>
        <span><strong>${title}</strong><small>${description}</small></span>
        ${icon('arrow')}
      </a>`;
}

const index = frame('Документация по VPN', '../', `<main class="wrap">
    <header class="guide-intro">
      <h1>Документация по VPN</h1>
      <p>Настройка подключения, маршрутизация и проверка защиты.</p>
    </header>
    <nav class="guide-grid" aria-label="Оглавление">
      ${guideSections.map(card).join('\n      ')}
      <a class="guide-card" href="../help/">
        <span class="guide-icon">${icon('help')}</span>
        <span><strong>Помощь и форум</strong><small>Решение проблем, поиск и промпты.</small></span>
        ${icon('arrow')}
      </a>
    </nav>
  </main>`, { head: legacyScript });

const articleScript = String.raw`
      const byId = id => document.getElementById(id);
      const toggle = byId('guide-toggle');
      toggle.hidden = false;
      toggle.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') === 'false' ? 'true' : 'false');
      });

      function openLinkedDetails() {
        const target = byId(location.hash.slice(1));
        if (target instanceof HTMLDetailsElement) target.open = true;
      }
      openLinkedDetails();
      window.addEventListener('hashchange', openLinkedDetails);
`;

const lanScript = String.raw`
      if (typeof URL.createObjectURL !== 'function') return;
      const input = byId('lan-addresses');
      const status = byId('lan-status');
      const privateIPv4 = address => {
        if (!/^(?:0|[1-9]\d{0,2})(?:\.(?:0|[1-9]\d{0,2})){3}$/.test(address)) return false;
        const octets = address.split('.').map(Number);
        const [first, second] = octets;
        return octets.every(octet => octet <= 255) &&
          (first === 10 || (first === 172 && second >= 16 && second <= 31) || (first === 192 && second === 168));
      };

      byId('lan-tools').hidden = false;
      byId('lan-download').addEventListener('click', () => {
        const addresses = [...new Set(input.value.trim().split(/\s+/))];
        if (!addresses.every(privateIPv4)) {
          input.setAttribute('aria-invalid', 'true');
          status.textContent = 'Введите точные частные IPv4, например 192.168.1.50.';
          input.focus();
          return;
        }
        input.removeAttribute('aria-invalid');
        const entries = addresses.map(ip => ({ hostname: ip, ips: [ip], ip }));
        const url = URL.createObjectURL(new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' }));
        const link = document.createElement('a');
        link.href = url;
        link.download = 'amnezia-lan-ips.json';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        status.textContent = 'Список подготовлен. Импортируйте его и проверьте локальный доступ.';
      });
`;

function article({ slug, title, body }) {
  const navigation = guideSections.map(section =>
    `<a href="../${section.slug}/"${slug === section.slug ? ' aria-current="page"' : ''}>${section.title}</a>`
  ).join('\n          ');
  const content = `<main class="wrap guide-layout">
    <aside class="contents">
      <nav aria-label="Разделы документации">
        <p class="contents-title">${icon('list')} Оглавление</p>
        <button class="guide-toggle" id="guide-toggle" type="button" aria-controls="guide-links" aria-expanded="false" hidden>
          Оглавление ${icon('arrow')}
        </button>
        <div class="guide-links" id="guide-links">
          ${navigation}
        </div>
      </nav>
    </aside>
    <article class="article" id="${slug}" aria-labelledby="article-title">
      <header class="article-header">
        <a href="../">${icon('arrow')} Документация</a>
        <h1 id="article-title">${title}</h1>
      </header>
      <div class="article-body">${body}
      </div>
    </article>
  </main>`;
  const script = `<script>
    (() => {${articleScript}${slug === 'lan' ? lanScript : ''}    })();
  </script>`;
  return frame(title + ' · Документация VPN', '../../', content, { script });
}

export const guidePages = [
  ['/guide/', index],
  ...guideSections.map(section => ['/guide/' + section.slug + '/', article(section)]),
];
