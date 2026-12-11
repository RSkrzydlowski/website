/* Logika strony SP14: menu, układy, routing podstron (#/...), panel prototypu.
   Treść podstron jest w js/content.js (window.SP14). */
{
  const REK = '2027/2028'; // rok rekrutacji – zmieniany w jednym miejscu
  const S = window.SP14 || {
    PAGES: {},
    CATS: {},
    POSTS: [],
    U: (p) => p,
    F: (p) => p,
    docs: () => '',
  };
  const R = (s) => '#/' + s; // podstrony tej strony – nic nie prowadzi już do starej witryny
  const URL = {
    bip: 'http://oswiata.bip-pabianice.pl/?cid=73',
    fb: 'https://www.facebook.com/sp14pabianice/',
    dziennik: R('e-dziennik'),
    dzwonki: R('dzwonki'),
    grono: R('rada-pedagogiczna'),
    news: R('aktualnosci'),
    rek: R('rekrutacja'),
    rodo: R('rodo'),
  };
  // [nazwa, adres] – '#' tam, gdzie strona nie ma jeszcze podstrony
  const MENU = [
    {
      t: 'Szkoła',
      ic: 'school',
      sub: [
        ['Rada Pedagogiczna', URL.grono],
        ['Dzwonki', URL.dzwonki],
        ['Biblioteka', R('biblioteka')],
        ['Opieka medyczna', R('opieka-medyczna')],
        ['Dokumenty: statut, regulaminy', R('dokumenty')],
      ],
    },
    { t: 'Aktualności', ic: 'news', u: URL.news, sub: [] },
    {
      t: 'Dla uczniów',
      ic: 'student',
      sub: [
        ['Kalendarz roku szkolnego', R('kalendarz')],
        ['Plan lekcji', URL.dziennik],
        ['Samorząd Uczniowski', '#'],
        ['Standardy Ochrony Małoletnich', R('standardy-ochrony')],
      ],
    },
    {
      t: 'Dla rodziców',
      ic: 'family',
      sub: [
        ['Rada Rodziców', R('rada-rodzicow')],
        ['Harmonogram zebrań', R('harmonogram-zebran')],
        ['Pedagog, pedagog specjalny, psycholog', R('pedagog')],
        ['Świetlica', R('swietlica')],
        ['Stołówka i jadłospis', R('stolowka')],
        ['Problemy czasu dojrzewania', '#'],
      ],
    },
    { t: 'Rekrutacja ' + REK, ic: 'sign', u: URL.rek, sub: [] },
    { t: 'E-dziennik', ic: 'book', u: URL.dziennik, sub: [] },
    {
      t: 'Nasze projekty',
      ic: 'star',
      sub: [
        ['Na skrzydłach wiedzy – projekt unijny', R('na-skrzydlach-wiedzy')],
        ['Projekt FERS', R('projekt-fers')],
        ['Laboratoria Przyszłości', R('laboratoria-przyszlosci')],
        ['eTwinning', R('etwinning')],
      ],
    },
    { t: 'Zamówienia publiczne', ic: 'doc', u: R('zamowienia-publiczne'), sub: [] },
    { t: 'Kontakt', ic: 'phone', u: '#kontakt', sub: [['Adres, telefon, e-mail', '#kontakt']] },
  ];
  // pierwsze wpisy z kategorii Aktualności (content.js); x = krótki opis na stronę główną
  const cut = (s, n) => (s.length > n ? s.slice(0, s.lastIndexOf(' ', n)) + '…' : s);
  const NEWS = S.POSTS.filter((p) => p.c === 'aktualnosci')
    .slice(0, 5)
    .map((p) => ({
      s: p.id,
      d: p.d,
      t: p.t.replace(/[„”]/g, ''),
      x: p.x || cut(p.b[0] || '', 140),
    }));
  const INFO = [
    ['Godziny pracy sekretariatu', R('sekretariat')],
    ['Pedagog i psycholog', R('pedagog')],
    ['Opieka medyczna', R('opieka-medyczna')],
    ['Grono pedagogiczne 2026/2027', URL.grono],
    ['Ubezpieczenie uczniów', 'http://oswiata.bip-pabianice.pl/?cid=76'],
    ['Jadłospis', R('jadlospis')],
  ];
  // Trzeci element = true: zdjęcie tylko lokalne (w .gitignore, nie ma go na serwerze)
  const IS_LOCAL = ['localhost', '127.0.0.1', '[::1]', ''].includes(location.hostname);
  const HERO = [
    ['hero-3-school.jpg', 'Budynek szkoły od strony wejścia głównego'],
    ['hero-1-P1220340.jpg', 'Uczniowie podczas wycieczki klasowej nad rzeką', true],
    ['hero-2-sw2.jpg', 'Grupowe zdjęcie uczniów w sali', true],
    ['hero-4-sw3.jpg', 'Sala świetlicy', true],
    ['hero-5-dining-room.jpg', 'Szkolna jadalnia'],
    ['hero-6-senso.jpg', 'Sala do integracji sensorycznej'],
  ].filter((h) => IS_LOCAL || !h[2]);
  const heroPhoto = (cls = '') =>
    `<figure class="hero-photo${cls ? ' ' + cls : ''}" role="group" aria-roledescription="karuzela" aria-label="Zdjęcia szkoły">${HERO.map((h, i) => `<img src="img/${h[0]}" width="811" height="456" alt="${h[1]}"${i ? ' loading="lazy" aria-hidden="true"' : ' class="on" fetchpriority="high"'}>`).join('')}<div class="hs-ctrl"><button class="hs-play" type="button" aria-label="Zatrzymaj pokaz zdjęć">❚❚</button>${HERO.map((h, i) => `<button class="hs-dot" type="button" data-i="${i}" aria-label="Zdjęcie ${i + 1} z ${HERO.length}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div></figure>`;
  const PALETTES = [
    { n: 'Granat + czerwień', p: '#14285f', a: '#c8102e' },
    { n: 'Bordo + złoto', p: '#6e1423', a: '#c9982c' },
    { n: 'Bordo + granat', p: '#7a1a2a', a: '#1f3d8f' },
    { n: 'Granat + złoto', p: '#13294b', a: '#d4a72c' },
    { n: 'Grafit + czerwień', p: '#2a2f3a', a: '#d0202e' },
  ];
  const ext = (u) => (/^https?:/.test(u) ? ' rel="noopener"' : '');
  const lk = (t, u) => `<a href="${u}"${ext(u)}>${t}</a>`;
  const ic = (n) => `<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const slug = (s) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/ł/g, 'l')
      .replace(/[^a-z0-9]+/g, '-');
  const crest = `<img class="crest" src="img/logo-staszic.png" width="54" height="66" alt="">`;
  const logo = `<a class="logo" href="#/">${crest}<div><strong>Szkoła Podstawowa nr 14</strong><span>im. Stanisława Staszica w Pabianicach</span></div></a>`;
  const util = `<div class="util"><div class="wrap">
<a class="bip" href="${URL.bip}" rel="noopener" aria-label="Biuletyn Informacji Publicznej"><b>BIP</b>Biuletyn Informacji Publicznej</a>
<a href="${URL.fb}" rel="noopener" aria-label="Szkoła na Facebooku"><span class="fb">${ic('fb')}</span>Facebook</a>
<div class="acc" role="group" aria-label="Ułatwienia dostępu"><span class="sr">Rozmiar tekstu</span>
<button data-fs="100" aria-label="Tekst normalny">A</button><button data-fs="112" aria-label="Tekst większy">A+</button><button data-fs="125" aria-label="Tekst największy">A++</button>
<button data-hc>Kontrast</button></div></div></div>`;
  const building = `<svg viewBox="0 0 480 320" role="img" aria-label="Rysunek budynku szkoły">
<defs><pattern id="win" width="32" height="40" patternUnits="userSpaceOnUse"><rect x="5" y="6" width="22" height="28" rx="2" class="bp"/><rect x="5" y="6" width="22" height="3" class="bpl"/><rect x="15" y="6" width="2" height="28" class="bw"/></pattern></defs>
<ellipse cx="240" cy="300" rx="235" ry="14" fill="#000" opacity=".22"/>
<rect x="72" y="134" width="336" height="166" class="bw"/><rect x="360" y="134" width="48" height="166" fill="#000" opacity=".07"/>
<rect x="64" y="122" width="352" height="14" class="ba"/>
<rect x="84" y="150" width="96" height="120" fill="url(#win)"/><rect x="300" y="150" width="96" height="120" fill="url(#win)"/>
<rect x="196" y="82" width="88" height="218" class="bw2"/><polygon points="186,84 240,40 294,84" class="ba"/><polygon points="240,40 294,84 260,84" fill="#000" opacity=".12"/>
<circle cx="240" cy="110" r="15" fill="#fff" stroke="var(--p)" stroke-width="3"/><path d="M240 101v9l6 4" stroke="var(--p)" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<rect x="210" y="140" width="60" height="24" rx="3" class="ba"/><text x="240" y="157" text-anchor="middle" font-family="Lexend" font-weight="700" font-size="13" fill="var(--on-a)">SP 14</text>
<rect x="212" y="178" width="22" height="28" rx="2" class="bp"/><rect x="246" y="178" width="22" height="28" rx="2" class="bp"/>
<path d="M214 300v-50a26 26 0 0 1 52 0v50z" class="bp"/><path d="M240 224v76" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
<line x1="240" y1="40" x2="240" y2="6" stroke="#fff" stroke-width="2.5"/><rect x="241" y="7" width="28" height="9" fill="#fff"/><rect x="241" y="16" width="28" height="9" fill="#dc143c"/>
<rect x="34" y="250" width="7" height="50" fill="#5b3a26"/><circle cx="38" cy="232" r="30" fill="#3d8a58"/><circle cx="48" cy="222" r="16" fill="#5aa874"/>
<rect x="440" y="258" width="7" height="42" fill="#5b3a26"/><circle cx="444" cy="242" r="25" fill="#3d8a58"/><circle cx="452" cy="234" r="12" fill="#5aa874"/>
</svg>`;
  const events = `<div class="card"><h3>${ic('doc')}Ważne informacje</h3><ul class="links">${INFO.map((i) => `<li>${lk(i[0], i[1])}</li>`).join('')}</ul></div>`;
  const bells = `<div class="card"><h3>${ic('clock')}Dzwonki</h3><p class="card-txt">Godziny lekcji i przerw w roku szkolnym 2026/2027.</p><a class="btn btn-a" href="${URL.dzwonki}">${ic('doc')}Plan dzwonków (PDF)</a></div>`;
  const contactList = `<ul class="contact"><li>${ic('pin')}<span>ul. Ostatnia 15a<br>95-200 Pabianice</span></li><li>${ic('phone')}<span>tel. 42 215 62 53<br>fax 42 215 60 10</span></li><li>${ic('mail')}<span>sekretariat@spnr14pabianice.pl</span></li><li>${ic('clock')}<span>Sekretariat: pn–pt 7:30–15:30<br>interesanci do 15:00</span></li></ul>`;
  const contact = `<div class="card" id="kontakt"><h3>${ic('phone')}Kontakt</h3>${contactList}</div>`;
  const MAP_Q = encodeURIComponent('Ostatnia 15a, 95-200 Pabianice');
  const MAP_DIR = `https://www.google.com/maps/dir/?api=1&destination=${MAP_Q}`;
  const MAP_IFRAME = `<iframe src="https://www.google.com/maps?q=${MAP_Q}&z=16&output=embed" title="Mapa dojazdu do Szkoły Podstawowej nr 14 w Pabianicach" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
  const footer = `<footer><div class="wrap">
<div>${logo}</div>
<div><h3>Kontakt</h3>${contactList}</div>
<div><h3>Na skróty</h3><ul>${[
    ['Rekrutacja ' + REK, URL.rek],
    ['E-dziennik', URL.dziennik],
    ['Jadłospis', R('jadlospis')],
    ['Galerie zdjęć', R('galerie')],
    ['Oferty pracy', R('oferty-pracy')],
    ['Deklaracja dostępności', R('deklaracja-dostepnosci')],
    ['Ochrona danych osobowych', URL.rodo],
  ]
    .map((i) => `<li>${lk(i[0], i[1])}</li>`)
    .join('')}</ul></div>
<div class="map">${MAP_IFRAME}<a class="map-link" href="${MAP_DIR}" rel="noopener">${ic('pin')}Wyznacz trasę w Google Maps</a></div>
<p class="copy">© 2026 Szkoła Podstawowa nr 14 im. Stanisława Staszica w Pabianicach</p></div></footer>`;
  const tileHTML = (m) =>
    `<a class="tile" href="${m.u || (m.sub[0] ? m.sub[0][1] : '#')}"${ext(m.u || '')}>${ic(m.ic)}<h3>${m.t}</h3>${
      m.sub.length
        ? `<ul>${m.sub
            .slice(0, 3)
            .map((s) => `<li>${s[0]}</li>`)
            .join('')}${m.sub.length > 3 ? `<li>i ${m.sub.length - 3} więcej…</li>` : ''}</ul>`
        : ''
    }</a>`;

  const HEAD = {
    kafelki: () =>
      `${util}<header class="l1-head inv-no"><div class="wrap">${logo}<nav class="l1-quick" aria-label="Szybkie linki">${[
        ['Aktualności', URL.news],
        ['Rekrutacja ' + REK, URL.rek],
        ['E-dziennik', URL.dziennik],
        ['Kontakt', '#kontakt'],
      ]
        .map((i) => lk(i[0], i[1]))
        .join('')}</nav></div></header>`,
    sidebar: () =>
      `${util}<header class="l2-head inv"><div class="wrap">${logo}<a class="btn btn-a" href="${URL.dziennik}">${ic('book')}E-dziennik</a></div></header>`,
    topbar:
      () => `${util}<header class="l3-head"><div class="wrap">${logo}<a class="btn btn-a l3-ed" href="${URL.dziennik}">${ic('book')}E-dziennik</a><button class="burger" aria-expanded="false" aria-controls="tnav" aria-label="Menu">${ic('menu')}</button></div>
<nav class="tnav" id="tnav" aria-label="Menu główne"><ul class="wrap">${MENU.filter(
        (m) => m.t !== 'E-dziennik',
      )
        .map(
          (m) =>
            `<li class="${m.sub.length ? 'has' : ''}"><a href="${m.u || '#'}"${ext(m.u || '')}>${m.t.replace(' ' + REK, '')}</a>${m.sub.length ? `<ul class="drop">${m.sub.map((s) => `<li>${lk(s[0], s[1])}</li>`).join('')}</ul>` : ''}</li>`,
        )
        .join('')}</ul></nav></header>`,
  };
  const sideNav = (cur = null) =>
    `<nav class="side-nav" aria-label="Menu główne"><h2>${ic('menu')}Menu</h2>${MENU.map((m, i) => (m.sub.length ? `<details${(cur ? m.sub.some((x) => x[1] === R(cur)) : i === 0) ? ' open' : ''}><summary>${ic(m.ic)}${m.t}</summary><ul>${m.sub.map((s) => `<li>${lk(s[0], s[1])}</li>`).join('')}</ul></details>` : `<a href="${m.u}"${ext(m.u)}${cur && m.u === R(cur) ? ' aria-current="page"' : ''}>${ic(m.ic)}${m.t}</a>`)).join('')}</nav>`;

  /* ---------- podstrony (#/adres) ---------- */
  const route = () => {
    const h = decodeURIComponent(location.hash);
    return h.startsWith('#/') ? h.slice(2).replace(/\/+$/, '') : null;
  };
  // Zastępcza grafika (mock), gdy wpis nie ma zdjęcia albo plik się nie wczytał
  const MOCK =
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120"><g fill="none" stroke="#8a93a8" stroke-width="3" stroke-linejoin="round" opacity=".7"><rect x="50" y="35" width="60" height="46" rx="6"/><circle cx="68" cy="51" r="6"/><path d="M52 77l18-17 12 11 9-8 17 14"/></g></svg>',
    );
  const img = (p, alt) => `<img src="${p ? S.F(p) : MOCK}" alt="${alt}" loading="lazy"${p ? '' : ' class="mock"'}>`;
  document.addEventListener(
    'error',
    (e) => {
      const t = e.target;
      if (t.tagName !== 'IMG' || t.classList.contains('mock') || t.closest('.hero-photo')) return;
      t.classList.add('mock');
      t.src = MOCK;
      const a = t.closest('.gallery a');
      if (a) a.removeAttribute('href');
    },
    true,
  );
  const crumbs = (c) =>
    `<nav class="crumbs" aria-label="Jesteś tutaj"><a href="#/">Strona główna</a>${c.map((x, i) => `<span aria-hidden="true">›</span>${i === c.length - 1 ? `<span aria-current="page">${x[0]}</span>` : x[1] ? `<a href="${x[1]}">${x[0]}</a>` : `<span>${x[0]}</span>`}`).join('')}</nav>`;
  const postHTML = (p) => {
    const [hero, ...rest] = p.i || [];
    const c = S.CATS[p.c];
    return `${p.d ? `<span class="date">${p.d}</span>` : ''}${hero ? `<img class="post-hero" src="${S.F(hero)}" alt="${p.t.replace(/"/g, '')}">` : ''}${p.b.map((x) => `<p>${x}</p>`).join('')}
${p.l && p.l.length ? `<h2>Załączniki i linki</h2>${S.docs(p.l)}` : ''}
${rest.length ? `<h2>Galeria</h2><ul class="gallery">${rest.map((g, i) => `<li><a href="${S.F(g)}" target="_blank" rel="noopener">${img(g, 'Zdjęcie ' + (i + 1) + ' z ' + rest.length)}</a></li>`).join('')}</ul>` : ''}
<p class="back"><a class="more" href="${R(p.c)}">← ${c.t}</a></p>`;
  };
  const listHTML = (k, c) =>
    `${c.x ? `<p class="lead">${c.x}</p>` : ''}<div class="plist">${S.POSTS.filter((p) => p.c === k)
      .map(
        (p) =>
          `<article><div class="pimg">${img(p.i && p.i[0], '')}</div><div class="ptx">${p.d ? `<span class="date">${p.d}</span>` : ''}<h2><a href="${R('wpis/' + p.id)}">${p.t}</a></h2><p>${cut(p.x || p.b[0] || '', 180)}</p></div></article>`,
      )
      .join('')}</div>`;
  function pageData(r) {
    if (r.startsWith('wpis/')) {
      const p = S.POSTS.find((x) => x.id === r.slice(5));
      if (!p) return null;
      const c = S.CATS[p.c];
      return { t: p.t, cr: [...(c.sec ? [[c.sec]] : []), [c.t, R(p.c)], [p.t]], h: postHTML(p) };
    }
    if (S.CATS[r]) {
      const c = S.CATS[r];
      return { t: c.t, cr: [...(c.sec ? [[c.sec]] : []), [c.t]], h: listHTML(r, c) };
    }
    const g = S.PAGES[r];
    return g ? { t: g.t, cr: [...(g.sec ? [[g.sec]] : []), [g.t]], h: g.h } : null;
  }
  function subpage(r) {
    const d = pageData(r) || {
      t: 'Nie ma takiej strony',
      cr: [['Nie znaleziono']],
      h: '<p>Ta podstrona nie istnieje. <a href="#/">Wróć na stronę główną</a>.</p>',
    };
    document.title = d.t + ' – SP14 Pabianice';
    const body = `<article class="page">${crumbs(d.cr)}<h1 tabindex="-1">${d.t}</h1>${d.h}</article>`;
    return st.layout === 'sidebar'
      ? `${HEAD.sidebar()}<div class="wrap sub-grid">${sideNav(r)}<main id="tresc">${body}</main></div>${footer}`
      : `${HEAD[st.layout]()}<main id="tresc" class="wrap sub-wrap">${body}</main>${footer}`;
  }

  const L = {
    kafelki: () => `${HEAD.kafelki()}
<main><section class="l1-band"><div class="wrap"><h1>Witamy w SP14</h1><p>Szkoła Podstawowa nr 14 im. Stanisława Staszica w Pabianicach</p><nav class="tiles" aria-label="Menu główne">${MENU.map(tileHTML).join('')}</nav></div></section>
<section class="sec"><div class="wrap l1-grid"><div>${heroPhoto('in-page')}<h2>Aktualności</h2><div class="nlist">${NEWS.map((n) => `<article><div class="thumb">${ic('news')}</div><div><span class="date">${n.d}</span><h3>${n.t}</h3><p>${n.x}</p><a class="more" href="${R('wpis/' + n.s)}">Czytaj więcej ${ic('arrow')}</a></div></article>`).join('')}</div><p><a class="btn btn-o l1-all" href="${URL.news}">Wszystkie aktualności ${ic('arrow')}</a></p></div>
<aside class="l1-side">${contact}${bells}${events}</aside></div></section></main>${footer}`,

    sidebar: () => `${HEAD.sidebar()}
<div class="wrap l2-grid">${sideNav()}
<main class="l2-main">${heroPhoto('in-page')}<h1>Aktualności</h1>${NEWS.map((n, i) => `<article class="post">${i === 0 ? `<div class="thumb">${ic('news')}</div>` : ''}<div><span class="date">${n.d}</span><h3>${n.t}</h3><p>${n.x}</p><a class="more" href="${R('wpis/' + n.s)}">Czytaj więcej ${ic('arrow')}</a></div></article>`).join('')}</main>
<aside class="l2-aside"><a class="big-btn" href="${URL.rek}">${ic('sign')}<span>Rekrutacja ${REK}<small>Zasady, terminy, wnioski</small></span></a>${events}${bells}${contact}</aside></div>${footer}`,

    topbar: () => `${HEAD.topbar()}
<main><section class="l3-hero"><div class="wrap"><div><h1>Szkoła Podstawowa nr&nbsp;14 im.&nbsp;Stanisława Staszica</h1><p>ul. Ostatnia 15a, Pabianice · tel. 42 215 62 53</p>
<div class="cta"><a class="btn btn-a" href="${URL.rek}">${ic('sign')}Rekrutacja ${REK}</a><a class="btn btn-o" href="${URL.dziennik}">${ic('book')}E-dziennik</a></div></div>${heroPhoto()}</div></section>
<div class="wrap"><nav class="qlinks" aria-label="Na skróty">${[
      ['cal', 'Plan lekcji', 'E-dziennik', URL.dziennik],
      ['clock', 'Dzwonki', 'Godziny lekcji (PDF)', URL.dzwonki],
      ['family', 'Rada Rodziców', 'Informacje dla rodziców', R('rada-rodzicow')],
      ['doc', 'Dokumenty', 'Statut i regulaminy', R('dokumenty')],
    ]
      .map((q) => `<a href="${q[3]}">${ic(q[0])}<strong>${q[1]}</strong><span>${q[2]}</span></a>`)
      .join('')}</nav></div>
<section class="sec"><div class="wrap"><h2>Aktualności</h2><div class="ncards">${NEWS.slice(0, 3)
      .map(
        (n) =>
          `<article><div class="thumb">${ic('news')}</div><div><span class="date">${n.d}</span><h3>${n.t}</h3><p>${n.x}</p><a class="more" href="${R('wpis/' + n.s)}">Czytaj więcej ${ic('arrow')}</a></div></article>`,
      )
      .join('')}</div></div></section>
<section class="sec l3-par"><div class="wrap"><h2>Informacje praktyczne</h2><div class="grid">${contact}${bells}${events}</div></div></section></main>${footer}`,
  };

  const root = document.documentElement,
    site = document.getElementById('site');
  const store = {
    get: (k) => {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    set: (k, v) => {
      try {
        localStorage.setItem(k, v);
      } catch (e) {}
    },
  };
  const lum = (h) => {
    const c = [1, 3, 5]
      .map((i) => parseInt(h.substr(i, 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const onCol = (h) => {
    const l = lum(h);
    return 1.05 / (l + 0.05) >= (l + 0.05) / 0.05 || 1.05 / (l + 0.05) >= 4.5 ? '#fff' : '#111';
  };
  let st = { layout: 'kafelki', p: PALETTES[0].p, a: PALETTES[0].a, fs: '100', hc: false };
  try {
    Object.assign(st, JSON.parse(store.get('sp14') || '{}'));
  } catch (e) {}
  const fromHash = () => {
    const h = location.hash.slice(1);
    if (L[h]) st.layout = h;
  };
  fromHash();

  function colors() {
    root.style.setProperty('--p', st.p);
    root.style.setProperty('--a', st.a);
    root.style.setProperty('--on-p', onCol(st.p));
    root.style.setProperty('--on-a', onCol(st.a));
    document.getElementById('cp').value = st.p;
    document.getElementById('ca').value = st.a;
    const m = PALETTES.find((x) => x.p === st.p && x.a === st.a);
    document.getElementById('pn').textContent = m ? m.n : 'Własne kolory';
    document
      .querySelectorAll('#sw button')
      .forEach((b, i) => b.setAttribute('aria-pressed', m === PALETTES[i]));
  }
  function access() {
    root.style.fontSize = st.fs + '%';
    root.classList.toggle('hc', st.hc);
    site
      .querySelectorAll('[data-fs]')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.fs === st.fs));
    site.querySelectorAll('[data-hc]').forEach((b) => b.setAttribute('aria-pressed', st.hc));
  }
  let hsTimer = null;
  function slider() {
    clearInterval(hsTimer);
    const f = site.querySelector('.hero-photo');
    if (!f) return;
    const imgs = [...f.querySelectorAll('img')],
      dots = [...f.querySelectorAll('.hs-dot')],
      play = f.querySelector('.hs-play');
    let cur = 0,
      userPaused = matchMedia('(prefers-reduced-motion: reduce)').matches,
      hold = false;
    const show = (n) => {
      cur = (n + imgs.length) % imgs.length;
      imgs.forEach((im, i) => {
        im.classList.toggle('on', i === cur);
        i === cur ? im.removeAttribute('aria-hidden') : im.setAttribute('aria-hidden', 'true');
      });
      dots.forEach((d, i) => d.setAttribute('aria-current', i === cur));
    };
    const ui = () => {
      play.textContent = userPaused ? '▶' : '❚❚';
      play.setAttribute('aria-label', userPaused ? 'Wznów pokaz zdjęć' : 'Zatrzymaj pokaz zdjęć');
    };
    hsTimer = setInterval(() => {
      if (!userPaused && !hold && !document.hidden) show(cur + 1);
    }, 5000);
    play.onclick = () => {
      userPaused = !userPaused;
      ui();
    };
    dots.forEach((d) => (d.onclick = () => show(+d.dataset.i)));
    f.addEventListener('mouseenter', () => (hold = true));
    f.addEventListener('mouseleave', () => (hold = false));
    f.addEventListener('focusin', () => (hold = true));
    f.addEventListener('focusout', () => (hold = false));
    ui();
  }
  let cur = null;
  // załączniki (PDF, DOC…) i linki poza stronę (BIP, Facebook itd.) otwierają się w nowej karcie
  const DOC_RE = /\.(pdf|docx?|xlsx?|pptx?|odt|ods|odp|rtf|zip)(?:[?#]|$)/i;
  function newTab(root) {
    root.querySelectorAll('a[href]').forEach((a) => {
      const h = a.getAttribute('href') || '';
      if (!h || h[0] === '#' || /^(mailto|tel|javascript):/i.test(h) || a.target === '_blank')
        return;
      const out = /^https?:/i.test(h) && a.hostname !== location.hostname;
      if (!out && !DOC_RE.test(a.pathname || h)) return;
      a.target = '_blank';
      a.rel = 'noopener';
      if (!a.querySelector('.nt-sr'))
        a.insertAdjacentHTML(
          'beforeend',
          '<span class="nt-sr"> (otwiera się w nowej karcie)</span>',
        );
    });
  }
  function render() {
    cur = route() || null;
    if (cur) {
      site.innerHTML = subpage(cur);
    } else {
      document.title = 'SP14 – prototyp strony';
      site.innerHTML = L[st.layout]();
    }
    slider();
    newTab(site);
    document
      .querySelectorAll('.seg button')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === st.layout));
    access();
  }
  const save = () => store.set('sp14', JSON.stringify(st));

  document.getElementById('sw').innerHTML = PALETTES.map(
    (x) =>
      `<button title="${x.n}" aria-label="${x.n}"><i style="background:${x.p}"></i><i style="background:${x.a}"></i></button>`,
  ).join('');
  document.querySelectorAll('#sw button').forEach(
    (b, i) =>
      (b.onclick = () => {
        st.p = PALETTES[i].p;
        st.a = PALETTES[i].a;
        colors();
        save();
      }),
  );
  document.getElementById('cp').oninput = (e) => {
    st.p = e.target.value;
    colors();
    save();
  };
  document.getElementById('ca').oninput = (e) => {
    st.a = e.target.value;
    colors();
    save();
  };
  document.querySelectorAll('.seg button').forEach(
    (b) =>
      (b.onclick = () => {
        st.layout = b.dataset.l;
        if (!cur) history.replaceState(null, '', '#' + st.layout);
        render();
        save();
        window.scrollTo(0, 0);
      }),
  );
  window.addEventListener('hashchange', () => {
    const h = location.hash.slice(1);
    if (L[h]) {
      const o = st.layout;
      st.layout = h;
      if (o !== st.layout || cur) {
        render();
        save();
      }
      return;
    }
    if (route() !== null) {
      render();
      window.scrollTo(0, 0);
      const t = site.querySelector('.page h1');
      if (t) t.focus({ preventScroll: true });
      return;
    }
    if (cur) {
      render();
    }
    const el = h && document.getElementById(h);
    if (el) el.scrollIntoView();
  });
  site.addEventListener('click', (e) => {
    const f = e.target.closest('[data-fs]');
    if (f) {
      st.fs = f.dataset.fs;
      access();
      save();
      return;
    }
    if (e.target.closest('[data-hc]')) {
      st.hc = !st.hc;
      access();
      save();
      return;
    }
    const bg = e.target.closest('.burger');
    if (bg) {
      const n = document.getElementById('tnav'),
        o = n.classList.toggle('open');
      bg.setAttribute('aria-expanded', o);
      return;
    }
    const a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });
  document.getElementById('copy').onclick = async () => {
    const css = `:root{\n  --p:${st.p};   /* kolor główny */\n  --a:${st.a};   /* akcent */\n  --on-p:${onCol(st.p)};\n  --on-a:${onCol(st.a)};\n}`;
    const m = document.getElementById('msg');
    try {
      await navigator.clipboard.writeText(css);
      m.textContent = 'Skopiowano zmienne CSS.';
    } catch (e) {
      m.textContent = css.replace(/\s+/g, ' ');
    }
  };
  colors();
  render();
  if (innerWidth < 700) document.querySelector('.proto').removeAttribute('open');
}
