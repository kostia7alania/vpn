import guide from './guide.js';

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
  <meta name="theme-color" content="#141417">
  <title>Подключение к VPN</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #141417;
      --panel: #1e1d22;
      --action: #242024;
      --line: #46434a;
      --ink: #f6f2ee;
      --muted: #c9c0bf;
      --accent: #ffbc83;
    }
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; color: var(--ink); background: var(--bg); font: 1rem/1.5 system-ui, sans-serif; }
    [hidden] { display: none !important; }
    a { color: var(--accent); text-underline-offset: .24em; }
    :focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    h1, h2, h3, p { margin: 0; }
    .wrap { width: min(1136px, calc(100% - 48px)); margin-inline: auto; }
    .top { border-bottom: 1px solid var(--line); }
    .top-inner, .footer { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px 18px; }
    .top-inner { min-height: 60px; padding-block: 8px; }
    .top a { display: inline-flex; align-items: center; min-height: 44px; }
    .brand { color: var(--ink); font-weight: 720; text-decoration: none; letter-spacing: -.02em; }
    .hero { padding-block: clamp(28px, 5vw, 58px) 26px; }
    h1 { font-size: clamp(2.125rem, 1.35rem + 3.6vw, 3.7rem); line-height: 1.05; letter-spacing: -.045em; }
    .hero p { margin-top: 10px; color: var(--muted); }
    .setup { display: grid; grid-template-columns: minmax(0, 1fr); border: 1px solid var(--line); border-radius: 16px; background: var(--panel); }
    .step { min-width: 0; padding: clamp(16px, 2.4vw, 27px); }
    .step + .step { border-top: 1px solid var(--line); }
    .step:last-child { border-radius: 0 0 15px 15px; background: var(--action); }
    .step-title { display: flex; align-items: first baseline; gap: 10px; margin-bottom: 16px; font-size: 1.125rem; font-weight: 720; letter-spacing: -.018em; }
    #action-title { scroll-margin-top: 16px; }
    .step-number { color: var(--accent); font-variant-numeric: tabular-nums; }
    fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
    fieldset + fieldset { margin-top: 16px; }
    legend, .field-label { margin: 0 0 5px; padding: 0; font-size: .9rem; font-weight: 650; color: var(--muted); }
    .choices { display: grid; gap: 4px; }
    .device-choices { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .choice { display: flex; align-items: center; gap: 9px; min-height: 44px; padding: 6px 9px; border: 1px solid transparent; border-radius: 8px; cursor: pointer; font-size: .94rem; line-height: 1.3; }
    .choice:hover { background: #ffffff0a; }
    .choice:has(input:checked) { border-color: #936d51; background: #ffbc830d; }
    input[type=radio] { flex: none; width: 17px; height: 17px; margin: 0; accent-color: var(--accent); }
    .action h3 { font-size: 1.24rem; letter-spacing: -.02em; }
    .action > p, .install-note, .profile p, details p { margin-block: 6px 10px; color: var(--muted); font-size: .95rem; }
    .steps { display: grid; gap: 13px; margin-block: 0; padding-inline-start: 1.4em; }
    .steps li::marker { color: var(--accent); font-size: .88em; font-weight: 700; }
    .action .steps { margin-block: 12px 16px; }
    .button { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 8px 13px; border: 1px solid #a77a58; border-radius: 8px; color: var(--ink); background: transparent; font: inherit; font-size: .95rem; font-weight: 675; text-decoration: none; cursor: pointer; }
    .button:hover { background: #ffffff0e; }
    .primary { background: var(--accent); color: #27180e; border-color: transparent; }
    .primary:hover { background: #ffd2ad; }
    .profile { min-width: 0; }
    .protocol { margin-left: .45em; color: var(--muted); font-size: .8rem; font-weight: 500; letter-spacing: normal; white-space: nowrap; }
    .profile-controls { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 12px; }
    .copy-status { color: #f7d5b7; font-size: .86rem; }
    details { margin-top: 4px; }
    summary { min-height: 44px; padding-block: 10px; color: var(--accent); cursor: pointer; font-size: .92rem; }
    details + details { border-top: 1px solid var(--line); }
    .key textarea, select { display: block; width: 100%; padding: 9px; border: 1px solid var(--line); border-radius: 7px; background: var(--bg); color: var(--ink); }
    .key textarea { margin-block: 1px 8px; resize: vertical; font: .83rem/1.45 ui-monospace, monospace; }
    select { min-height: 44px; margin-bottom: 11px; font: inherit; }
    .separated { margin-top: 12px; border-top: 1px solid var(--line); }
    .routes { margin-block: 2px 14px; font-size: .92rem; }
    .routes dt { margin-top: 8px; font-weight: 680; }
    .routes dd { margin: 1px 0 0; color: var(--muted); }
    .help { display: flex; flex-wrap: wrap; gap: 4px 18px; margin-block: 12px 28px; }
    .help a { display: inline-flex; align-items: center; min-height: 44px; }
    .jump { display: inline-flex; align-items: center; min-height: 44px; margin-top: 5px; }
    .footer { padding-block: 15px 24px; border-top: 1px solid var(--line); color: var(--muted); font-size: .82rem; }
    .build { display: flex; flex-wrap: wrap; gap: 4px 12px; }
    .fallback h2 { margin-block: 12px; }
    .fallback .profile { padding: 12px 0; border-top: 1px solid var(--line); }
    .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
    @media (min-width: 54rem) {
      .setup { grid-template-columns: minmax(0, .86fr) minmax(0, 1.26fr) minmax(0, 2.05fr); }
      .step + .step { border-top: 0; border-left: 1px solid var(--line); }
      .step:last-child { border-radius: 0 15px 15px 0; }
      .device-choices { grid-template-columns: minmax(0, 1fr); }
      .jump { display: none; }
    }
    @media (min-width: 23rem) and (max-width: 53.999rem) {
      .region-choices { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); }
    }
    @media (max-width: 36rem) {
      .wrap { width: calc(100% - 28px); }
      .hero { padding-block: 24px 20px; }
      .step-title { margin-bottom: 12px; }
    }
  </style>
</head>
<body>
  <header class="top">
    <div class="wrap top-inner">
      <a class="brand" href="./">Настройка VPN</a>
      <a href="guide/">Документация</a>
    </div>
  </header>
  <main class="wrap">
    <div class="hero">
      <h1>Подключите VPN</h1>
      <p>Выберите устройство и задачу, чтобы увидеть следующие шаги.</p>
    </div>

    <div class="setup" id="start" hidden>
      <section class="step" aria-labelledby="device-title">
        <h2 class="step-title" id="device-title"><span class="step-number">1.</span> Устройство</h2>
        <fieldset>
          <legend class="sr-only">Устройство</legend>
          <div class="choices device-choices">__PLATFORM_CHOICES__</div>
        </fieldset>
      </section>

      <section class="step" aria-labelledby="situation-title">
        <h2 class="step-title" id="situation-title"><span class="step-number">2.</span> Ситуация</h2>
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
            <label class="choice"><input type="radio" name="scenario" value="direct"> Открывать российские сервисы напрямую</label>
            <label class="choice"><input type="radio" name="scenario" value="strict"> Запретить выход без VPN</label>
          </div>
        </fieldset>
        <a class="jump" href="#action-title">К шагу 3</a>
      </section>

      <section class="step" aria-labelledby="action-title">
        <h2 class="step-title" id="action-title" tabindex="-1"><span class="step-number">3.</span> Что делать</h2>
        <p id="selection-status" class="sr-only" role="status"></p>
        <p id="choose-platform">Выберите свое устройство.</p>
        <div class="action" id="connect" hidden>
          <p id="choose-region">Укажите, где вы. Подберём стартовый профиль.</p>
          <ol class="steps" id="connect-steps" hidden>
            <li id="vless-client">
              <strong>Установите <span id="client-name"></span></strong>
              <p class="install-note" id="client-requirement"></p>
              <a class="button" id="client-link" target="_blank" rel="noopener noreferrer"></a>
              <details>
                <summary>Другие варианты установки</summary>
                <p id="installer-alternatives"></p>
                <p><a href="guide/#clients">Совместимость и инструкции по установке</a></p>
              </details>
            </li>
            <li id="hysteria-client" hidden>
              <strong>Используйте отдельный клиент Hysteria 2</strong>
              <p class="install-note">Для Windows, macOS и Linux. Нужна проверка отпечатка сертификата из ключа.</p>
              <a class="button" href="guide/#hysteria">Установка и импорт Hysteria 2</a>
            </li>
            <li>
              <div id="selected-profile"></div>
              <p class="install-note" id="import-hint"></p>
            </li>
            <li>
              <strong>Проверьте подключение</strong>
              <p class="install-note" id="ip-hint"></p>
              <a class="button" href="${ipCheck}" target="_blank" rel="noopener noreferrer">Проверить IP</a>
            </li>
          </ol>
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
            <li>Возьмите согласованный список сервисов. Пока список не согласован, оставьте прямой выход закрытым.</li>
            <li>Откройте инструкцию для вашего устройства и настройте только эти исключения.</li>
            <li>Проверьте маршрут до одного исключения и до обычного сайта. Обычный сайт по-прежнему должен идти через VPN.</li>
          </ol>
          <a class="button primary" id="direct-link" href="guide/#direct">Настроить прямой выход</a>
          <button class="button primary" id="select-russia" type="button" hidden>Выбрать профиль «Россия»</button>
          <details class="separated" id="how">
            <summary>Чем отличаются три маршрута?</summary>
            <dl class="routes">
              <dt>Через своего провайдера</dt><dd>Согласованный сервис видит IP вашей сети.</dd>
              <dt>Через российский сервер «Авто»</dt><dd>Сервисы из списка «Авто» видят IP сервера, даже если вы подключились из РФ.</dd>
              <dt>К устройству в локальной сети</dt><dd>Отдельное исключение только для нужного принтера, NAS или другого устройства.</dd>
            </dl>
          </details>
        </div>

        <div class="action" id="strict" hidden>
          <h3>Блокировка выхода без VPN</h3>
          <p id="strict-intro"></p>
          <a class="button primary" id="strict-link" href="guide/#strict">Как включить защиту</a>
          <details class="separated">
            <summary>Как проверить защиту?</summary>
            <p>На устройстве или шлюзе проверьте ручное отключение, обрыв VPN и перезапуск. В каждом случае обычный интернет должен блокироваться, а согласованные исключения работать по своим правилам.</p>
            <p><a href="guide/#verify">Проверка маршрутов, DNS и IPv6</a></p>
          </details>
        </div>
      </section>
    </div>

    <section class="fallback" id="profile-bank" aria-labelledby="fallback-title">
      <h2 id="fallback-title">Профили подключения</h2>
      <p>В РФ начните с «Авто», за границей с VLESS-профиля «Сингапур напрямую». <a href="guide/#clients">Установите клиент для своего устройства</a>, откройте ключ и добавьте его в приложении.</p>
__PROFILE_CARDS__
    </section>

    <nav class="help" aria-label="Другие инструкции">
      <a href="guide/#troubleshooting">Не получается подключиться</a>
      <a id="lan" href="guide/#lan">Локальные устройства</a>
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
      const amneziaImport = 'В приложении нажмите «+», вставьте ключ, продолжите и нажмите «Подключиться».';
      const strictHints = {
        windows: 'Настройте постоянные исходящие правила Windows Firewall или используйте защищённый шлюз. Обычный KillSwitch Amnezia не блокирует выход после ручного отключения.',
        macos: 'Используйте защищённый шлюз или исходящий фильтр PF под управлением администратора. Обычный KillSwitch Amnezia не блокирует выход после ручного отключения.',
        linux: 'Сделайте постоянный фильтр nftables на устройстве или настройте защищённый шлюз. Обычный KillSwitch Amnezia не блокирует выход после ручного отключения.',
        android: 'Включите системные «Постоянная VPN» и «Блокировать соединения без VPN». Если нужны прямые исключения или рабочий туннель в том же профиле Android, настройте шлюз.',
        ios: 'Используйте защищённый шлюз. Системный Always On VPN требует управляемого IKEv2-подключения.',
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
        if (!platform) return;

        if (scenario === 'connect') {
          byId('choose-region').hidden = !!profile;
          byId('connect-steps').hidden = !profile;
          byId('vless-client').hidden = isHysteria;
          byId('hysteria-client').hidden = !isHysteria;
          select.value = profile || '';
          byId('profile-alternative-note').textContent = desktop ? '' : 'Для запасного Hysteria 2 здесь приведена инструкция для компьютера.';
          const option = platforms[platform];
          byId('client-name').textContent = option.app;
          byId('client-requirement').textContent = option.requirement;
          const link = byId('client-link');
          const russianStore = region === 'ru' && option.ruDownload;
          link.href = russianStore || option.download;
          link.textContent = option.label;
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
            : 'Сравните IP и провайдера до и после подключения. Так вы проверите маршрут браузера. Затем откройте нужный сервис.';
        }

        if (scenario === 'direct') {
          byId('direct-intro').textContent = region === 'ru' ? directHints[platform] :
            region === 'abroad' ? 'За границей прямое подключение использует IP местного провайдера. Для российского IP подключите профиль «Россия».' :
            'Этот сценарий предназначен для подключения через своего провайдера в РФ. Укажите, где вы.';
          byId('direct-steps').hidden = region !== 'ru';
          byId('direct-link').hidden = region !== 'ru';
          byId('direct-link').href = 'guide/#direct-' + platform;
          byId('select-russia').hidden = region !== 'abroad';
        }

        if (scenario === 'strict') {
          byId('strict-intro').textContent = strictHints[platform];
          byId('strict-link').href = 'guide/#strict-' + platform;
        }

        if (announce) {
          const heading = scenario === 'connect'
            ? (profile ? cards.get(profile).querySelector('h3').textContent.trim() : 'Укажите, где вы')
            : byId(scenario).querySelector('h3').textContent;
          byId('selection-status').textContent = platforms[platform].name + '. ' + heading;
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
              <button class="button primary copy" type="button" hidden>Скопировать ключ</button>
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
    if (path === '/guide') return new Response(null, { status: 308, headers: { ...HEADERS, Location: '/guide/' } });
    if (path === '/guide/') return new Response(guide, { headers: HTML_HEADERS });
    if (path !== '/') return new Response('Not found', { status: 404, headers: HEADERS });
    if (profiles.some(profile => !env[profile.secret])) {
      return new Response('Страница готовится. Попробуйте позже.', { status: 503, headers: { ...HEADERS, 'Content-Type': 'text/plain; charset=utf-8' } });
    }
    return new Response(renderPage(env), { headers: HTML_HEADERS });
  },
};
