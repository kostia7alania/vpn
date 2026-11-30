import { header, icon, shellStyles } from './appearance.js';
import { guidePages } from './guide.js';
import help from './help.js';

const staticPages = new Map([...guidePages, ['/help/', help]]);
export const publicPaths = [...staticPages.keys()];

const releases = 'https://github.com/amnezia-vpn/amnezia-client/releases/latest';
const mirror = 'https://storage.googleapis.com/amnezia/amnezia.org?m-path=/ru/downloads';
const ipCheck = 'https://ipinfo.io/what-is-my-ip';

const profiles = [
  { id: 'auto', secret: 'VPN_AUTO', title: 'Авто', description: 'Сайты из списка сервера открываются с российского IP. Остальные идут через Сингапур или Таиланд.' },
  { id: 'cascade_sg', secret: 'VPN_CASCADE_SG', title: 'Россия → Сингапур', description: 'Для сайтов вне списка сервера выход всегда через Сингапур.' },
  { id: 'thai', secret: 'VPN_THAI', title: 'Россия → Таиланд', description: 'Для сайтов вне списка сервера выход всегда через Таиланд.' },
  { id: 'direct_sg', secret: 'VPN_DIRECT_SG', title: 'Сингапур напрямую', description: 'VPN подключается сразу к серверу в Сингапуре.' },
  { id: 'russia', secret: 'VPN_RUSSIA', title: 'Россия', description: 'Весь трафик профиля выходит с российского IP.' },
  { id: 'hysteria', secret: 'VPN_HYSTERIA', title: 'Сингапур напрямую', protocol: 'Hysteria 2', description: 'Запасной профиль для отдельного клиента с проверкой отпечатка сертификата.' },
];

const platforms = {
  windows: { name: 'Windows', app: 'AmneziaVPN', download: releases, label: 'Установщики Windows', requirement: 'Windows 10/11, x64.' },
  macos: { name: 'macOS', app: 'AmneziaVPN', download: releases, label: 'Установщик macOS', requirement: 'macOS 14+ по инструкции Amnezia. Для macOS 13 проверьте примечания к релизу.' },
  android: { name: 'Android', app: 'AmneziaVPN', download: 'https://play.google.com/store/apps/details?id=org.amnezia.vpn', label: 'AmneziaVPN в Google Play', requirement: 'Android 9+. Для Android 9–10 выбирайте отдельный APK.' },
  ios: {
    name: 'iPhone / iPad', app: 'DefaultVPN', label: 'DefaultVPN в App Store',
    download: 'https://apps.apple.com/app/defaultvpn/id6744725017',
    ruDownload: 'https://apps.apple.com/ru/app/defaultvpn/id6744725017',
    requirement: 'iOS или iPadOS 16+. Можно использовать и актуальную AmneziaVPN, если она доступна в вашем App Store.',
  },
  linux: { name: 'Linux', app: 'AmneziaVPN', download: releases, label: 'Установщик Linux', requirement: 'Linux x86-64. Сверьте дистрибутив с инструкцией Amnezia.' },
};

