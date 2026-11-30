import { header, icon, shellStyles } from './appearance.js';

const forum = 'https://github.com/kostia7alania/vpn/discussions';
const amneziaForum = 'https://github.com/amnezia-vpn/amnezia-client/discussions';

const topics = [
  ['clients/#troubleshooting', 'help', 'VPN не подключается', 'Импорт ключа и ошибки клиента', 'ошибка интернет клиент запуск amnezia defaultvpn macos windows android ios linux'],
  ['verify/', 'check', 'Проверить соединение', 'IP, DNS и IPv6', 'проверка утечка адрес провайдер блок обход'],
  ['direct/', 'route', 'Прямой выход', 'Исключения для RU-сервисов', 'split tunneling сплит раздельное туннелирование банк госуслуги'],
  ['strict/', 'shield', 'Блокировка без VPN', 'Ручное отключение, сбой и перезапуск', 'kill switch killswitch защита строгий режим firewall'],
  ['lan/', 'device', 'Локальная и рабочая сеть', 'Принтер, NAS, SIP-телефония и рабочие туннели', 'lan tailscale netbird json sip rtp voip asterisk астериск звонок звонки софтфон атс amnezia windows 11 удалённый доступ'],
  ['lists/', 'list', 'Списки для маршрутизации', 'Источники, даты и форматы', 'ru ip geosite sing-box xray amnezia json'],
];

const promptContext = 'Сначала уточни ОС, её версию, название и версию VPN-клиента. Используй официальную документацию для этой версии. Ключи, токены и личные данные я не отправляю. Объясни команды до запуска и дождись моего согласия перед изменением системы.';

const prompts = [
  ['Подключение из РФ', 'Помоги подключить профиль «Авто» в РФ. Подбери клиент для моей ОС, объясни импорт и подключение. Дай проверку IP и целевого сервиса. Покажи, как отключить и удалить новый профиль, сохранив существующие настройки.'],
  ['Подключение из-за рубежа', 'Помоги подключить профиль «Сингапур напрямую» с VLESS. Отдельно уточни, нужен ли российский IP и профиль «Россия». Опиши импорт, сравнение IP до и после, проверку нужного сервиса и удаление нового профиля при откате.'],
  ['Раздельное туннелирование', 'Помоги направить согласованные RU-сервисы через моего провайдера в РФ. Сначала запроси точный список и уточни, где применяется политика. Опиши настройку, проверку маршрута для исключения и контрольного сайта, DNS, IPv6, локальной и рабочей сети. Дай откат к предыдущему списку и маршрутам.'],
  ['Строгая блокировка без VPN', 'Помоги настроить постоянную блокировку прямого выхода на устройстве или шлюзе. Уточни разрешённые подключения и текущие правила. Сначала дай безопасный способ сохранить конфигурацию и вернуть её при потере связи. Проверь браузер и отдельное приложение после ручного отключения, обрыва и перезапуска. Включи проверки DNS, IPv4, IPv6, LAN и рабочих туннелей.'],
];

const topicLinks = topics.map(([path, symbol, title, description, keywords]) => `
        <a class="topic" href="../guide/${path}" data-keywords="${keywords}">
          <span class="topic-icon">${icon(symbol)}</span>
          <span><strong>${title}</strong><span class="topic-description">${description}</span></span>
          ${icon('arrow')}
        </a>`).join('');

const promptCards = prompts.map(([title, body]) => `
        <details class="prompt">
          <summary>${title}</summary>
          <p class="prompt-text">${promptContext} ${body}</p>
          <button class="button copy-prompt" type="button" hidden>${icon('copy')} Копировать</button>
          <span class="copy-status" role="status"></span>
        </details>`).join('');

