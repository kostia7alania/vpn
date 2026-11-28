const icons = {
  route: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M5 8v5a5 5 0 0 0 5 5h7M10 6h5a4 4 0 0 1 4 4v2m-3-3 3 3 3-3"/>',
  device: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',
  shield: '<path d="M12 22s7-3.5 7-9V5l-7-3-7 3v8c0 5.5 7 9 7 9Z"/><path d="m9 12 2 2 4-4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4m-4 4v2"/>',
  book: '<path d="M12 6a5 5 0 0 0-4-2H3v15h5a5 5 0 0 1 4 2 5 5 0 0 1 4-2h5V4h-5a5 5 0 0 0-4 2Zm0 0v15"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 3h.01"/>',
};

export function icon(name) {
  return `<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
}

export const shellStyles = String.raw`
  :root {
    color-scheme: light;
    --bg: #eef3ee;
    --surface: #fffefa;
    --ink: #142b25;
    --muted: #4f655e;
    --line: #cddbd3;
    --accent: #096147;
    --selection: #e0f2e9;
    --deep: #102c28;
    --mint: #a4f3cf;
  }
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; color: var(--ink); background: var(--bg); font: 1rem/1.55 system-ui, sans-serif; }
  [hidden] { display: none !important; }
  a { color: var(--accent); text-underline-offset: .22em; }
  :focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
  .wrap { width: min(1160px, calc(100% - 48px)); margin-inline: auto; }
  .icon { flex: none; width: 1.2em; height: 1.2em; }
  .top { border-bottom: 1px solid var(--line); background: #f7faf6; }
  .top-inner { display: flex; align-items: center; justify-content: space-between; gap: 6px 16px; min-height: 64px; }
  .top a { display: inline-flex; align-items: center; gap: 9px; min-height: 44px; color: var(--ink); text-decoration: none; }
  .top-link { font-weight: 620; font-size: .9rem; }
  .top-link:hover { color: var(--accent); }
  .brand { font-weight: 770; letter-spacing: -.025em; }
  .brand-icon { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; color: var(--mint); background: var(--deep); }
  .button { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 8px 14px; border: 1px solid #9bb7a9; border-radius: 8px; color: var(--ink); background: var(--surface); font: inherit; font-size: .92rem; font-weight: 690; text-align: center; text-decoration: none; cursor: pointer; }
  .button:hover { background: var(--selection); }
  .primary { color: #fff; background: var(--accent); border-color: transparent; }
  .primary:hover { background: #074b37; }
  summary { min-height: 44px; padding-block: 11px; color: var(--accent); cursor: pointer; font-size: .93rem; font-weight: 630; }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  @media (max-width: 36rem) {
    .wrap { width: calc(100% - 30px); }
    .top-link .icon { display: none; }
  }
  @media (prefers-reduced-motion: no-preference) {
    html { scroll-behavior: smooth; }
    .button, .top-link { transition: background-color .18s ease, color .18s ease, border-color .18s ease; }
    details[open] > :not(summary) { animation: disclose .2s ease-out; }
    @keyframes disclose { from { opacity: .5; transform: translateY(-3px); } }
  }
`;

export function header(documentation = false) {
  return `<header class="top">
    <div class="wrap top-inner">
      <a class="brand" href="${documentation ? '../' : './'}"><span class="brand-icon">${icon('route')}</span> Настройка VPN</a>
      ${documentation
        ? `<a class="top-link" href="../">К подключению ${icon('arrow')}</a>`
        : `<a class="top-link" href="guide/">${icon('book')} Документация</a>`}
    </div>
  </header>`;
}