const PAGE = String.raw`<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <meta name="referrer" content="no-referrer">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#101418">
  <title>Подключение к VPN</title>
  <style>
${shellStyles}
    h1, h2, h3, p { margin: 0; }
    .hero { display: grid; gap: 22px; align-items: center; padding-block: 26px; }
    .hero h1 { max-width: 11ch; font-size: clamp(2.6rem, 2.15rem + 3.3vw, 4.9rem); line-height: 1.01; letter-spacing: -.063em; font-weight: 760; }
    .hero p { max-width: 34ch; margin-top: 12px; color: var(--muted); }
    .hero .button { margin-top: 17px; }
    .route-map {
      position: relative;
      isolation: isolate;
      margin: 0;
      padding: clamp(16px, 3vw, 28px);
      border-radius: 19px;
      border: 1px solid #345a57;
      color: #e9fcf2;
      background: var(--deep);
      overflow: hidden;
    }
    .route-map::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      background:
        radial-gradient(ellipse at 50% 75%, #34645b 0%, transparent 65%),
        linear-gradient(#70babb1a 1px, transparent 1px) 0 0 / 21px 21px,
        linear-gradient(90deg, #70babb1a 1px, transparent 1px) 0 0 / 21px 21px;
    }
    .route-map::after {
      content: "";
      position: absolute;
      z-index: -1;
      inset: 14% 0 -27%;
      background: repeating-radial-gradient(ellipse at center, transparent 0 16px, #a6ecc918 17px, transparent 18px 29px);
      mask-image: linear-gradient(transparent, #000 30%, #000 70%, transparent);
    }
    .route-map figcaption { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 4px 12px; font-size: .84rem; font-weight: 680; }
    #route-caption { color: #b5dfcc; font-weight: 550; }
    .route-flow { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .6fr) minmax(0, 1fr) minmax(0, .6fr) minmax(0, 1fr); align-items: start; margin-top: 18px; }
    .route-node { display: grid; justify-items: center; gap: 8px; text-align: center; font-size: .79rem; font-weight: 610; line-height: 1.25; }
    .route-symbol { display: grid; place-items: center; width: clamp(43px, 5vw, 68px); aspect-ratio: 1; border: 1px solid #72aa94; border-radius: 15px; color: var(--accent); background: #173933; }
    .route-symbol > span { display: grid; place-items: center; width: 100%; height: 100%; }
    .route-symbol .icon { width: 54%; height: 54%; }
    .route-node:nth-child(3) .route-symbol { color: var(--deep); border-color: var(--accent); background: var(--accent); box-shadow: 0 0 28px #a4f3cf40; }
    .route-wire { position: relative; align-self: start; margin-top: calc(clamp(43px, 5vw, 68px) / 2); border-top: 1px solid #8ed6b7; }
    .route-wire::after { content: ""; position: absolute; right: 0; top: -4px; width: 7px; height: 7px; border-top: 1px solid #8ed6b7; border-right: 1px solid #8ed6b7; transform: rotate(45deg); }
    .route-map[data-route=strict] .route-wire:nth-child(4) { border-top-style: dashed; opacity: .56; }
    .route-map[data-route=strict] .route-node:last-child .route-symbol { color: #f7d1ad; border-color: #b58260; }

    .setup { display: grid; grid-template-columns: minmax(0, 1fr); scroll-margin-top: 18px; border: 1px solid var(--line); border-radius: 16px; background: var(--surface); box-shadow: 0 14px 32px #0004; }
    .step { min-width: 0; padding: clamp(16px, 2.35vw, 27px); }
    .step + .step { border-top: 1px solid var(--line); }
    .step:last-child { border-radius: 0 0 15px 15px; background: var(--raised); }
    .step-title { display: flex; align-items: center; gap: 8px; margin-bottom: 16px; color: var(--ink); font-size: 1.12rem; font-weight: 740; letter-spacing: -.021em; }
    .step-title .icon { margin-inline-start: auto; color: var(--accent); }
    #action-title { scroll-margin-top: 16px; }
    .step-number { display: grid; place-items: center; flex: none; width: 27px; height: 27px; border-radius: 7px; color: var(--accent); background: var(--selection); font-size: .82rem; font-variant-numeric: tabular-nums; }
    fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
    fieldset + fieldset { margin-top: 12px; }
    legend, .field-label { margin: 0 0 5px; padding: 0; font-size: .84rem; font-weight: 640; color: var(--muted); }
    .choices { display: grid; gap: 4px; }
    .device-choices { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .choice { display: flex; align-items: center; gap: 9px; min-height: 44px; padding: 6px 9px; border: 1px solid transparent; border-radius: 8px; cursor: pointer; font-size: .92rem; line-height: 1.25; }
    .choice:hover { background: #1e2e33; }
    .choice:has(input:checked) { border-color: #6da095; background: var(--selection); color: var(--accent); font-weight: 655; }
    input[type=radio] { flex: none; width: 16px; height: 16px; margin: 0; accent-color: var(--accent); }
    .action > h3 { font-size: 1.26rem; letter-spacing: -.025em; }
    .action > p, .install-note, .profile p, details p { margin-block: 6px 10px; color: var(--muted); font-size: .93rem; }
    .action .next-choice { padding: 10px 12px; border-inline-start: 2px solid #80baad; background: #21363a; }
    .steps { display: grid; gap: 12px; margin: 0; padding-inline-start: 1.4em; }
    .steps li::marker { color: var(--accent); font-size: .83em; font-weight: 740; }
    .action .steps { margin-block: 7px 13px; }
    .connection > li:not([hidden]) ~ li { padding-top: 11px; border-top: 1px solid var(--line); }
    .connection > li > strong { display: block; margin-bottom: 7px; }
    .connection .profile h3 { font-size: 1.08rem; line-height: 1.3; letter-spacing: -.025em; }
    .connection .button + details { margin-top: 2px; }
    .profile { min-width: 0; }
    .protocol { display: inline-block; margin-left: .5em; padding: 2px 6px; border: 1px solid var(--line); border-radius: 5px; color: var(--muted); background: var(--surface); font-size: .71rem; font-weight: 650; letter-spacing: 0; white-space: nowrap; }
    .profile-controls { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 12px; }
    .copy-status { color: var(--accent); font-size: .86rem; }
    .key textarea, select { display: block; width: 100%; padding: 9px; border: 1px solid var(--action-border); border-radius: 7px; background: var(--surface); color: var(--ink); }
    .key textarea { margin-block: 1px 8px; resize: vertical; font: .83rem/1.45 ui-monospace, monospace; }
    select { min-height: 44px; margin-bottom: 11px; font: inherit; }
    .separated { margin-top: 10px; border-top: 1px solid var(--line); }
    .routes { margin-block: 2px 14px; font-size: .92rem; }
    .routes dt { margin-top: 8px; font-weight: 680; }
    .routes dd { margin: 1px 0 0; color: var(--muted); }
    .help { display: flex; flex-wrap: wrap; gap: 2px 20px; margin-block: 8px 14px; }
    .help a, .jump { display: inline-flex; align-items: center; gap: 7px; min-height: 44px; font-size: .89rem; font-weight: 620; }
    .jump { margin-top: 3px; }
    .footer { padding-block: 15px 24px; border-top: 1px solid var(--line); color: var(--muted); font-size: .8rem; }
    .build { display: flex; flex-wrap: wrap; gap: 4px 12px; }
    .fallback h2 { margin-block: 12px; }
    .fallback .profile { padding: 12px 0; border-top: 1px solid var(--line); }
    @media (min-width: 54rem) {
      .hero { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: 36px; padding-block: 34px 28px; }
      .route-flow { margin-block: 37px 23px; }
      .setup { grid-template-columns: minmax(0, .82fr) minmax(0, 1.13fr) minmax(0, 1.9fr); }
      .step + .step { border-top: 0; border-left: 1px solid var(--line); }
      .step:last-child { border-radius: 0 15px 15px 0; }
      .device-choices { grid-template-columns: minmax(0, 1fr); }
      .jump { display: none; }
    }
    @media (min-width: 23rem) and (max-width: 53.999rem) {
      .region-choices { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); }
    }
    @media (max-width: 36rem) {
      .hero { gap: 15px; padding-block: 22px 16px; }
      .hero h1 { max-width: none; }
      .hero p { margin-top: 7px; }
      .step-title { margin-bottom: 9px; }
    }
    @media (prefers-reduced-motion: no-preference) {
      .choice { transition: background-color .19s ease, color .19s ease, border-color .19s ease; }
      .route-symbol, .route-wire { transition: background-color .24s ease, border-color .24s ease, color .24s ease, opacity .24s ease; }
    }
  </style>
</head>
<body>
  ${header()}
  <main class="wrap">
    <div class="hero">
      <div>
        <h1>Подключите VPN</h1>
        <p>Установите клиент, выберите профиль и проверьте соединение.</p>
        <a class="button primary" id="start-link" href="#profile-bank">Начать настройку ${icon('arrow')}</a>
      </div>
      <figure class="route-map" id="route-map" data-route="connect">
        <figcaption>Схема маршрута <span id="route-caption">При подключении</span></figcaption>
        <div class="route-flow">
          <div class="route-node"><span class="route-symbol">${icon('device')}</span><span>Устройство</span></div>
          <span class="route-wire" aria-hidden="true"></span>
          <div class="route-node">
            <span class="route-symbol">
              <span id="route-tunnel">${icon('shield')}</span>
              <span id="route-provider" hidden>${icon('route')}</span>
            </span>
            <span id="route-middle">VPN</span>
          </div>
          <span class="route-wire" aria-hidden="true"></span>
          <div class="route-node">
            <span class="route-symbol">
              <span id="route-open">${icon('globe')}</span>
              <span id="route-closed" hidden>${icon('lock')}</span>
            </span>
            <span id="route-end">Интернет</span>
          </div>
        </div>
      </figure>
    </div>

    <div class="setup" id="start" tabindex="-1" hidden>
      <section class="step" aria-labelledby="device-title">
        <h2 class="step-title" id="device-title"><span class="step-number">1</span> Устройство ${icon('device')}</h2>
        <fieldset>
          <legend class="sr-only">Устройство</legend>
          <div class="choices device-choices">__PLATFORM_CHOICES__</div>
        </fieldset>
      </section>

      <section class="step" aria-labelledby="situation-title">
        <h2 class="step-title" id="situation-title"><span class="step-number">2</span> Сценарий ${icon('route')}</h2>
        <fieldset>
          <legend>Где вы?</legend>
          <div class="choices region-choices">
            <label class="choice"><input type="radio" name="region" value="ru"> Я в РФ</label>
            <label class="choice"><input type="radio" name="region" value="abroad"> Я за границей</label>
          </div>
        </fieldset>
        <fieldset>
          <legend>Что нужно сделать?</legend>
          <div class="choices">
            <label class="choice"><input type="radio" name="scenario" value="connect" checked> Подключиться к VPN</label>
            <label class="choice"><input type="radio" name="scenario" value="direct"> Прямой выход для RU-сервисов</label>
            <label class="choice"><input type="radio" name="scenario" value="strict"> Запретить выход без VPN</label>
          </div>
        </fieldset>
        <a class="jump" href="#action-title">К инструкции ${icon('arrow')}</a>
      </section>

      <section class="step" aria-labelledby="action-title">
        <h2 class="step-title" id="action-title" tabindex="-1"><span class="step-number">3</span> Что делать ${icon('list')}</h2>
        <p id="selection-status" class="sr-only" role="status"></p>
        <p id="choose-platform">Выберите устройство, чтобы открыть инструкцию.</p>
        <div class="action" id="connect" hidden>
          <ol class="steps connection" id="connect-steps">
            <li id="vless-client">
              <strong>Установите <span id="client-name"></span></strong>
              <a class="button" id="client-link" target="_blank" rel="noopener noreferrer">${icon('download')} <span></span></a>
              <details>
                <summary>Требования и другие загрузки</summary>
                <p id="client-requirement"></p>
                <p id="installer-alternatives"></p>
                <p><a href="guide/clients/">Совместимость и инструкции по установке</a></p>
              </details>
            </li>
            <li id="hysteria-client" hidden>
              <strong>Используйте отдельный клиент Hysteria 2</strong>
              <p class="install-note">Для Windows, macOS и Linux. Нужна проверка отпечатка сертификата из ключа.</p>
              <a class="button" href="guide/clients/#hysteria">Установка и импорт Hysteria 2</a>
            </li>
            <li id="connect-profile-step" hidden>
              <div id="selected-profile"></div>
              <p class="install-note" id="import-hint"></p>
            </li>
            <li id="connect-check-step" hidden>
              <strong>Проверьте подключение</strong>
              <p class="install-note" id="ip-hint"></p>
              <a class="button" href="${ipCheck}" target="_blank" rel="noopener noreferrer">${icon('check')} Проверить IP</a>
            </li>
          </ol>
          <p class="next-choice" id="choose-region">Выберите регион для ключа подключения.</p>
          <details class="separated" id="profiles">
            <summary>Другие профили</summary>
            <label class="field-label" for="profile-choice">Выберите профиль</label>
            <select id="profile-choice">__PROFILE_CHOICES__</select>
            <p id="profile-alternative-note"></p>
          </details>
        </div>

        <div class="action" id="direct" hidden>
          <h3>Выход через своего провайдера</h3>
          <p id="direct-intro"></p>
          <ol class="steps" id="direct-steps">
            <li>Добавьте только согласованные сервисы.</li>
            <li>Проверьте прямой выход для исключения и VPN для обычного сайта.</li>
          </ol>
          <a class="button primary" id="direct-link" href="guide/direct/">${icon('route')} Настроить прямой выход</a>
          <button class="button primary" id="select-russia" type="button" hidden>Выбрать профиль «Россия»</button>
          <details class="separated" id="how">
            <summary>Чем отличаются три маршрута?</summary>
            <dl class="routes">
              <dt>Через своего провайдера</dt><dd>Согласованный сервис видит IP вашей сети.</dd>
              <dt>Через российский сервер «Авто»</dt><dd>Сервисы из списка «Авто» видят IP сервера, даже если вы подключились из РФ.</dd>
              <dt>К устройству в локальной сети</dt><dd>Отдельное исключение для нужного принтера, NAS или АТС. <a href="guide/lan/#windows-sip">SIP-телефония в Windows 11</a></dd>
            </dl>
          </details>
        </div>

        <div class="action" id="strict" hidden>
          <h3>Блокировка выхода без VPN</h3>
          <p id="strict-intro"></p>
          <a class="button primary" id="strict-link" href="guide/strict/">${icon('shield')} Как включить защиту</a>
          <details class="separated">
            <summary>Как проверить защиту?</summary>
            <p id="strict-desktop-note" hidden>Штатный KillSwitch Amnezia снимает блокировку при ручном отключении.</p>
            <p>На устройстве или шлюзе проверьте ручное отключение, обрыв VPN и перезапуск. В каждом случае обычный интернет должен блокироваться, а согласованные исключения работать по своим правилам.</p>
            <p><a href="guide/verify/">Проверка маршрутов, DNS и IPv6</a></p>
          </details>
        </div>
      </section>
    </div>

    <section class="fallback" id="profile-bank" aria-labelledby="fallback-title">
      <h2 id="fallback-title">Профили подключения</h2>
      <p>В РФ начните с «Авто», за границей с VLESS-профиля «Сингапур напрямую». <a href="guide/clients/">Установите клиент для своего устройства</a>, откройте ключ и добавьте его в приложении.</p>
__PROFILE_CARDS__
    </section>

    <nav class="help" aria-label="Другие инструкции">
      <a href="help/">${icon('help')} Помощь с подключением</a>
      <a id="lan" href="guide/lan/">${icon('device')} Локальные устройства</a>
      <a href="help/#forum">${icon('chat')} Форум</a>
    </nav>
  </main>
  <footer class="wrap footer">__BUILD_LABEL__</footer>

  <script type="application/json" id="platform-data">__PLATFORM_DATA__</script>
  <script>
    (() => {
      const platforms = JSON.parse(document.getElementById('platform-data').textContent);
      const byId = id => document.getElementById(id);
      const select = byId('profile-choice');
      const profileBank = byId('profile-bank');
      const selectedProfile = byId('selected-profile');
      const start = byId('start');
      const cards = new Map(Array.from(profileBank.querySelectorAll('[data-profile]'), card => [card.dataset.profile, card]));
      const scenarios = ['connect', 'direct', 'strict'];
      const defaultProfile = { ru: 'auto', abroad: 'direct_sg' };
      const amneziaImport = 'В приложении нажмите «+», вставьте ключ и подключитесь.';
      const strictHints = {
        windows: 'Настройте исходящие правила Windows Firewall или защищённый шлюз.',
        macos: 'Настройте защищённый шлюз или исходящий фильтр PF.',
        linux: 'Настройте постоянный фильтр nftables или защищённый шлюз.',
        android: 'Включите «Постоянная VPN» и «Блокировать соединения без VPN».',
        ios: 'Используйте защищённый шлюз. Для Always On VPN нужен управляемый IKEv2.',
      };
      const directHints = {
        windows: 'Для VLESS проверьте маршруты на своей версии AmneziaVPN. Для списка по доменам используйте шлюз.',
        macos: 'Для VLESS проверьте маршруты на своей версии AmneziaVPN. Для списка по доменам используйте шлюз.',
        linux: 'Для VLESS проверьте маршруты на своей версии AmneziaVPN. Для списка по доменам используйте шлюз.',
        android: 'Исключение приложения в AmneziaVPN меняет маршрут всего приложения. Для списка по доменам используйте шлюз.',
        ios: 'В DefaultVPN нет раздельного туннелирования. Используйте шлюз или проверьте адресные исключения в актуальной AmneziaVPN.',
      };
      let profileOverride = '';
      let updateId = 0;
      const motion = matchMedia('(prefers-reduced-motion: no-preference)');
      let outputAnimation;

      function checked(name) {
        return start.querySelector('input[name=' + name + ']:checked')?.value;
      }

      function resetCopyFeedback() {
        updateId += 1;
        for (const card of cards.values()) {
          card.querySelector('.copy-status').textContent = '';
          card.querySelector('.key').open = false;
        }
      }

      function renderRoute(scenario, region) {
        const direct = scenario === 'direct';
        const strict = scenario === 'strict';
        byId('route-map').dataset.route = scenario;
        byId('route-caption').textContent = strict ? 'После настройки защиты' : direct ? 'Прямой маршрут' : 'При подключении';
        byId('route-middle').textContent = strict ? 'Без VPN' : direct ? 'Провайдер' : 'VPN';
        byId('route-end').textContent = strict ? 'Выход закрыт' : direct && region === 'ru' ? 'Сервисы из списка' : 'Интернет';
        byId('route-tunnel').hidden = direct;
        byId('route-provider').hidden = !direct;
        byId('route-open').hidden = strict;
        byId('route-closed').hidden = !strict;
      }

      function render({ announce = false } = {}) {
        const platform = checked('platform');
        const region = checked('region');
        const scenario = checked('scenario');
        const desktop = platform && platform !== 'ios' && platform !== 'android';
        const hysteriaOption = select.querySelector('option[value=hysteria]');
        hysteriaOption.disabled = !desktop;
        if (profileOverride === 'hysteria' && !desktop) profileOverride = '';
        const profile = profileOverride || defaultProfile[region];
        const isHysteria = profile === 'hysteria';

        byId('choose-platform').hidden = !!platform;
        for (const mode of scenarios) byId(mode).hidden = !platform || scenario !== mode;
        renderRoute(scenario, region);
        if (!platform) return;

        if (scenario === 'connect') {
          byId('choose-region').hidden = !!profile;
          byId('connect-profile-step').hidden = !profile;
          byId('connect-check-step').hidden = !profile;
          byId('vless-client').hidden = isHysteria;
          byId('hysteria-client').hidden = !isHysteria;
          select.value = profile || '';
          byId('profile-alternative-note').textContent = desktop ? '' : 'Для запасного Hysteria 2 здесь приведена инструкция для компьютера.';
          const option = platforms[platform];
          byId('client-name').textContent = option.app;
          byId('client-requirement').textContent = option.requirement;
          const link = byId('client-link');
          link.classList.toggle('primary', !profile);
          const russianStore = region === 'ru' && option.ruDownload;
          link.href = russianStore || option.download;
          link.querySelector('span').textContent = option.label;
          const alternative = byId('installer-alternatives');
          const helper = document.createElement('a');
          if (platform === 'ios') {
            helper.href = russianStore ? option.download : option.ruDownload;
            helper.textContent = russianStore ? 'DefaultVPN в другом регионе App Store' : 'DefaultVPN в российском App Store';
          } else {
            helper.href = platform === 'android' ? '${releases}' : '${mirror}';
            helper.textContent = platform === 'android' ? 'APK на GitHub' : 'Официальное зеркало Amnezia';
          }
          helper.target = '_blank';
          helper.rel = 'noopener noreferrer';
          alternative.replaceChildren(helper);
          const previous = selectedProfile.firstElementChild;
          if (previous && previous.dataset.profile !== profile) profileBank.append(previous);
          if (profile && cards.get(profile) !== previous) selectedProfile.append(cards.get(profile));
          byId('import-hint').textContent = isHysteria ? 'Скопируйте ключ целиком и перенесите его в конфигурацию клиента по инструкции выше.' : amneziaImport;
          byId('ip-hint').textContent = isHysteria
            ? 'Откройте проверку в браузере с настроенным прокси Hysteria. Сравните IP с обычным подключением.'
            : 'Сравните IP до и после подключения. Затем откройте нужный сервис.';
        }

        if (scenario === 'direct') {
          byId('direct-intro').textContent = region === 'ru' ? directHints[platform] :
            region === 'abroad' ? 'За границей прямое подключение использует IP местного провайдера. Для российского IP подключите профиль «Россия».' :
            'Этот сценарий предназначен для подключения через своего провайдера в РФ. Укажите, где вы.';
          byId('direct-steps').hidden = region !== 'ru';
          byId('direct-link').hidden = region !== 'ru';
          byId('direct-link').href = 'guide/direct/#direct-' + platform;
          byId('select-russia').hidden = region !== 'abroad';
        }

        if (scenario === 'strict') {
          byId('strict-intro').textContent = strictHints[platform];
          byId('strict-desktop-note').hidden = !desktop;
          byId('strict-link').href = 'guide/strict/#strict-' + platform;
        }

        if (announce) {
          const heading = scenario === 'connect'
            ? (profile ? cards.get(profile).querySelector('h3').textContent.trim() : 'Укажите, где вы')
            : byId(scenario).querySelector('h3').textContent;
          byId('selection-status').textContent = platforms[platform].name + '. ' + heading;
          outputAnimation?.cancel();
          if (motion.matches) {
            outputAnimation = byId(scenario).animate(
              [{ opacity: .52, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }],
              { duration: 220, easing: 'cubic-bezier(.2,.7,.3,1)' }
            );
          }
        }
      }

      for (const card of cards.values()) {
        const button = card.querySelector('.copy');
        const status = card.querySelector('.copy-status');
        const key = card.querySelector('.key');
        const field = key.querySelector('textarea');
        button.hidden = false;
        button.addEventListener('click', async () => {
          const request = ++updateId;
          try {
            await navigator.clipboard.writeText(field.value);
            if (request === updateId) status.textContent = 'Ключ скопирован';
          } catch {
            if (request !== updateId) return;
            key.open = true;
            field.focus();
            field.select();
            status.textContent = 'Скопируйте выделенный ключ';
          }
        });
      }

      function readHash() {
        const id = location.hash.slice(1).replace(/^profile-/, '');
        if (!cards.has(id) && id !== 'profiles' && id !== 'how') return false;
        if (id === 'how') {
          check('scenario', 'direct');
          byId('how').open = true;
        } else {
          check('scenario', 'connect');
          if (cards.has(id)) profileOverride = id;
          byId('profiles').open = true;
        }
        return true;
      }

      function check(name, value) {
        start.querySelector('input[name=' + name + '][value=' + value + ']').checked = true;
      }

      const ua = navigator.userAgent;
      const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
      const platform = ios ? 'ios' : /Android/i.test(ua) ? 'android' : /Macintosh/i.test(ua) ? 'macos'
        : /Windows/i.test(ua) ? 'windows' : /Linux/i.test(ua) ? 'linux' : '';
      if (platform && !checked('platform')) check('platform', platform);
      readHash();
      render();
      profileBank.hidden = true;
      start.hidden = false;
      byId('start-link').href = '#start';

      start.addEventListener('change', event => {
        if (event.target === select) profileOverride = select.value;
        if (event.target.name === 'region') profileOverride = '';
        resetCopyFeedback();
        render({ announce: true });
      });

      byId('select-russia').addEventListener('click', () => {
        check('scenario', 'connect');
        profileOverride = 'russia';
        resetCopyFeedback();
        render({ announce: true });
        start.querySelector('input[value=connect]').focus();
      });

      window.addEventListener('hashchange', () => {
        if (readHash()) {
          resetCopyFeedback();
          render({ announce: true });
        }
      });
    })();
  </script>
</body>
</html>`;