export default String.raw`<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <meta name="referrer" content="no-referrer">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#101418">
  <title>Помощь с VPN</title>
  <style>
${shellStyles}
    main { padding-block: clamp(26px, 5vw, 52px) 45px; }
    .help-intro { margin-bottom: 23px; }
    h1, h2, p { margin: 0; }
    h1 { font-size: clamp(2.45rem, 1.8rem + 3.4vw, 4.7rem); line-height: 1.03; letter-spacing: -.06em; }
    h2 { font-size: clamp(1.35rem, 1rem + 1vw, 1.9rem); line-height: 1.2; letter-spacing: -.03em; }
    .help-intro p, .panel > p { margin-top: 9px; color: var(--muted); }
    .search { display: flex; align-items: center; gap: 9px; max-width: 34rem; margin-top: 16px; }
    .search .icon { color: var(--accent); }
    input[type=search] { width: 100%; min-width: 0; min-height: 44px; border: 1px solid var(--action-border); border-radius: 8px; padding: 8px 10px; background: var(--surface); color: var(--ink); font: inherit; }
    input::placeholder { color: var(--muted); }
    .help-shortcuts { display: flex; gap: 14px; margin-top: 4px; }
    .help-shortcuts a { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-size: .9rem; }
    .topics { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
    .topic { display: flex; align-items: center; gap: 12px; min-height: 74px; padding: 12px; border: 1px solid var(--line); border-radius: 11px; color: var(--ink); background: var(--surface); text-decoration: none; }
    .topic:hover { border-color: var(--action-border); background: var(--raised); }
    .topic strong { display: block; line-height: 1.25; }
    .topic-description { display: block; margin-top: 4px; color: var(--muted); font-size: .86rem; line-height: 1.35; }
    .topic-icon { display: grid; place-items: center; flex: none; width: 36px; height: 36px; border-radius: 8px; color: var(--accent); background: var(--selection); }
    .topic > .icon { margin-inline-start: auto; color: var(--accent); }
    .secondary { display: grid; grid-template-columns: minmax(0, 1fr); gap: 13px; margin-top: 18px; }
    .panel { min-width: 0; padding: clamp(14px, 3vw, 24px); border: 1px solid var(--line); border-radius: 12px; background: var(--surface); scroll-margin-top: 15px; }
    .panel h2 { display: flex; align-items: center; gap: 8px; }
    .panel h2 .icon { color: var(--accent); }
    .forum-links { display: flex; align-items: center; gap: 4px 16px; flex-wrap: wrap; margin-top: 13px; }
    .forum-links > a { display: inline-flex; align-items: center; min-height: 44px; }
    .prompt:first-of-type { margin-top: 8px; }
    .prompt + .prompt { border-top: 1px solid var(--line); }
    .prompt-text { max-width: 72ch; margin-bottom: 10px; font-size: .92rem; color: var(--muted); }
    .prompt button { margin-bottom: 8px; }
    .copy-status { padding-inline-start: 7px; color: var(--accent); font-size: .84rem; }
    #no-topics { padding: 16px 0; color: var(--muted); }
    @media (min-width: 35rem) { .topics { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (min-width: 56rem) {
      .topics { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .secondary { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); }
      .help-shortcuts { display: none; }
    }
    @media (prefers-reduced-motion: no-preference) {
      .topic { transition: background-color .18s ease, border-color .18s ease; }
    }
  </style>
</head>
<body>
  ${header('help')}
  <main class="wrap">
    <div class="help-intro">
      <h1>Помощь с VPN</h1>
      <p>Найдите инструкцию или задайте вопрос на форуме.</p>
      <label class="search" hidden>
        ${icon('search')} <span class="sr-only">Поиск по инструкциям</span>
        <input type="search" id="topic-search" placeholder="Например, DNS или принтер">
      </label>
      <span class="sr-only" id="topic-status" role="status"></span>
      <nav class="help-shortcuts" aria-label="Быстрые ссылки помощи">
        <a href="#forum">${icon('chat')} Форум</a>
        <a href="#prompts">${icon('list')} Промпты</a>
      </nav>
    </div>
    <section aria-label="Инструкции">
      <div class="topics">${topicLinks}
      </div>
      <p id="no-topics" hidden>По этому запросу ничего нет. Попробуйте «DNS», «Windows» или «принтер».</p>
    </section>
    <div class="secondary">
      <section class="panel" id="prompts" aria-labelledby="prompts-heading">
        <h2 id="prompts-heading">${icon('list')} Промпты для ИИ</h2>
        ${promptCards}
      </section>
      <section class="panel" id="forum" aria-labelledby="forum-heading">
        <h2 id="forum-heading">${icon('chat')} Форум</h2>
        <p>Для вопроса укажите устройство, версию клиента и текст ошибки. Ключ подключения оставьте у себя.</p>
        <div class="forum-links">
          <a class="button primary" href="${forum}">Форум проекта ${icon('arrow')}</a>
          <a href="${amneziaForum}">Сообщество Amnezia</a>
        </div>
      </section>
    </div>
  </main>
  <script>
    (() => {
      const search = document.getElementById('topic-search');
      const topics = [...document.querySelectorAll('.topic')];
      const status = document.getElementById('topic-status');
      const normalize = text => text.toLocaleLowerCase('ru').replaceAll('ё', 'е');

      search.closest('label').hidden = false;
      search.addEventListener('input', () => {
        const words = normalize(search.value.trim()).split(/\s+/);
        let found = 0;
        for (const topic of topics) {
          const source = normalize(topic.textContent + ' ' + topic.dataset.keywords);
          topic.hidden = !words.every(word => source.includes(word));
          if (!topic.hidden) found += 1;
        }
        document.getElementById('no-topics').hidden = found > 0;
        status.textContent = 'Найдено инструкций: ' + found;
      });

      for (const details of document.querySelectorAll('.prompt')) {
        const button = details.querySelector('.copy-prompt');
        const text = details.querySelector('.prompt-text');
        const message = details.querySelector('.copy-status');
        button.hidden = false;
        button.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(text.textContent.trim());
            message.textContent = 'Скопировано';
          } catch {
            const range = document.createRange();
            range.selectNodeContents(text);
            const selection = getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            message.textContent = 'Текст выделен. Скопируйте его вручную.';
          }
        });
      }
    })();
  </script>
</body>
</html>`;
