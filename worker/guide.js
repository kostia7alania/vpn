import { header, icon, shellStyles } from './appearance.js';

export default String.raw`<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <meta name="referrer" content="no-referrer">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#101418">
  <title>Документация по VPN</title>
  <style>
${shellStyles}
    .guide-layout { display: grid; grid-template-areas: "intro" "contents" "article"; min-width: 0; gap: 17px; padding-block: 28px 44px; }
    .guide-intro { grid-area: intro; min-width: 0; }
    .guide-intro .icon { width: 32px; height: 32px; color: var(--accent); }
    h1 { margin: 5px 0 0; font-size: clamp(2.05rem, 1.4rem + 2.45vw, 3.65rem); line-height: 1.06; letter-spacing: -.058em; }
    .guide-intro p { max-width: 54ch; margin: 8px 0 0; color: var(--muted); }
    .contents { grid-area: contents; min-width: 0; padding: 13px; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
    .contents-title { display: flex; align-items: center; gap: 8px; margin: 0 0 5px; padding-inline: 8px; font-size: .87rem; font-weight: 740; }
    .contents-title .icon { color: var(--accent); }
    .contents-links { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px 4px; }
    .contents a { display: flex; align-items: center; min-height: 44px; padding: 5px 8px; border-radius: 6px; color: var(--muted); font-size: .87rem; line-height: 1.25; text-decoration: none; }
    .contents a:hover { color: var(--accent); background: var(--raised); }
    .contents a[aria-current=location] { color: var(--accent); background: var(--selection); font-weight: 680; }
    .guide-content { grid-area: article; min-width: 0; align-self: start; padding: clamp(16px, 3.5vw, 34px); border: 1px solid var(--line); border-radius: 16px; background: var(--surface); }
    h2, h3 { line-height: 1.25; }
    h2 { margin: 0 0 10px; font-size: clamp(1.35rem, 1.04rem + 1.05vw, 1.95rem); letter-spacing: -.035em; }
    h3 { margin: 20px 0 8px; font-size: 1.1rem; letter-spacing: -.02em; }
    p, ol, ul, dl { margin-block: 8px 12px; }
    ol, ul { padding-inline-start: 1.4em; }
    li + li { margin-top: 6px; }
    dt { margin-top: 9px; font-weight: 690; }
    dd { margin-inline-start: 0; }
    .guide-content a { overflow-wrap: anywhere; }
    .guide-content section + section { margin-top: 24px; padding-top: 21px; border-top: 1px solid var(--line); }
    [id] { scroll-margin-top: 18px; }
    .small { color: var(--muted); font-size: .86rem; }
    .callout { padding: 10px 13px; border-left: 2px solid #85c6b7; background: var(--selection); border-radius: 0 7px 7px 0; }
    .guide-content details { margin-block: 8px; padding-inline: 12px; border: 1px solid var(--line); border-radius: 8px; }
    .guide-content details[open] { padding-bottom: 5px; }
    .platform-guide summary { color: var(--ink); }
    .platform-guide summary:hover { color: var(--accent); }
    code, pre { font: .9em/1.55 ui-monospace, monospace; overflow-wrap: anywhere; }
    pre { padding: 12px; white-space: pre-wrap; background: var(--bg); border: 1px solid var(--line); border-radius: 8px; }
    label { display: block; margin: 12px 0 5px; font-weight: 650; }
    textarea { display: block; width: 100%; max-width: 32rem; padding: 9px; border: 1px solid var(--action-border); border-radius: 8px; background: var(--raised); color: var(--ink); resize: vertical; }
    #lan-download { margin-top: 9px; }
    #lan-status { min-height: 1.6em; }
    @media (min-width: 54rem) {
      .guide-layout { grid-template-areas: "contents intro" "contents article"; grid-template-columns: 215px minmax(0, 780px); justify-content: center; align-items: start; gap: 22px 30px; padding-block: 34px 60px; }
      .contents { position: sticky; top: 18px; }
      .contents-links { grid-template-columns: minmax(0, 1fr); }
      .contents a.topic-link { min-height: 36px; padding-inline-start: 18px; font-size: .82rem; }
    }
    @media (prefers-reduced-motion: no-preference) {
      .contents a { transition: background-color .18s ease, color .18s ease; }
    }
  </style>
</head>
<body>
  ${header('guide')}
  <main class="wrap guide-layout">
    <div class="guide-intro">
      ${icon('book')}
      <h1>Документация по VPN</h1>
      <p>Установка клиентов, правила маршрутизации и проверка соединения.</p>
    </div>
    <aside class="contents">
      <nav aria-label="Оглавление">
        <p class="contents-title">${icon('list')} Оглавление</p>
        <div class="contents-links">
          <a href="#clients" aria-current="location">Клиенты и импорт</a>
          <a class="topic-link" href="#troubleshooting">Проблемы с подключением</a>
          <a class="topic-link" href="#hysteria">Профиль Hysteria 2</a>
          <a href="#direct">Прямой выход</a>
          <a href="#lists">Списки маршрутизации</a>
          <a href="#strict">Блокировка без VPN</a>
          <a href="#gateway">Управляемый шлюз</a>
          <a href="#verify">Проверка маршрутов</a>
          <a href="#lan">Локальная сеть</a>
        </div>
      </nav>
    </aside>
    <article class="guide-content" aria-label="Инструкции">
    <section id="clients">
      <h2>Клиенты и импорт</h2>
      <ol>
        <li>Скопируйте весь ключ VLESS-профиля на том устройстве, где установлен клиент.</li>
        <li>Откройте клиент, нажмите «+», вставьте ключ, подтвердите импорт и нажмите «Подключиться». При первом запуске разрешите системное VPN-подключение.</li>
        <li>Откройте <a href="https://ipinfo.io/what-is-my-ip" target="_blank" rel="noopener noreferrer">проверку IP</a> в новой вкладке, сравните IP и сеть с исходными. Затем проверьте нужный сервис. Проверка IP показывает маршрут одного запроса из браузера.</li>
      </ol>
      <p class="small"><a href="https://docs.amnezia.org/ru/documentation/instructions/connect-via-text-key/">Импорт ключа AmneziaVPN</a> · <a href="https://docs.amnezia.org/ru/documentation/alternative-clients/#приложения-для-xray-reality">Поддержка XRay Reality</a> · <a href="https://github.com/amnezia-vpn/DefaultVPN/blob/dev/client/ui/controllers/importController.cpp#L96-L109">Импорт VLESS в DefaultVPN</a>.</p>

      <details>
        <summary>Требования и загрузки по устройствам</summary>
        <p class="small">Версии и официальная документация сверены 27.11.2026. Перед установкой проверьте требования свежего релиза и разрядность устройства.</p>
        <dl>
          <dt>Windows</dt>
          <dd>AmneziaVPN для Windows 10 1809 и новее или Windows 11, x64. Выберите <code>_windows_x64.exe</code> в релизе. <a href="https://docs.amnezia.org/ru/documentation/instructions/installing-app-on-windows/">Инструкция Amnezia</a>.</dd>
          <dt>macOS</dt>
          <dd>В инструкции Amnezia указана macOS 14 и новее. Релиз 5.1.1.10 также указывает поддержку macOS 13 для <code>.pkg</code>. При установке на macOS 13 сверяйтесь с примечаниями к конкретному пакету. <a href="https://docs.amnezia.org/ru/documentation/instructions/installing-app-on-macos/">Инструкция Amnezia</a>.</dd>
          <dt>Android</dt>
          <dd><a href="https://play.google.com/store/apps/details?id=org.amnezia.vpn">AmneziaVPN в Google Play</a> или <a href="https://github.com/amnezia-vpn/amnezia-client/releases/latest">официальный APK</a>. Для Android 9–10 и 11+ в релизе 5.1.1.10 отдельные APK. Выберите пакет для своей версии Android и архитектуры. <a href="https://docs.amnezia.org/ru/documentation/installing-apk-files-for-android/">Установка APK</a>.</dd>
          <dt>iPhone и iPad</dt>
          <dd><a href="https://apps.apple.com/app/defaultvpn/id6744725017">DefaultVPN</a> для iOS и iPadOS 16+. В <a href="https://apps.apple.com/ru/app/defaultvpn/id6744725017">российском App Store</a> на дату проверки была версия 2.0.2. Для VLESS используйте актуальную версию. <a href="https://apps.apple.com/app/amneziavpn/id1600529900">AmneziaVPN</a> доступна в поддерживаемых регионах App Store. Доступность зависит от региона учётной записи. <a href="https://docs.amnezia.org/ru/documentation/instructions/amnezia-on-ios-in-russia/">Инструкция Amnezia для iOS</a>.</dd>
          <dt>Linux</dt>
          <dd>AmneziaVPN для x86-64, установщик <code>_linux_x64.run</code>. Сверьте дистрибутив со списком проверенных и установите зависимости для вашего выпуска. Оставьте подсистему IPv6 включённой, иначе AmneziaVPN может не подключиться. <a href="https://docs.amnezia.org/ru/documentation/installing-app-on-linux/">Инструкция Amnezia</a>.</dd>
        </dl>
        <p><a href="https://github.com/amnezia-vpn/amnezia-client/releases/latest">Актуальный стабильный релиз AmneziaVPN</a> · <a href="https://storage.googleapis.com/amnezia/amnezia.org?m-path=/ru/downloads">Официальное зеркало загрузок</a>.</p>
      </details>

      <details id="troubleshooting">
        <summary>Если подключение не получилось</summary>
        <ol>
          <li>Сверьте версию клиента, протокол и тип ключа. Проверьте, что скопирована вся строка. Для этих VLESS-профилей подходит AmneziaVPN, а на iPhone и iPad также DefaultVPN.</li>
          <li>Отключите старый профиль в приложении и попробуйте «Сингапур напрямую» с отметкой VLESS или другую сеть. Если включена блокировка без VPN, оставьте её включённой во время проверки.</li>
          <li>Есть статус «Подключено», но страницы не открываются? Проверьте другой сайт, DNS, конфликт с рабочим VPN и правила фильтра. Сохраните версию, протокол и код ошибки без ключа подключения.</li>
        </ol>
      </details>
      <details id="hysteria">
        <summary>Запасной профиль Hysteria 2</summary>
        <p>Для Windows, macOS и Linux используйте <a href="https://github.com/HyNetworks/hysteria/releases/latest">официальный клиент Hysteria 2</a>. Скопируйте <a href="../#profile-hysteria">ключ Hysteria 2</a> целиком. Параметр <code>pinSHA256</code> проверяет отпечаток сертификата. При несовпадении отпечатка остановитесь и получите актуальный профиль.</p>
        <p>Сохраните конфигурацию <code>config.yaml</code> рядом с клиентом, подставив ключ вместо текста в кавычках.</p>
        <pre><code>server: 'ВСТАВЬТЕ_КЛЮЧ_ЦЕЛИКОМ'
socks5:
  listen: 127.0.0.1:1080</code></pre>
        <p>Запустите клиент с командой <code>hysteria client -c config.yaml</code>, используя имя скачанного файла. В приложении для проверки укажите SOCKS5 <code>127.0.0.1:1080</code>, включите разрешение имён через SOCKS5 и повторите проверку IP. Этот режим работает для приложений, настроенных на прокси. Для системного TUN используйте официальное руководство и отдельно проверяйте политику выхода. Для мобильных устройств в этом руководстве используйте VLESS.</p>
        <p class="small"><a href="https://v2.hysteria.network/docs/getting-started/Client/">Запуск и режимы Hysteria</a> · <a href="https://v2.hysteria.network/docs/developers/URI-Scheme/">Формат ключа и отпечатка</a>.</p>
      </details>
    </section>

    <section id="direct">
      <h2>Согласованные RU-сервисы через своего провайдера</h2>
      <dl>
        <dt>Через интернет-провайдера</dt>
        <dd>Клиент или шлюз выводит выбранный запрос напрямую. В РФ сервис видит IP вашей сети.</dd>
        <dt>Через сервер «Авто»</dt>
        <dd>Весь трафик профиля сначала идёт через VPN. Сайты из списка VPN-сервера видят российский IP сервера. Для остальных сервер выбирает Сингапур или Таиланд.</dd>
        <dt>В локальной сети</dt>
        <dd>Принтер, NAS или другое локальное устройство доступны по своему адресу в сети. Это отдельное правило.</dd>
      </dl>
      <p>Для правил по доменам и для строгого режима используйте <a href="#gateway">управляемый шлюз</a>. Возьмите список у администратора сети. Без согласованного списка оставьте прямой выход в интернет закрытым. Само окончание <code>.ru</code>, российский IP или принадлежность адреса CDN не дают разрешения.</p>
      <details>
        <summary>Как проверить прямой маршрут?</summary>
        <p>На шлюзе или устройстве найдите в журнале новый запрос к согласованному сервису и подтвердите выход через WAN провайдера. Повторите для обычного сайта и подтвердите выход через VPN. Для браузера дополнительно сравните адрес и сеть в контрольной проверке IP. Одинаковая страна выхода встречается и у провайдера, и у VPN-сервера.</p>
      </details>
      <h3 id="direct-ip">Адресное исключение в AmneziaVPN</h3>
      <p>Подходит для согласованного выделенного IPv4, если исключение заработало с выбранным VLESS-профилем. Правило затрагивает любые приложения, которые обращаются к этому IP. Имя при добавлении разрешается в IPv4 один раз. Для общего IP, меняющихся адресов и адресов IPv6 используйте шлюз с проверкой назначения.</p>
      <ol>
        <li>Запишите текущие исключения. Отключите туннель в приложении, сохраняя внешнюю блокировку, если она настроена.</li>
        <li>Откройте настройки «Раздельное туннелирование по сайтам». Добавьте согласованный IPv4 в режиме, при котором адреса из списка открываются без VPN. Проверьте, что в списке нет подсети сервера VPN и что новое правило не перекрывает локальные или рабочие правила.</li>
        <li>Подключитесь и проверьте маршрут до исключения, обычного сайта и рабочих ресурсов. Если IPv6 идёт напрямую или VLESS не применил исключение, удалите новое правило и настройте шлюз.</li>
      </ol>
      <p class="small"><a href="https://docs.amnezia.org/ru/documentation/instructions/vpn-split-tunneling/">Режимы AmneziaVPN и импорт</a>. Для VLESS результат зависит от приложения, сборки и маршрутов.</p>
      <h3 id="direct-windows">Windows</h3>
      <p>Для прямого выхода используйте <a href="#gateway">шлюз с правилами по доменам</a>. Если нужен выделенный IPv4, проверьте <a href="#direct-ip">адресное исключение</a> перед использованием. Есть <a href="https://github.com/amnezia-vpn/amnezia-client/issues/2581">отчёт об ошибке выбора адаптера VLESS</a>. Исключение приложения выводит весь его трафик напрямую, включая любые другие используемые домены.</p>
      <h3 id="direct-macos">macOS</h3>
      <p>Для прямого выхода используйте <a href="#gateway">шлюз с правилами по доменам</a>. Для выделенного IPv4 проверьте <a href="#direct-ip">адресное исключение</a> на установленной сборке. Есть <a href="https://github.com/amnezia-vpn/amnezia-client/issues/3223">отчёт о конфликте маршрутов VLESS и локальной сети</a>.</p>
      <h3 id="direct-android">Android</h3>
      <p>Для согласованного списка используйте <a href="#gateway">управляемый шлюз</a>. Без системной блокировки можно отдельно проверить <a href="#direct-ip">адресное исключение</a>. Исключения приложений выводят весь трафик выбранного приложения, а системная блокировка без VPN может сделать его недоступным.</p>
      <h3 id="direct-ios">iPhone и iPad</h3>
      <p>DefaultVPN работает без раздельного туннелирования. Используйте <a href="#gateway">управляемый шлюз</a>. В актуальной AmneziaVPN можно отдельно проверить <a href="#direct-ip">адресное исключение</a>. При переходе в AmneziaVPN заново добавьте исходный ключ профиля. <a href="https://amnezia.org/blog/amnezia-vpn-4-8-15-release-notes">Поддержка маршрутов VLESS на iOS</a>.</p>
      <h3 id="direct-linux">Linux</h3>
      <p>Используйте <a href="#gateway">шлюз с правилами по доменам</a>. Для выделенного IPv4 проверьте <a href="#direct-ip">адресное исключение</a> в AmneziaVPN. Администратор также может настроить маршруты и исходящий фильтр на устройстве. Проверьте, что при исчезновении VPN-маршрута запросы вне списка блокируются.</p>
      <p><a href="#gateway">Настроить политику на шлюзе</a> · <a href="#verify">Проверить результат</a>.</p>
    </section>

    <section id="lists">
      <h2>Списки для маршрутизации</h2>
      <p class="small">Снимок источников на 28.11.2026. Для строгого режима согласуйте каждый прямой маршрут отдельно.</p>
      <dl>
        <dt>RU-сервисы напрямую</dt>
        <dd><a href="https://github.com/kyoresuas/ru-direct/releases/tag/latest">ru-direct</a> опубликовал <code>ru-lite.amnezia.json</code> с IPv4-подсетями, файл обновлён 28.11.2026. Используйте его для отбора отдельных исключений. Политику прямого выхода задаёт администратор.</dd>
        <dt>Блокировки в РФ</dt>
        <dd><a href="https://github.com/runetfreedom/russia-blocked-geosite/releases/tag/202611281114">RunetFreedom</a>, выпуск 28.11.2026. <code>geosite.dat</code>, категория <code>ru-blocked</code> для Xray и V2Ray.</dd>
        <dt>Ограничения по RU-IP</dt>
        <dd><a href="https://github.com/itdoginfo/allow-domains/releases/tag/2026-11-23_20-28">GeoBlock</a>, выпуск 23.11.2026. <code>geoblock.srs</code> для sing-box. Для Xray доступна категория <code>russia-inside@geoblock</code>.</dd>
      </dl>
      <p class="callout">AmneziaVPN импортирует свой JSON с IPv4-адресами и подсетями. Для строгой блокировки нужен постоянный фильтр на устройстве или шлюзе. <a href="#strict">Настройка защиты</a>.</p>
    </section>

    <section id="strict">
      <h2>Как запретить выход без VPN</h2>
      <p>Цель строгого режима: при отсутствии VPN обычный интернет блокируется для браузера и приложений. Локальная сеть, рабочий туннель и отдельно одобренный прямой выход разрешаются только в установленных пределах. Для сервисов, которым нужен зарубежный IP, подберите VPN-профиль с нужным маршрутом. Общий список всех ограниченных сервисов меняется, поэтому защита строится на запрете прямого доступа по умолчанию.</p>
      <p class="callout">Начните с закрытого прямого выхода и добавляйте только проверенные исключения. Проверка выполняется на устройстве или шлюзе. Импорт ключа либо JSON меняет настройки клиента.</p>
      <p class="small">Штатный <a href="https://docs.amnezia.org/ru/documentation/instructions/killswitch/">KillSwitch AmneziaVPN</a> на Windows, macOS и Linux реагирует на неожиданный обрыв. При ручном отключении он восстанавливает интернет. В стабильной версии 5.1.1.10 <a href="https://github.com/amnezia-vpn/amnezia-client/blob/5.1.1.10/client/ui/qml/Pages2/PageSettingsKillSwitch.qml#L116-L142">строгий переключатель скрыт и отключён</a>. Автозапуск приложения сам по себе оставляет окно до подключения.</p>

      <details class="platform-guide" id="strict-windows">
        <summary>Windows</summary>
        <ol>
          <li>Попросите администратора настроить Windows Defender Firewall для всех трёх профилей сети. В параметрах профилей включите блокировку исходящих без разрешающего правила и проверьте действующие разрешения из локальной политики и GPO.</li>
          <li>Разрешите выход через проверенный интерфейс туннеля, соединение процесса VPN только с его сервером и нужным портом, а также точные LAN и рабочие маршруты. Если интерфейс VLESS меняется, проверяйте его после обновления и перезапуска. Для доменных исключений используйте шлюз. Широкое явное правило Block перекрывает явные Allow.</li>
          <li>Оставьте политику включённой при выходе из AmneziaVPN и перезапуске Windows. Выполните <a href="#verify">проверку</a> на каждой используемой сети.</li>
        </ol>
        <p class="small"><a href="https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules">Приоритет правил Windows Firewall</a> · <a href="https://learn.microsoft.com/en-us/powershell/module/netsecurity/set-netfirewallprofile">Исходящая политика профилей Windows</a>.</p>
      </details>
      <details class="platform-guide" id="strict-macos">
        <summary>macOS</summary>
        <ol>
          <li>Используйте <a href="#gateway">управляемый шлюз</a>. Системный экран «Брандмауэр» управляет входящими соединениями.</li>
          <li>Для защиты на самом Mac администратор может установить постоянную политику PF с запретом исходящих на физических интерфейсах, кроме узких LAN, рабочих и управляющих соединений. Загрузите правила при старте до доступа к сети, сохраните системные и рабочие правила и привяжите разрешения к реальному интерфейсу туннеля.</li>
          <li>Проверьте блокировку до входа или запуска VPN, после ручного отключения и после смены Wi-Fi или Ethernet. Если порядок активации фильтра и интерфейсов не подтверждён, используйте шлюз.</li>
        </ol>
        <p class="small"><a href="https://support.apple.com/guide/security/firewall-security-in-macos-seca0e83763f/web">Назначение брандмауэра macOS</a> · <a href="https://developer.apple.com/documentation/technotes/tn3165-packet-filter-is-not-api">PF для администраторов</a> · Локальная справка <code>man pf.conf</code> и <code>man pfctl</code>.</p>
      </details>
      <details class="platform-guide" id="strict-android">
        <summary>Android</summary>
        <ol>
          <li>Импортируйте профиль и один раз подключитесь в AmneziaVPN. В системных настройках откройте VPN и настройки AmneziaVPN. Включите «Постоянная VPN» и «Блокировать соединения без VPN». Названия и путь зависят от устройства.</li>
          <li>Для полной блокировки уберите исключения по приложениям и адресам. В одном профиле Android активен один VPN-сервис. Если блокировка мешает LAN или рабочему туннелю, перенесите общую политику на управляемый шлюз или согласуйте отдельный рабочий профиль с администратором.</li>
          <li>Отключите туннель в приложении, оставляя обе системные настройки включёнными. Проверьте отказ или автоматическое переподключение без выхода через провайдера. Повторите при обрыве и после перезагрузки, на Wi-Fi и мобильной сети. Выключение системной блокировки или удаление профиля снимает защиту.</li>
        </ol>
        <p class="small"><a href="https://developer.android.com/develop/connectivity/vpn#always-on">Android Always-on и блокировка соединений</a>.</p>
      </details>
      <details class="platform-guide" id="strict-ios">
        <summary>iPhone и iPad</summary>
        <ol>
          <li>Для VLESS в AmneziaVPN или DefaultVPN используйте <a href="#gateway">управляемый шлюз</a>. Для мобильной сети и других Wi-Fi нужен отдельный управляемый путь. Выключите мобильные данные и не переходите в другую сеть при проверке защиты своего шлюза.</li>
          <li>Если нужна защита вне сети этого шлюза, обратитесь к администратору за Apple Always On VPN с управляемым IKEv2. Классический профиль требует supervision. В iOS и iPadOS 27 есть декларативный Always-on IKEv2 для Device Enrollment, которому supervision не требуется. Оба варианта требуют отдельного сервера и профиля IKEv2.</li>
          <li>Проверьте ручное отключение в VLESS-клиенте, обрыв, перезагрузку, переход между Wi-Fi и мобильной сетью. VPN On Demand отвечает за подключение при условиях профиля. Покрытие каждой сети подтверждайте тестом на отсутствие прямого выхода. На личном iPhone вне управляемой сети защита по этим инструкциям не настроена.</li>
        </ol>
        <p class="small"><a href="https://support.apple.com/en-euro/guide/deployment/dep00e2509ce/1/web/1.0">Профили IKEv2 и Always On у Apple</a> · <a href="https://github.com/amnezia-vpn/amnezia-client/blob/5.1.1.10/client/platforms/ios/ios_controller.mm#L781-L794">Инициализация VLESS в AmneziaVPN</a>.</p>
      </details>
      <details class="platform-guide" id="strict-linux">
        <summary>Linux</summary>
        <ol>
          <li>Попросите администратора настроить постоянный ruleset nftables семейства <code>inet</code>. В <code>output</code> примените запрет по умолчанию, разрешив выход через TUN, узкое соединение процесса VPN до сервера, согласованные LAN и рабочую сеть. Для шлюза аналогично фильтруйте <code>forward</code> и исходящие соединения локального прокси в <code>output</code>.</li>
          <li>Установите правила до появления внешней сети. Например, в Ubuntu используйте <code>nftables.service</code> для загрузки <code>/etc/nftables.conf</code>. Согласуйте порядок запуска с сетью и VPN, проверьте существующие таблицы и не сбрасывайте рабочие политики. Фильтруйте IPv4 и IPv6, оставив подсистему IPv6 включённой.</li>
          <li>Проверьте <a href="#verify">блокировку</a> после ручной остановки, обрыва и перезагрузки. При пересоздании интерфейса сохраните запрет до появления разрешённого маршрута.</li>
        </ol>
        <p class="small"><a href="https://documentation.ubuntu.com/security/security-features/network/firewall/nftables/">Постоянная конфигурация nftables в Ubuntu</a> · <a href="https://wiki.nftables.org/wiki-nftables/index.php/Netfilter_hooks">Выбор цепочек Netfilter</a>.</p>
      </details>
    </section>

    <section id="gateway">
      <h2>Политика на управляемом шлюзе</h2>
      <p>Настройку выполняет администратор сети. Начните с резервной копии правил и локального доступа к шлюзу. Убедитесь, что на шлюзе есть клиент для нужного протокола и формата профиля. Для VLESS нужен совместимый шлюз с TUN. Обычный SOCKS или HTTP-прокси покрывает только настроенные приложения.</p>
      <p>Для правил по доменам запустите основной VPN на самом шлюзе. Подключайте устройства к защищённой сети шлюза без второго VPN на весь трафик: шлюзу нужно видеть назначения, чтобы отделить прямые запросы. Сначала проверьте фильтр шлюза, затем переключите устройства. Рабочие туннели оставляйте только для согласованных маршрутов.</p>
      <ol>
        <li><strong>Закройте прямой выход по умолчанию.</strong> Для устройств под защитой уберите общее перенаправление LAN → WAN, включая WAN6. Разрешите маршрут в отдельную зону VPN. Настройте отбрасывание при недоступной таблице VPN и оставьте запрет в firewall, чтобы системный маршрут не стал запасным.</li>
        <li><strong>Разрешите служебные и локальные соединения.</strong> Для запуска туннеля разрешите самому клиенту VPN выход только к его точному серверу, порту и протоколу. Отдельно внесите необходимые DHCP/NDP, точные LAN-адреса и порты, рабочий туннель и его DNS для рабочих зон.</li>
        <li><strong>Задайте проверяемый список прямого выхода.</strong> Начальный публичный список пуст. Для каждого согласованного сервиса запишите владельца, точное имя хоста или выделенный адрес, необходимые порты, обоснование, дату пересмотра и контрольный запрос. Сверьте необходимые зависимости и IPv4/IPv6. Утверждение одного сайта не разрешает соседние сайты, весь суффикс или CDN.</li>
        <li><strong>Примените запрет раньше разрешения.</strong> Если сервис требует VPN или его назначение нельзя проверить, отправляйте его только через VPN и блокируйте при обрыве. Публичные исключения направляйте через шлюз, который проверяет фактическое назначение. Если разрешение относится к имени, проверяйте целевой хост на уровне приложения и используйте DNS шлюза. Один IP, имя из CONNECT или SNI сами по себе не подтверждают назначение за общим CDN. При ECH или любом другом неоднозначном случае оставьте направление только через VPN. Для адресных правил допустим выделенный, подтверждённый IP с заданным портом.</li>
        <li><strong>Закройте обходы на прямом канале.</strong> Для трафика устройств запретите произвольные подключения к IP, чужой DNS (UDP/TCP 53, DoT и DoH), прямой QUIC по UDP 443 и общий прокси. Служебное соединение VPN регулируется отдельным правилом для его процесса и сервера. Маршрутизируйте DNS за пределами списков через VPN, локальный и рабочий DNS оставьте для своих зон, а служебное разрешение имени сервера ограничьте доверенным резолвером или используйте согласованный адрес сервера. Ведите журнал выбора маршрута без ключей и содержимого запросов.</li>
        <li><strong>Запускайте фильтр раньше сети.</strong> Загружайте правила в проверенном виде, храните предыдущую утверждённую версию и применяйте изменения атомарно. При сбое обновления оставьте последнюю утверждённую политику. Если политики нет, оставьте прямой выход закрытым. Проверьте уже установленные соединения, перезагрузку, ручную остановку и обрыв туннеля.</li>
      </ol>
      <p class="small"><a href="https://openwrt.org/docs/guide-user/firewall/firewall_configuration">Зоны и направления firewall OpenWrt</a> · <a href="https://openwrt.org/docs/guide-user/services/vpn/wireguard/extras#kill_switch">Пример отдельной зоны VPN у OpenWrt на WireGuard</a>.</p>
      <details>
        <summary>Примеры сервисов, для которых прямой выход закрыт</summary>
        <p>При проверке конфликтов исключений используйте следующие суффиксы как контрольные примеры. Сопоставляйте полные DNS-метки и проверяйте общую инфраструктуру отдельно. Список зависит от сервиса. Все прочие интернет-назначения вне утверждённых исключений тоже требуют VPN.</p>
        <ul>
          <li>ChatGPT и Codex: <code>chatgpt.com</code>, <code>openai.com</code>, <code>oaistatic.com</code>, <code>oaiusercontent.com</code>. <a href="https://help.openai.com/en/articles/9247338-network-recommendations-for-chatgpt-errors-on-web-and-apps">Сетевые требования</a> · <a href="https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories">Доступность</a>.</li>
          <li>Claude и Claude Code: <code>claude.ai</code>, <code>claude.com</code>, <code>anthropic.com</code>, <code>claudeusercontent.com</code>, <code>claudemcpcontent.com</code>. <a href="https://code.claude.com/docs/en/network-config">Сетевые требования</a> · <a href="https://www.anthropic.com/legal/supported-regions">Доступность</a>.</li>
        </ul>
      </details>
    </section>

    <section id="verify">
      <h2>Проверка маршрутов и защиты</h2>
      <p>Проводите проверку на своём устройстве или тестовом шлюзе. Используйте контрольные домены и адреса без личных данных. До начала запишите ожидаемый интерфейс, провайдера, рабочий DNS и допустимые исключения. Для каждого шага откройте новое соединение, чтобы кеш и старые сессии не скрыли результат.</p>
      <ol>
        <li><strong>VPN включён.</strong> Обычный сайт и проверяемый сервис с ограничением RU-IP идут через VPN. Согласованный прямой RU-сервис выходит через WAN провайдера, если он есть в списке. Одобренные локальные и рабочие ресурсы доступны по своим маршрутам.</li>
        <li><strong>Ручное отключение, обрыв, перезапуск.</strong> Проверяйте тот VPN, который обслуживает весь трафик: на устройстве или шлюзе. Повторите проверки отдельно после ручного отключения, при недоступном VPN-сервере с работающей внешней сетью и после перезапуска, в том числе до установления туннеля. Трафик вне разрешённых исключений должен блокироваться. Если VPN восстановился сразу, проверьте журнал в промежутке между отключением и восстановлением. Повторите на каждой используемой сети.</li>
        <li><strong>DNS.</strong> Запросите новый контрольный домен и проверьте резолвер и интерфейс в журнале либо захвате трафика на WAN. VPN-only запросы не должны уходить к провайдеру. Проверьте обычный DNS, защищённый DNS в браузере и запрос рабочего домена через назначенный рабочий DNS. Повторите с туннелем и без него.</li>
        <li><strong>IPv4 и IPv6.</strong> Проверьте обе версии IP, включая сеть с рабочим IPv6 и подключение к контрольному IP без DNS. Проверьте согласованные IPv6-исключения отдельно. Вне этих исключений IPv6 проходит только через подтверждённый туннель и блокируется при его отсутствии. Проверьте, что браузер и приложения не выходят через прямой QUIC.</li>
        <li><strong>Конфликт исключений.</strong> На тестовом правиле проверьте, что при совпадении с запретом прямого выхода побеждает запрет. Проверьте устройства LAN и рабочие ресурсы при включении и выключении каждого туннеля и после смены сети. При конфликте уберите пересечение адресов или перенесите политику на шлюз.</li>
      </ol>
      <p class="callout">Если обычный запрос прошёл через провайдера без VPN, не используйте режим как защиту. Исправьте маршруты или фильтр и повторите все проверки, включая перезапуск.</p>
    </section>

    <section id="lan">
      <h2>Локальные устройства и рабочие туннели</h2>
      <p>Сначала проверьте точный адрес устройства при активном VPN. Если нужен обход к принтеру, NAS или АТС, согласуйте адрес, сетевой интерфейс и нужный порт. Для AmneziaVPN можно импортировать список точных частных IPv4. Для DefaultVPN и для Android с блокировкой без VPN используйте управляемый шлюз, если локальный доступ не работает.</p>
      <details id="lan-tool">
        <summary>Подготовить JSON для AmneziaVPN</summary>
        <p>Используйте адреса только своей согласованной локальной сети. Адресная запись Amnezia действует для всех приложений и портов. Если исключение должно ограничиваться конкретным портом или интерфейсом, настройте фильтр устройства или шлюза.</p>
        <div id="lan-tools" hidden>
          <label for="lan-addresses">Точные IPv4, по одному адресу в строке</label>
          <textarea id="lan-addresses" rows="3" maxlength="2048" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="192.168.1.50" aria-describedby="lan-status"></textarea>
          <button class="button primary" type="button" id="lan-download">${icon('download')} Скачать JSON для AmneziaVPN</button>
          <p id="lan-status" role="status"></p>
        </div>
        <ol>
          <li>Сохраните текущий список исключений, отключите VPN в приложении и откройте «Раздельное туннелирование по сайтам».</li>
          <li>Выберите режим, в котором адреса из списка открываются без VPN. В меню выберите добавление импортированных сайтов к существующим и откройте JSON.</li>
          <li>Подключитесь. Проверьте точный локальный ресурс, рабочий туннель и обычный сайт. Если импорт конфликтует с текущим режимом, восстановите прежний список.</li>
        </ol>
        <p class="small"><a href="https://docs.amnezia.org/ru/documentation/instructions/vpn-split-tunneling/">Импорт списка исключений AmneziaVPN</a>.</p>
      </details>
      <h3>Рабочая сеть</h3>
      <p>Сохраните маршруты и DNS рабочего клиента для конкретных разрешённых подсетей и доменов. Проверьте, что LAN, адрес туннельного сервера, Tailscale и NetBird не используют пересекающиеся маршруты. Для NetBird можно выбрать отдельный диапазон по согласованию с администратором до добавления устройств. Оставьте рабочий DNS только для его доменов. Не добавляйте весь <code>100.64.0.0/10</code> или все частные подсети в исключения и не включайте рабочий exit node как универсальный обход. Если два клиента не могут работать вместе, перенесите маршруты на управляемый шлюз или согласуйте поддерживаемую схему с администратором.</p>
      <p class="small"><a href="https://tailscale.com/docs/reference/faq/other-vpns">Tailscale и другие VPN</a> · <a href="https://docs.netbird.io/manage/settings/networks">Диапазон NetBird</a>.</p>
    </section>
    </article>
  </main>
  <script>
    (() => {
      const byId = id => document.getElementById(id);
      const toc = Array.from(document.querySelectorAll('.contents-links a'), link => ({
        link,
        section: byId(link.hash.slice(1)),
      }));

      let activeSection = toc[0];

      function openLinkedDetails() {
        const target = byId(location.hash.slice(1));
        if (target instanceof HTMLDetailsElement) target.open = true;
      }

      function highlightSection() {
        let current = toc[0];
        if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
          current = toc.at(-1);
        } else {
          for (const item of toc) {
            if (item.section.getBoundingClientRect().top > innerHeight * .16) break;
            current = item;
          }
        }
        if (current === activeSection) return;
        activeSection.link.removeAttribute('aria-current');
        current.link.setAttribute('aria-current', 'location');
        activeSection = current;
      }

      openLinkedDetails();
      highlightSection();
      window.addEventListener('hashchange', openLinkedDetails);
      window.addEventListener('scroll', highlightSection, { passive: true });
      window.addEventListener('resize', highlightSection);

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
    })();
  </script>
</body>
</html>`;