function renderProfile({ id, title, protocol = 'VLESS', description }, value) {
  const safeValue = value.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `          <article class="profile" id="profile-${id}" data-profile="${id}">
            <h3>${title}<span class="protocol"> ${protocol}</span></h3>
            <p>${description}</p>
            <div class="profile-controls">
              <button class="button primary copy" type="button" hidden>${icon('copy')} Скопировать ключ</button>
              <span class="copy-status" role="status"></span>
            </div>
            <details class="key">
              <summary>Показать ключ</summary>
              <textarea rows="3" readonly spellcheck="false" aria-label="Ключ профиля ${title}, ${protocol}">${safeValue}</textarea>
            </details>
          </article>`;
}

function renderPage(env) {
  const version = /^\d+\.\d+$/.test(env.SITE_VERSION) ? env.SITE_VERSION : 'локальная';
  const date = env.SITE_BUILT_AT && new Date(env.SITE_BUILT_AT);
  const buildLabel = date
    ? `<p class="build"><span>Версия ${version}</span><span>Сборка <time datetime="${date.toISOString()}">${new Intl.DateTimeFormat('ru-RU', {
      timeZone: 'Europe/Moscow', dateStyle: 'short', timeStyle: 'medium',
    }).format(date)} МСК</time></span></p>`
    : '';

  const replacements = {
    PLATFORM_CHOICES: Object.entries(platforms).map(([id, { name }]) =>
      `<label class="choice"><input type="radio" name="platform" value="${id}"> ${name}</label>`).join('\n'),
    PLATFORM_DATA: JSON.stringify(platforms).replace(/</g, '\\u003c'),
    PROFILE_CHOICES: '<option value="" disabled>Выберите профиль</option>' + profiles.map(profile =>
      `<option value="${profile.id}">${profile.title} · ${profile.protocol || 'VLESS'}</option>`).join('\n'),
    PROFILE_CARDS: profiles.map(profile => renderProfile(profile, env[profile.secret])).join('\n'),
    BUILD_LABEL: buildLabel,
  };
  return PAGE.replace(/__(PLATFORM_CHOICES|PLATFORM_DATA|PROFILE_CHOICES|PROFILE_CARDS|BUILD_LABEL)__/g, (_, key) => replacements[key]);
}

const HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Cache-Control': 'no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
};

const HTML_HEADERS = { ...HEADERS, 'Content-Type': 'text/html; charset=utf-8' };

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\n', { headers: { ...HEADERS, 'Content-Type': 'text/plain; charset=utf-8' } });
    }
    if (path === '/favicon.ico') return new Response(null, { status: 204, headers: HEADERS });
    const canonical = path.endsWith('/') ? path : path + '/';
    const staticPage = staticPages.get(canonical);
    if (staticPage) {
      if (path !== canonical) return new Response(null, { status: 308, headers: { ...HEADERS, Location: canonical } });
      return new Response(staticPage, { headers: HTML_HEADERS });
    }
    if (path !== '/') return new Response('Not found', { status: 404, headers: HEADERS });
    if (profiles.some(profile => !env[profile.secret])) {
      return new Response('Страница готовится. Попробуйте позже.', { status: 503, headers: { ...HEADERS, 'Content-Type': 'text/plain; charset=utf-8' } });
    }
    return new Response(renderPage(env), { headers: HTML_HEADERS });
  },
};
