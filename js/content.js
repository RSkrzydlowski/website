/* Treść podstron SP14 – przeniesiona ze starej strony spnr14pabianice.pl (grudzień 2026).
   Pliki (PDF, DOCX, zdjęcia) docelowo leżą lokalnie w folderze "pliki/" – tę samą strukturę
   katalogów co dawne "wp-content/". Pobiera je skrypt download-files.ps1 (uruchomić raz).
   TYMCZASOWO linki prowadzą do plików na starej stronie. Po pobraniu plików
   zmień PLIKI na 'pliki/'. */
(function () {
  const PLIKI = 'https://spnr14pabianice.pl/wp-content/'; // docelowo: 'pliki/'
  const F = (p) => PLIKI + p; // ścieżka do pliku
  const U = (p) => F('uploads/' + p); // skrót dla dawnego wp-content/uploads
  const R = (s) => '#/' + s; // link do podstrony
  const typ = (p) => {
    const e = (p.split('.').pop() || '').toLowerCase();
    return e === 'pdf' ? 'PDF' : e === 'doc' || e === 'docx' ? 'DOCX' : e.toUpperCase();
  };
  const docs = (list) =>
    `<ul class="docs">${list.map(([t, p]) => (/^(https?:|#)/.test(p) ? `<li><a href="${p}"${p[0] === '#' ? '' : ' rel="noopener"'}>${t}</a></li>` : `<li><a href="${U(p)}"><span class="ft">${typ(p)}</span>${t}</a></li>`)).join('')}</ul>`;
  const hours = (rows, note) =>
    `<table class="tbl hours"><tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</tbody></table>${note ? `<p class="note">${note}</p>` : ''}`;
  const DNI = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek'];

  /* ---------- Grono pedagogiczne 2026/2027 ---------- */
  const GRONO = [
    ['Wypych Dariusz', 'dyrektor szkoły, WOS, EDB, historia', ''],
    ['Prokopiak Beata', 'wicedyrektor, edukacja wczesnoszkolna', ''],
    ['Białas Sylwia', 'matematyka', '7a'],
    ['Bakalarz Piotr', 'język angielski', ''],
    ['Bladowski Michał', 'informatyka', '4b'],
    ['Gałecka Wioletta', 'edukacja wczesnoszkolna', '2a'],
    ['Grec Magdalena', 'edukacja wczesnoszkolna', '3a'],
    ['Gaweł Kamila', 'pedagog, terapia pedagogiczna', ''],
    ['Jaguszewski Mateusz', 'język niemiecki, plastyka', ''],
    ['Józefiak Leszek', 'wychowanie fizyczne, historia', '8b'],
    ['Kopka Rodriguez Martyna', 'wychowawca świetlicy, pedagog specjalny, rewalidacja', ''],
    ['Kuna Wioleta', 'edukacja wczesnoszkolna, rewalidacja', '2b'],
    ['Lewandowska Dorota', 'wychowanie fizyczne, terapia pedagogiczna', '4a'],
    ['Majchrzak Beata', 'edukacja wczesnoszkolna, język angielski kl. 1–3', '1b'],
    ['Makiewicz Ewelina', 'bibliotekarz, język polski', ''],
    ['Makowski Artur', 'wychowanie fizyczne, informatyka', '5b'],
    ['Masłowska-Trzeszczak Anna', 'język polski', '6b'],
    ['Michalak Ewa', 'edukacja wczesnoszkolna', '1a'],
    ['Morawiec Barbara', 'wychowawca świetlicy', ''],
    ['Otocka Natalia', 'chemia, przyroda, biologia, edukacja zdrowotna', '5a'],
    ['Pibiak Klaudia', 'język polski', '6a'],
    ['Sobczak Adrianna', 'fizyka', ''],
    ['Strzelec Agnieszka', 'przyroda, biologia, edukacja zdrowotna, logopedia', '7b'],
    ['Subczyńska Paulina', 'geografia, muzyka', ''],
    ['Szumska Jolanta', 'geografia', ''],
    ['Szymańska Jolanta', 'kierownik świetlicy, wychowawca świetlicy', ''],
    ['Ścieszko Magdalena', 'język angielski, logopedia', '8a'],
    ['Świeczewska Anna', 'wychowawca świetlicy', ''],
    ['Trzeszczak Tymon', 'integracja sensoryczna', ''],
    ['Wałęsa Monika', 'matematyka, technika', ''],
    ['Włodarczyk Anna', 'wychowawca w świetlicy szpitalnej, rewalidacja, pedagog specjalny', ''],
    [
      'Wypych Milena',
      'edukacja wczesnoszkolna, doradztwo zawodowe, j. angielski kl. 1–3, logopedia',
      '3b',
    ],
    ['Wyrębska Gabriela', 'psycholog', ''],
    ['Zegartowska-Kuliś Konstancja', 'religia', ''],
  ];

  /* ---------- Kalendarz roku szkolnego 2026/2027 ---------- */
  const KAL = [
    [
      'Rozpoczęcie zajęć dydaktyczno-wychowawczych oraz pasowanie uczniów klas I',
      '1 września 2026',
    ],
    [
      'Zebrania wrześniowe z rodzicami, godz. 17.00',
      'klasy 1: 2 września 2026<br>klasy 2–8: 3 września 2026',
    ],
    [
      'Dzień Komisji Edukacji Narodowej – dzień wolny od zajęć dydaktycznych',
      '14 października 2026',
    ],
    ['Dni otwarte', '9 grudnia 2026 (środa)'],
    ['Informacja o przewidywanych ocenach klasyfikacyjnych za I półrocze', 'do 11 grudnia 2026'],
    ['Zimowa przerwa świąteczna', '23–31 grudnia 2026'],
    ['Wystawienie ocen za I półrocze, oceny opisowe w klasach młodszych', 'do 11 stycznia 2027'],
    ['Ferie zimowe', '18–31 stycznia 2027'],
    ['Zebrania z rodzicami klas 1–8 po feriach', '8–12 lutego 2027'],
    ['Rekolekcje wielkopostne – połączone z zajęciami lekcyjnymi', ''],
    ['Wiosenna przerwa świąteczna', '25–30 marca 2027'],
    [
      'Egzamin ósmoklasisty',
      '10 maja 2027 – język polski<br>11 maja 2027 – matematyka<br>12 maja 2027 – język angielski',
    ],
    [
      'Informacja o przewidywanych ocenach klasyfikacyjnych i z zachowania, propozycje ocen opisowych',
      'do 14 maja 2027',
    ],
    ['Zebrania z rodzicami klas 1–8', '17–20 maja 2027'],
    ['Wystawienie ocen za rok szkolny 2026/2027', 'do 11 czerwca 2027'],
    ['Zakończenie zajęć dydaktyczno-wychowawczych', '25 czerwca 2027'],
  ];
  const WOLNE = [
    '21 i 22 grudnia 2026 (poniedziałek, wtorek)',
    '29 i 30 kwietnia 2027 (czwartek, piątek)',
    '10, 11 i 12 maja 2027 (egzamin ósmoklasisty)',
    '28 maja 2027 (piątek po Bożym Ciele)',
  ];
  const ZEBRANIA = [
    ['2 września', 'zebrania klas 1'],
    ['3 września', 'zebrania klas 2–8'],
    ['28 października', 'konsultacje'],
    ['14–18 grudnia', 'zebrania'],
    ['22–26 lutego', 'zebrania'],
    ['21 kwietnia', 'konsultacje'],
    ['17–21 maja', 'zebrania'],
    ['czerwiec', 'indywidualne spotkania umówione z rodzicami'],
  ];
  const zebraniaHTML = `<p>Konsultacje nauczycieli uczących w klasach 4–8 odbywają się w środy wyznaczonych miesięcy w godzinach 17.00–18.00. W klasach młodszych – zgodnie z harmonogramem podanym przez nauczycieli.</p>
<table class="tbl"><thead><tr><th scope="col">Termin</th><th scope="col">Spotkanie</th></tr></thead><tbody>${ZEBRANIA.map((z) => `<tr><td>${z[0]}</td><td>${z[1]}</td></tr>`).join('')}</tbody></table>`;

  /* ---------- Strony ---------- */
  const PAGES = {
    sekretariat: {
      t: 'Godziny pracy sekretariatu',
      sec: 'Szkoła',
      h: `
<h2>Sekretariat</h2>${hours(
        DNI.map((d) => [d, '7.30 – 15.30']),
        'Interesantów przyjmujemy do godz. 15.00.',
      )}
<h2>Intendent szkoły</h2>${hours(DNI.map((d) => [d, '7.30 – 15.30']))}
<h2>Kontakt</h2><p>ul. Ostatnia 15a, 95-200 Pabianice<br>tel. 42 215 62 53, fax 42 215 60 10<br><a href="mailto:sekretariat@spnr14pabianice.pl">sekretariat@spnr14pabianice.pl</a></p>
${docs([['Klauzula informacyjna dotycząca przetwarzania danych osobowych', '#/rodo']])}`,
    },

    'rada-pedagogiczna': {
      t: 'Rada Pedagogiczna',
      sec: 'Szkoła',
      h: `
<p class="lead">Grono pedagogiczne Szkoły Podstawowej nr 14 w Pabianicach w roku szkolnym 2026/2027.</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Nauczyciel</th><th scope="col">Przedmiot / funkcja</th><th scope="col">Wychowawca klasy</th></tr></thead>
<tbody>${GRONO.map((g) => `<tr><th scope="row">${g[0]}</th><td>${g[1]}</td><td>${g[2] || '–'}</td></tr>`).join('')}</tbody></table></div>`,
    },

    dzwonki: {
      t: 'Dzwonki',
      sec: 'Szkoła',
      h: `
<p class="lead">Godziny lekcji w roku szkolnym 2026/2027.</p>
<table class="tbl bells"><thead><tr><th scope="col">Lekcja</th><th scope="col">Godziny</th></tr></thead><tbody>
${[
  ['8.00', '8.45'],
  ['8.55', '9.40'],
  ['9.50', '10.35'],
  ['10.45', '11.30'],
  ['11.45', '12.30'],
  ['12.45', '13.30'],
  ['13.45', '14.30'],
  ['14.45', '15.30'],
  ['15.40', '16.25'],
  ['16.35', '17.20'],
]
  .map((r, i) => `<tr><th scope="row">${i + 1}.</th><td>${r[0]} – ${r[1]}</td></tr>`)
  .join('')}
</tbody></table>`,
    },

    biblioteka: {
      t: 'Biblioteka',
      sec: 'Szkoła',
      h: `
<p class="lead">Bibliotekarz: <strong>mgr Ewelina Makiewicz</strong></p>
${docs([
  ['Wirtualna Biblioteka Szkolna (blog)', 'http://bibliotekasp14.blogspot.com'],
  ['Regulamin czytelni', '2024/11/Regulamin-czytelni-nasz.pdf'],
  ['Regulamin biblioteki', '2024/11/Regulamin-biblioteki-2024-nasz.pdf'],
])}`,
    },

    'opieka-medyczna': {
      t: 'Opieka medyczna',
      sec: 'Szkoła',
      h: `
<h2>Gabinet medyczny</h2>${hours([
        ['Poniedziałek', 'nieczynny'],
        ['Wtorek', 'nieczynny'],
        ['Środa', '8.00 – 15.00'],
        ['Czwartek', '8.00 – 15.00'],
        ['Piątek', 'nieczynny'],
      ])}`,
    },

    dokumenty: {
      t: 'Dokumenty szkoły',
      sec: 'Szkoła',
      h: `
<h2>Dokumenty</h2>
${docs([
  ['Statut', '2024/10/statut_SP14.pdf'],
  [
    'Program wychowawczo-profilaktyczny SP 14',
    '2026/10/26-27-Program-wychowawczo-profilaktyczny-SP14-zmiany.pdf',
  ],
  ['Kalendarz roku szkolnego 2026/2027', '#/kalendarz'],
  ['Szkolny zestaw podręczników 2026/2027', '2026/09/Szkolny-zestaw-podręczników-26-27.pdf'],
  ['Szkolny zestaw programów 2026/2027', '2026/09/Szkolny-zestaw-programów-26-27.pdf'],
  ['Program ochrony małoletnich', '2026/09/SOM-wersja-pełna-1.pdf'],
  ['Program ochrony małoletnich – wersja skrócona dla dzieci', '2026/09/STANDARDY-dla-dzieci.pdf'],
])}
<h2>Regulaminy i procedury</h2>
${docs([
  ['Regulamin wycieczki', '2025/05/Regulamin-wycieczki-szkolnej-SP14-2025.pdf'],
  [
    'Regulamin Szkolnego Koła Wolontariusza',
    '2023/09/REGULAMIN-SZKOLNEGO-KLUBU-WOLONTARIATU-1.docx',
  ],
  ['Regulamin wycieczki rowerowej', '2023/12/Regulamin-wycieczki-rowerowej-plus-zgoda.docx'],
  ['Regulamin przejazdu pociągiem', '2023/12/Regulamin-przejazdu-pociągiem.docx'],
  ['Ceremoniał szkolny', '2018/01/Ceremoniał-szkolny_2018-1.pdf'],
  ['Procedura działalności innowacyjnej', '2018/01/Procedura-dz.-innowacyjnej_2018.pdf'],
  [
    'Wewnątrzszkolny system doradztwa zawodowego',
    '2018/01/WEWNĄTRZSZKOLNY-SYSTEM-DORADZTWA-ZAWODOWEGO_2018.pdf',
  ],
  ['Zasady pracy wychowawcy', '2018/01/Zasady-pracy-wychowawcy_2018.pdf'],
  ['Procedura odbierania dzieci ze szkoły', '2025/11/Procedura-odbierania-dzieci-ze-szkoly.pdf'],
  ['Zasady zwalniania uczniów', '2025/11/Zasady-zwalniania-uczniow.pdf'],
  ['Wzór zwolnienia z zajęć', '2025/01/Załączniki-zwolnienie-ucznia-z-zajęć.docx'],
  [
    'Zasady współpracy z rodzicami uczniów',
    '2018/01/zasady-współpracy-z-rodzicami-uczniów_2018.pdf',
  ],
])}
<h2>Wymagania edukacyjne</h2>
<h3>Klasy 1–3</h3>
${docs([
  [
    'Edukacja wczesnoszkolna – klasa 1 (Beata Majchrzak), 2026/2027',
    '2026/11/WSO-edukacja-wczesnoszkolna-klasa-1-Beata-Majchrzak.pdf',
  ],
  ['Edukacja wczesnoszkolna – język angielski, 2026/2027', '2026/11/WSO-angielski-klasy-1-3.pdf'],
  ['Religia w klasach 1–3', '2024/10/PSO-RELIGIA-KLASY-1-3.pdf'],
])}
<h3>Klasy 4–8</h3>
${docs([
  ['Chemia', '2026/11/WSO-chemii.pdf'],
  ['Fizyka', '2026/11/WSO-fizyka.pdf'],
  ['Geografia', '2026/11/WSO-geografia.pdf'],
  ['Historia', '2026/11/WSO-historia.pdf'],
  ['Informatyka', '2026/11/WSO-informatyka.pdf'],
  ['Język polski', '2026/11/WSO-polski.pdf'],
  ['Język angielski', '2026/11/WSO-angielski.pdf'],
  ['Język niemiecki', '2026/11/WSO-niemiecki.pdf'],
  ['WOS i EDB', '2024/02/PSO-EDB-i-WOS.pdf'],
  ['Matematyka (Sylwia Białas)', '2026/11/WSO-matematyka-Sylwia-Białas.pdf'],
  ['Matematyka (Monika Wałęsa)', '2026/11/WSO-matematyka-Monika-Wałęsa.pdf'],
  ['Muzyka', '2024/02/PSO-muzyka.pdf'],
  ['Plastyka', '2026/11/WSO-plastyka.pdf'],
  [
    'Przyroda i biologia (Agnieszka Strzelec)',
    '2026/11/WSO-przyroda-i-biologia-Agnieszka-Strzelec.pdf',
  ],
  ['Biologia (Natalia Otocka)', '2026/11/WSO-biologia-Natalia-Otocka.pdf'],
  ['Religia', '2026/11/WSO-religia.pdf'],
  ['Wychowanie fizyczne', '2026/11/WSO-wf.pdf'],
  ['Technika', '2026/11/WSO-Zajęcia-praktyczno-techniczne.pdf'],
  ['Edukacja zdrowotna', '2026/11/WSO-edukacja-zdrowotna.pdf'],
  ['Doradztwo zawodowe', '2026/11/WSO-Doradztwo-Zawodowe.pdf'],
])}
<h2>Zmiany w systemie oceniania</h2>
<details class="fold"><summary>Uchwała Rady Pedagogicznej – zmiany w ocenianiu (rozwiń)</summary>
<p>W szkole trwają prace nad ujednoliceniem statutu. Specjalny zespół nauczycieli przygotowuje zmiany razem z dyrektorem szkoły. Do czasu zakończenia prac obowiązuje aktualny statut oraz uchwała Rady Pedagogicznej ze zmianami w systemie oceniania (poniżej). Po ujednoliceniu treść zostanie wpisana do statutu.</p>
<h4>§ 25 ust. 6 – ocenie podlegają wszystkie formy pracy ucznia</h4>
<ul><li>prace pisemne, sprawdziany, prace klasowe, testy – waga 3;</li><li>kartkówki, dyktanda – waga 2;</li><li>odpowiedzi ustne, recytacja, monologi, dialogi – waga 2;</li><li>różne formy aktywności i pracy na lekcji (aktywność, praca w grupach, wytwory własne, karta pracy, zadania domowe) – waga 1;</li><li>udział w konkursach przedmiotowych i zawodach na szczeblu międzynarodowym, krajowym, wojewódzkim, powiatowym, miejskim zakończony tytułem laureata, finalisty lub miejscem I–III – waga 3;</li><li>udział w konkursach i zawodach na szczeblu szkolnym zakończony tytułem laureata, finalisty lub miejscem I–III – waga 2.</li></ul>
<h4>§ 25 ust. 7 – progi dla prac pisemnych ocenianych punktowo</h4>
<p>celujący – 100%; bardzo dobry – 91–99%; dobry – 71–90%; dostateczny – 51–70%; dopuszczający – 31–50%; niedostateczny – do 30%.</p>
<h4>§ 25 ust. 10 i 11</h4>
<p>Przy wystawianiu oceny śródrocznej nauczyciel bierze pod uwagę wymagania, o których mowa w ust. 8, oraz średnią ważoną ocen bieżących, która jest podpowiedzią, a nie ostateczną wytyczną. To samo dotyczy oceny rocznej i końcowej.</p>
<ol><li>W ocenianiu bieżącym dopuszcza się jedynie znak „+” przy ocenie, gdy wiadomości i umiejętności ucznia wykraczają poza wymagania danej oceny, ale nie wystarczają do oceny wyższej.</li>
<li>Prace kontrolne (prace pisemne, sprawdziany, prace klasowe, testy) są obowiązkowe i zapowiadane z co najmniej dwutygodniowym wyprzedzeniem. Zakres materiału podaje się w terminarzu dziennika elektronicznego lub na lekcji.</li>
<li>Uczeń nieobecny na pracy kontrolnej pisze ją w ciągu dwóch tygodni od oddania pracy lub powrotu do szkoły. Brak oceny oznacza się „nb.”, a zaliczenie wpisuje w oddzielnej kolumnie. Jeśli uczeń nie zgłosi się w tym terminie, pisze pracę na zajęciach zgodnie z planem lekcji lub w innym terminie wyznaczonym przez nauczyciela.</li>
<li>Aby uzyskać pozytywną ocenę śródroczną i końcoworoczną, uczeń musi napisać określoną liczbę prac pisemnych: ocena dopuszczająca – pozytywna ocena z 31% prac; dostateczna – z 51%; dobra – z 71%; bardzo dobra – z 91% prac pisemnych.</li>
<li>Uczeń ma prawo wglądu i omówienia pracy zaliczeniowej wyłącznie w szkole, na zajęciach lub w terminie wyznaczonym przez nauczyciela.</li>
<li>Rodzic/opiekun prawny ma prawo wglądu i omówienia pracy dziecka wyłącznie w szkole – podczas zebrań, konsultacji lub w terminie ustalonym z nauczycielem.</li>
<li>Uczeń może poprawić ocenę jeden raz w ciągu dwóch tygodni od podania wyników lub od powrotu do szkoły. Ocenę z poprawy wpisuje się w oddzielnej kolumnie z taką samą wagą. Nie wpisuje się jej, jeśli uczeń nie poprawił pracy lub uzyskał taki sam wynik.</li>
<li>Nauczyciel decyduje o ocenie śródrocznej i końcoworocznej, biorąc pod uwagę zaangażowanie, możliwości psychofizyczne i edukacyjne ucznia oraz średnią ocen (która nie jest wyznacznikiem ostatecznym). Może zastosować zasadę matematyczną, jeśli uczeń zaliczył oba półrocza co najmniej na ocenę dopuszczającą.</li>
<li>Nauczyciel przedmiotu uwzględnia kryteria oceniania na poszczególne oceny.</li></ol>
<table class="tbl"><thead><tr><th scope="col">Ocena</th><th scope="col">Średnia</th></tr></thead><tbody>
<tr><td>celujący</td><td>5,51 – 6,00</td></tr><tr><td>bardzo dobry</td><td>4,71 – 5,50</td></tr><tr><td>dobry</td><td>3,71 – 4,70</td></tr><tr><td>dostateczny</td><td>2,71 – 3,70</td></tr><tr><td>dopuszczający</td><td>1,71 – 2,70</td></tr><tr><td>niedostateczny</td><td>0,00 – 1,70</td></tr></tbody></table>
</details>`,
    },

    kalendarz: {
      t: 'Kalendarz roku szkolnego 2026/2027',
      sec: 'Dla uczniów',
      h: `
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Wydarzenie</th><th scope="col">Termin</th></tr></thead><tbody>
${KAL.map((k) => `<tr><td>${k[0]}</td><td>${k[1] || '–'}</td></tr>`).join('')}</tbody></table></div>
<h2>Dodatkowe dni wolne od zajęć dydaktyczno-wychowawczych</h2><p class="note">Poza ustawowymi dniami wolnymi od pracy.</p>
<ul>${WOLNE.map((w) => `<li>${w}</li>`).join('')}</ul>
<h2>Zebrania i konsultacje z rodzicami</h2>${zebraniaHTML}`,
    },

    'harmonogram-zebran': {
      t: 'Harmonogram zebrań',
      sec: 'Dla rodziców',
      h: `${zebraniaHTML}<p><a class="more" href="#/kalendarz">Pełny kalendarz roku szkolnego →</a></p>`,
    },

    'standardy-ochrony': {
      t: 'Standardy Ochrony Małoletnich',
      sec: 'Dla uczniów',
      h: `
<p class="lead">Zasady, które w naszej szkole chronią dzieci przed krzywdzeniem.</p>
${docs([
  ['Program ochrony małoletnich – wersja pełna', '2026/09/SOM-wersja-pełna-1.pdf'],
  [
    'Standardy ochrony małoletnich – wersja skrócona dla dzieci',
    '2026/09/STANDARDY-dla-dzieci.pdf',
  ],
])}
<p>Jeśli coś cię niepokoi, porozmawiaj z wychowawcą, <a href="#/pedagog">pedagogiem lub psychologiem szkolnym</a>.</p>`,
    },

    'e-dziennik': {
      t: 'E-dziennik i plan lekcji',
      sec: 'Dla uczniów',
      h: `
<p class="lead">Plan lekcji, oceny i wiadomości są dostępne w dzienniku elektronicznym.</p>
<p><a class="btn btn-a" href="https://uonetplus.vulcan.net.pl/pabianice" rel="noopener">Przejdź do e-dziennika</a></p>
<h2>Dokumenty</h2>
${docs([
  ['Jak zalogować się do e-dziennika', '2018/09/dostęp-do-e-dziennika.pdf'],
  ['Klauzula informacyjna – dziennik elektroniczny', '2026/01/edziennik-klauzula-informacyjna.pdf'],
  [
    'Regulamin korzystania z platformy Office 365 dla Edukacji w szkole',
    '2021/01/Regulamin-korzystania-z-platformy-Office365-dla-Edukacji.pdf',
  ],
])}
<h3>Ochrona danych w usługach Microsoft</h3>
${docs([
  [
    'Microsoft Online Services DPA (polski, styczeń 2020)',
    '2020/05/MicrosoftOnlineServicesDPAPolishJanuary2020CR.pdf',
  ],
  [
    'Microsoft Online Services Terms (polski, maj 2020)',
    '2020/05/MicrosoftOnlineServicesTermsPolishMay2020CR.pdf',
  ],
])}`,
    },

    'rada-rodzicow': {
      t: 'Rada Rodziców',
      sec: 'Dla rodziców',
      h: `
<p class="lead">Rada Rodziców reprezentuje rodziców wszystkich uczniów szkoły.</p>
<p class="todo">Na starej stronie ta podstrona była pusta. Tu można dodać skład Rady, regulamin i numer konta.</p>
<p>Kontakt przez sekretariat: tel. 42 215 62 53, <a href="mailto:sekretariat@spnr14pabianice.pl">sekretariat@spnr14pabianice.pl</a>.</p>`,
    },

    pedagog: {
      t: 'Pedagog, pedagog specjalny, psycholog',
      sec: 'Dla rodziców',
      h: `
<h2>Godziny pracy pedagoga</h2>${hours([
        ['Poniedziałek', '10.30 – 15.30'],
        ['Wtorek', '9.00 – 14.30'],
        ['Środa', '9.00 – 14.00'],
        ['Czwartek', '8.00 – 13.00'],
        ['Piątek', '8.00 – 12.00'],
      ])}
<h2>Specjaliści w szkole</h2>
<ul class="people"><li><strong>Kamila Gaweł</strong> – pedagog, terapia pedagogiczna</li><li><strong>Gabriela Wyrębska</strong> – psycholog</li><li><strong>Martyna Kopka Rodriguez</strong> – pedagog specjalny, rewalidacja</li><li><strong>Anna Włodarczyk</strong> – pedagog specjalny, rewalidacja</li><li><strong>Tymon Trzeszczak</strong> – integracja sensoryczna</li><li><strong>Agnieszka Strzelec, Magdalena Ścieszko, Milena Wypych</strong> – logopedia</li></ul>`,
    },

    swietlica: {
      t: 'Świetlica',
      sec: 'Dla rodziców',
      h: `
<p class="lead">Kierownik świetlicy: <strong>Jolanta Szymańska</strong></p>
<p>Wychowawcy świetlicy: Martyna Kopka Rodriguez, Barbara Morawiec, Anna Świeczewska, Jolanta Szymańska.</p>
<p class="todo">Dokumenty świetlicy (regulamin, karta zapisu) nie były dostępne na starej stronie – link prowadził do nieistniejącej strony. Tu trzeba je dodać.</p>
<p><a class="more" href="#/galerie">Zobacz, co dzieje się w świetlicy – galerie zdjęć →</a></p>`,
    },

    stolowka: {
      t: 'Stołówka',
      sec: 'Dla rodziców',
      h: `
<p class="lead">Od 1 września 2026 roku w szkolnej stołówce obowiązują zasady diety planetarnej.</p>
<p><a class="btn btn-a" href="#/jadlospis">Aktualny jadłospis</a></p>
<p class="todo">Dokumenty stołówki (zasady zapisów, płatności) nie były dostępne na starej stronie. Tu trzeba je dodać.</p>`,
    },

    jadlospis: {
      t: 'Jadłospis',
      sec: 'Dla rodziców',
      h: `
<p class="lead">Szanowni Rodzice! Od 1 września 2026 roku w naszej szkolnej stołówce wprowadzamy zasady <strong>diety planetarnej</strong> (zdrowej dla człowieka i bezpiecznej dla Ziemi).</p>
<h2>Co to oznacza w praktyce?</h2>
<ul><li><strong>Więcej warzyw i owoców</strong> – będą podstawą każdego posiłku.</li><li><strong>Zdrowe zamienniki</strong> – więcej strączków, orzechów i pełnego ziarna.</li><li><strong>Mniej mięsa i cukru</strong> – ograniczymy czerwone mięso i przetworzoną żywność.</li><li><strong>Lokalne produkty</strong> – składniki sezonowe, od sprawdzonych dostawców.</li></ul>
<p>Jadłospis został zbilansowany przez dietetyka, aby zapewnić dzieciom energię do nauki i zabawy. Wspólnie dbamy o zdrowie Waszych dzieci i przyszłość naszej planety!</p>
<h2>Jadłospis 7–11 grudnia 2026</h2>
<div class="menu-days">${[
        [
          'Poniedziałek 7.12',
          'wiejska z ziemniakami, pieczywo mieszane (pszenne, razowe, wieloziarniste)',
          'seler, gluten',
          'pierogi leniwe polane masełkiem, sałatka owocowa (mandarynka, jabłko, winogrono ciemne i jasne, banan, brzoskwinia), sok marchew-jabłko-banan',
          'gluten, laktoza, jaja',
        ],
        [
          'Wtorek 8.12',
          'krem z dyni z mleczkiem kokosowym, paluch czosnkowy, pieczywo',
          'seler, gluten, laktoza',
          'udko pieczone, ziemniaki z koperkiem, mini marchewki na parze z masełkiem, woda owocowa',
          '–',
        ],
        [
          'Środa 9.12',
          'meksykańska z ziemniakami (łopatka, fasola czerwona, kukurydza, passata), pieczywo',
          'seler, gluten',
          'schab w sosie własnym, kopytka, buraczki tarte, kompot agrestowy',
          'jaja, gluten, laktoza',
        ],
        [
          'Czwartek 10.12',
          'brukselkowa z ryżem (wywar warzywny), pieczywo',
          'seler, gluten',
          'pulpeciki warzywne w sosie pomidorowym, ziemniaki z koperkiem, surówka colesław, woda / woda z cytryną',
          '–',
        ],
        [
          'Piątek 11.12',
          'rosół chiński z makaronem ryżowym, pieczywo',
          'seler, gluten',
          'miruna w panierce, falowane frytki, chrupiąca surówka małosolna z pomidorem, rzodkiewką i koperkiem, herbata malina z cytryną',
          'ryba, gluten, jaja',
        ],
      ]
        .map(
          (d) =>
            `<section class="card"><h3>${d[0]}</h3><p><strong>Zupa:</strong> ${d[1]}<br><small>alergeny: ${d[2]}</small></p><p><strong>II danie:</strong> ${d[3]}<br><small>alergeny: ${d[4]}</small></p></section>`,
        )
        .join('')}</div>
<p class="note"><strong>Zastrzegamy możliwość zmian w jadłospisie.</strong></p>
<p class="note">Zgodnie z rozporządzeniem Parlamentu Europejskiego i Rady (UE) nr 1169/2011 informujemy, że potrawy mogą zawierać alergeny: zboża zawierające gluten, skorupiaki, jaja, ryby, orzeszki ziemne, soję, mleko, orzechy, seler, gorczycę, nasiona sezamu.</p>`,
    },

    rekrutacja: {
      t: 'Rekrutacja',
      sec: '',
      h: `
<p class="lead"><strong>Rekrutacja do klasy pierwszej – system działa w dniach 2–28 lutego 2026.</strong></p>
<p><a class="btn btn-a" href="https://naborsp-kandydat.vulcan.net.pl/pabianice" rel="noopener">System naboru – naborsp-kandydat.vulcan.net.pl/pabianice</a></p>
<h2>Zasady i przepisy</h2>
${docs([
  [
    'Zasady rekrutacji do klas pierwszych szkół podstawowych w Pabianicach na rok szkolny 2026/2027',
    '2026/01/Zasady-rekrutacji-do-klas-pierwszych-szkół-podstawowych-na-rok-szkolny-2025-20261.pdf',
  ],
  [
    'Zarządzenie Prezydenta Miasta Pabianic nr 503/2025/P z 10 grudnia 2025 r. – harmonogram rekrutacji na rok 2026/2027',
    'https://bip.um.pabianice.pl/zarzadzenie/23489/zarzadzenie-nr-503-2025-p',
  ],
  [
    'Uchwała nr XI/95/25 Rady Miejskiej w Pabianicach z 15 stycznia 2025 r. – kryteria rekrutacji',
    'https://bip.um.pabianice.pl/uchwala/22082/uchwala-nr-xi-95-25',
  ],
  [
    'Obwód Szkoły Podstawowej nr 14',
    'https://um.pabianice.pl/artykul/259/1188/szkola-podstawowa-nr-14',
  ],
])}
<h2>Zapraszamy do Czternastki!</h2><p><a href="https://drive.google.com/file/d/1n46i25RIGUyizzQKva4CvaWKilWPPMF_/view?usp=sharing" rel="noopener">Obejrzyj film o naszej szkole</a></p>
<figure class="fig"><img src="${U('2024/01/rekrutacja-2025-2026-1024x576.jpg')}" alt="Plakat rekrutacyjny Szkoły Podstawowej nr 14" loading="lazy"></figure>`,
    },

    'na-skrzydlach-wiedzy': {
      t: '„Na skrzydłach wiedzy” – projekt unijny',
      sec: 'Nasze projekty',
      h: `
<p class="lead"><strong>Projekt nr FELD.08.07-IZ.00-0097/25 „Na skrzydłach wiedzy”</strong></p>
<p>Projekt realizowany w Szkole Podstawowej nr 14 im. Stanisława Staszica w Pabianicach w ramach Działania FELD.08.07 – Kształcenie ogólne Programu Regionalnego Fundusze Europejskie dla Łódzkiego 2021–2027, współfinansowany ze środków Europejskiego Funduszu Społecznego Plus.</p>
<p>Wnioskodawca: Miasto Pabianice / Szkoła Podstawowa nr 14 im. Stanisława Staszica w Pabianicach. Biuro projektu: ul. Ostatnia 15a, 95-200 Pabianice.<br>Okres realizacji: <strong>1.02.2026 – 31.01.2028</strong>.</p>
<h2>Wartość projektu i źródła finansowania</h2>
<p>Wydatki kwalifikowane: <strong>705 115,99 zł</strong>, w tym dofinansowanie 627 553,23 zł:</p>
<ul><li>finansowanie UE – nie więcej niż 599 348,59 zł,</li><li>wkład krajowy z budżetu państwa – nie więcej niż 28 204,64 zł,</li><li>wkład własny – 77 562,76 zł.</li></ul>
<h2>Grupy docelowe</h2><p>SP14, uczniowie SP14 oraz nauczyciele zatrudnieni w SP14.</p>
<h2>Cel projektu</h2>
<p>Zwiększenie jakości edukacji w SP14 i wspieranie równego dostępu do dobrej jakości, włączającego kształcenia – zwłaszcza dla grup w niekorzystnej sytuacji – przez podniesienie kompetencji 20 nauczycieli, adaptację i doposażenie pracowni oraz dodatkowe zajęcia dla 165 uczniów:</p>
<ul><li>wyrównywanie deficytów: logopedia, zajęcia korekcyjno-kompensacyjne, TUS, grupy wsparcia;</li><li>zajęcia wyrównawcze: matematyka, informatyka, klasy I–III (m.in. grafomotoryka, kodowanie);</li><li>koła zainteresowań: chemia, matematyka, kodowanie/programowanie, plastyka, muzyka, język angielski, ekologia, historia/WOS;</li><li>przygotowanie do egzaminu ósmoklasisty: język polski, język angielski;</li><li>doradztwo zawodowe.</li></ul>
<h2>Zadania</h2>
<p>W projekcie zaplanowano 15 zadań, w tym adaptację i doposażenie pracowni logopedycznej, chemicznej i edukacji wczesnoszkolnej oraz doposażenie pracowni języka polskiego, edukacji wczesnoszkolnej, informatycznej, technicznej, języka angielskiego, plastycznej, matematycznej, SI i gabinetu psychologa. Zaplanowano także doskonalenie kompetencji nauczycieli.</p>
<h2>Efekty</h2>
<p>Nauczyciele zdobędą nowe umiejętności i dodatkowe kwalifikacje. Uczniowie rozwiną uzdolnienia i zainteresowania, wyrównają braki i lepiej poznają możliwości dalszego kształcenia.</p>
<h2>Dokumenty</h2>
${docs([
  ['Regulamin projektu z zasadami rekrutacji', '2026/03/Regulamin-Pabianice-SP14-3.docx'],
  ['Formularz zgłoszeniowy dla ucznia', '2026/03/FORMULARZ-ZGŁOSZENIOWY-dla-Ucznia-SP14.doc'],
  ['Umowa dla ucznia', '2026/03/Umowa-dla-ucznia-SP14.doc'],
  [
    'Deklaracja uczestnictwa – poniżej 18 lat',
    '2026/03/Deklaracja-uczestnictwa-pon.-18-lat-SP14.docx',
  ],
  [
    'Deklaracja uczestnictwa – powyżej 18 lat',
    '2026/03/Deklaracja-uczestnictwa-pow.-18-lat-SP14-1.docx',
  ],
  [
    'Formularz zgłoszeniowy dla nauczycieli',
    '2026/03/FORMULARZ-ZGŁOSZENIOWY-dla-Nauczycieli-SP14.doc',
  ],
  ['Umowa dla nauczyciela', '2026/03/Umowa-dla-nauczyciela-SP14.doc'],
  ['Harmonogram zajęć (od listopada 2026)', '2026/11/Harmonogram-zajęć-od-listopada-2026r..pdf'],
  ['Klauzula RODO', '2026/05/rodo.pdf'],
  [
    'Klauzula informacyjna RODO dla beneficjenta i personelu projektu',
    '2026/06/klauzula-informacyjna-rodo-dla-beneficjenta-i-personelu-projektu.pdf',
  ],
  [
    'Klauzula informacyjna RODO dla uczestnika indywidualnego',
    '2026/06/klauzula-informacyjna-rodo-dla-uczestnika-indywidualnego.pdf',
  ],
  [
    'Klauzula informacyjna RODO dla uczestników wydarzeń',
    '2026/06/klauzula-informacyjna-rodo-dla-uczestnikow-wydarzen.pdf',
  ],
  [
    'Klauzula informacyjna RODO dla wykonawców i podwykonawców',
    '2026/06/klauzula-informacyjna-rodo-dla-wykonawcow-i-podwykonawcow.pdf',
  ],
])}`,
    },

    'zamowienia-publiczne': {
      t: 'Zamówienia publiczne',
      sec: '',
      h: `
<p class="lead">Ogłoszenia o zamówieniach publicznych szkoły są publikowane w Biuletynie Informacji Publicznej.</p>
<p><a class="btn btn-a" href="http://oswiata.bip-pabianice.pl/?cid=73" rel="noopener">Przejdź do BIP szkoły</a></p>`,
    },

    'deklaracja-dostepnosci': {
      t: 'Deklaracja dostępności',
      sec: '',
      h: `
<p>Szkoła Podstawowa nr 14 im. Stanisława Staszica w Pabianicach zobowiązuje się zapewnić dostępność swojej strony internetowej zgodnie z ustawą z dnia 4 kwietnia 2019 r. o dostępności cyfrowej stron internetowych i aplikacji mobilnych podmiotów publicznych. Oświadczenie w sprawie dostępności dotyczy strony internetowej Szkoły Podstawowej nr 14 im. Stanisława Staszica w Pabianicach.</p>
<p>Data publikacji strony internetowej: 2008-01-25.<br>Data ostatniej istotnej aktualizacji: 2020-09-13.</p>
<p class="todo">Daty i stan zgodności przeniesiono ze starej strony – po uruchomieniu nowej strony trzeba je zaktualizować.</p>
<h2>Stan dostępności cyfrowej</h2>
<p>Strona internetowa jest częściowo zgodna z ustawą z dnia 4 kwietnia 2019 r. z powodu niezgodności lub wyłączeń wymienionych poniżej:</p>
<ul><li>nie wszystkie opublikowane dokumenty mają poprawną strukturę czytelności,</li><li>nie wszystkie opublikowane materiały mają poprawny opis.</li></ul>
<p>Oświadczenie sporządzono dnia: 2026-03-24. Deklarację sporządzono na podstawie samooceny przeprowadzonej przez podmiot publiczny.</p>
<p>Na stronie można używać standardowych skrótów klawiaturowych przeglądarki.</p>
<h2>Informacje zwrotne i dane kontaktowe</h2>
<p>W przypadku problemów z dostępnością strony internetowej prosimy o kontakt. Osobą kontaktową jest Michał Bladowski, <a href="mailto:sekretariat@spnr14pabianice.pl">sekretariat@spnr14pabianice.pl</a>, tel. 42 215 62 53. Tą samą drogą można składać wnioski o udostępnienie informacji niedostępnej oraz skargi na brak zapewnienia dostępności.</p>
<p>Każdy ma prawo do wystąpienia z żądaniem zapewnienia dostępności cyfrowej strony internetowej, aplikacji mobilnej lub jakiegoś ich elementu. Można także zażądać udostępnienia informacji za pomocą alternatywnego sposobu dostępu, na przykład przez odczytanie niedostępnego cyfrowo dokumentu lub opisanie zawartości filmu bez audiodeskrypcji. Żądanie powinno zawierać dane osoby zgłaszającej, wskazanie strony lub aplikacji oraz sposób kontaktu. Jeżeli osoba żądająca potrzebuje informacji w alternatywnej formie, powinna określić dogodny dla niej sposób przedstawienia tej informacji.</p>
<p>Podmiot publiczny powinien zrealizować żądanie niezwłocznie, nie później niż w ciągu 7 dni. Jeżeli dotrzymanie tego terminu nie jest możliwe, niezwłocznie informuje o tym wnoszącego żądanie i o tym, kiedy realizacja będzie możliwa – nie później niż w ciągu 2 miesięcy od dnia wystąpienia z żądaniem. Jeżeli zapewnienie dostępności nie jest możliwe, podmiot może zaproponować alternatywny sposób dostępu do informacji. W przypadku odmowy wnoszący żądanie może złożyć skargę w sprawie zapewnienia dostępności cyfrowej. Po wyczerpaniu tej procedury można także złożyć wniosek do <a href="https://www.rpo.gov.pl/" rel="noopener">Rzecznika Praw Obywatelskich</a>.</p>
<h2>Dostępność architektoniczna</h2>
<p>Szkoła mieści się w dwóch budynkach połączonych łącznikiem. Wejście od strony ulicy Ostatniej jest przystosowane dla osób z niepełnosprawnościami (podjazd). W obiekcie znajdują się sala terapeutyczna i sala terapii integracji sensorycznej. Schody w budynku głównym i łączniku są oklejone taśmami antypoślizgowymi. Budynek nie ma wind. Informacja o rozkładzie pomieszczeń jest zapewniona wizualnie (tablice informacyjne, droga ewakuacyjna). Szkoła ma oznakowane drogi ewakuacji i instrukcje dla personelu na wypadek ewakuacji. Dyrektor wyraża zgodę na wstęp z psem asystującym w szczególnych przypadkach. Nie ma możliwości skorzystania z tłumacza języka migowego na miejscu ani online. Toalety nie są przystosowane do potrzeb osób z niepełnosprawnościami.</p>
<h2>Aplikacje mobilne</h2><p>Szkoła nie ma aplikacji mobilnych.</p>`,
    },

    rodo: {
      t: 'Ochrona danych osobowych',
      sec: '',
      h: `
<p class="lead">Klauzula informacyjna dotycząca przetwarzania danych osobowych</p>
<p>Zgodnie z art. 13 ust. 1 i ust. 2 Rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych i w sprawie swobodnego przepływu takich danych oraz uchylenia dyrektywy 95/46/WE (zwanym dalej Rozporządzeniem RODO), informujemy, iż:</p>
<ol class="legal">
<li>Administratorem Pani/Pana danych osobowych jest Szkoła Podstawowa nr 14 im. Stanisława Staszica w Pabianicach, reprezentowana przez Dyrektora, z siedzibą: ul. Ostatnia 15a, 95-200 Pabianice, e-mail: <a href="mailto:sekretariat@spnr14pabianice.pl">sekretariat@spnr14pabianice.pl</a>, tel. (42) 215 62 53.</li>
<li>W SP nr 14 został powołany Inspektor Ochrony Danych Osobowych – Pani Agnieszka Kwaśnik. Ma Pani/Pan prawo kontaktu z nią za pomocą adresu e-mail <a href="mailto:iod@valven.pl">iod@valven.pl</a> lub pisemnie na adres Administratora wskazany w pkt 1.</li>
<li>Cele i podstawy prawne przetwarzania Pani/Pana danych osobowych stanowić będą:
<ol type="1"><li>udzielona przez Panią/Pana zgoda (art. 6 ust. 1 lit. a RODO);</li><li>działania niezbędne do zawarcia z Panią/Panem umowy oraz później jej wykonywanie (art. 6 ust. 1 lit. b RODO);</li><li>obowiązki prawne ciążące na Administratorze (art. 6 ust. 1 lit. c RODO), w szczególności związane z procesem nauczania, działalnością wychowawczą, opiekuńczą oraz innych działań statutowych wynikających z ustaw, w szczególności: ustawy z dnia 7 września 1991 r. o systemie oświaty (Dz. U. z 2021 r. poz. 4, 1237 z późn. zm.) oraz ustawy z dnia 14 grudnia 2016 r. Prawo oświatowe (Dz. U. z 2021 r. poz. 1082 z późn. zm.);</li><li>niezbędność przetwarzania w celu wykonania zadania realizowanego w interesie publicznym (art. 6 ust. 1 lit. e RODO).</li></ol></li>
<li>Pani/Pana dane osobowe nie są udostępniane innym odbiorcom z wyłączeniem podmiotów do tego uprawnionych, takich jak: podmioty upoważnione do odbioru danych osobowych na podstawie odpowiednich przepisów prawa oraz podmioty, które przetwarzają dane osobowe w imieniu Administratora na podstawie zawartej z Administratorem umowy powierzenia przetwarzania danych osobowych.</li>
<li>Pani/Pana dane osobowe po zrealizowaniu celu, dla którego zostały zebrane, będą przetwarzane w celach archiwalnych i przechowywane przez okres niezbędny wynikający z przepisów dotyczących archiwizowania dokumentów obowiązujących u Administratora (Rzeczowy Wykaz Akt), zgodnie z ustawą z dnia 14 lipca 1983 r. o narodowym zasobie archiwalnym i archiwach (Dz. U. z 2018 r. poz. 217 z późn. zm.).</li>
<li>Posiada Pani/Pan prawo:
<ol type="1"><li>dostępu do treści swoich danych, na podstawie art. 15 RODO;</li><li>żądania sprostowania danych, które są nieprawidłowe, na podstawie art. 16 RODO;</li><li>żądania usunięcia danych na podstawie art. 17 RODO, gdy dane nie są już niezbędne do celów, dla których zostały zebrane, lub dane przetwarzane są niezgodnie z prawem;</li><li>do przenoszenia danych, na podstawie art. 20 RODO;</li><li>do wniesienia sprzeciwu wobec przetwarzania danych osobowych, na podstawie art. 21 RODO;</li><li>ograniczenia przetwarzania, na podstawie art. 18 RODO, gdy: osoba, której dane dotyczą, kwestionuje prawidłowość danych osobowych; przetwarzanie jest niezgodne z prawem, a osoba, której dane dotyczą, sprzeciwia się usunięciu danych, żądając w zamian ograniczenia ich wykorzystywania; administrator nie potrzebuje już danych osobowych do celów przetwarzania, ale są one potrzebne osobie, której dane dotyczą, do ustalenia, dochodzenia lub obrony roszczeń;</li><li>do odwołania zgody w dowolnym momencie wobec przetwarzania danych osobowych opartego na art. 6 ust. 1 lit. a, bez wpływu na zgodność z prawem przetwarzania, którego dokonano na podstawie zgody przed jej cofnięciem.</li></ol></li>
<li>Pani/Pana dane osobowe nie będą przekazywane do państwa trzeciego/organizacji międzynarodowej.</li>
<li>Pani/Pana dane osobowe nie będą przetwarzane w sposób zautomatyzowany i nie będą poddawane profilowaniu.</li>
<li>Przysługuje Pani/Panu prawo do wniesienia skargi do organu nadzorczego, tj. Prezesa Urzędu Ochrony Danych Osobowych, gdy uzna Pani/Pan, iż przetwarzanie danych osobowych Pani/Pana dotyczących narusza przepisy ogólnego rozporządzenia o ochronie danych osobowych z dnia 27 kwietnia 2016 r.</li></ol>
<p>Dyrektor Szkoły Podstawowej nr 14 w Pabianicach<br>dr Dariusz Wypych</p>`,
    },
  };

  /* ---------- Kategorie wpisów ---------- */
  const CATS = {
    aktualnosci: { t: 'Aktualności', sec: '' },
    'projekt-fers': {
      t: 'Projekt FERS',
      sec: 'Nasze projekty',
      x: 'Projekt „Edukacja i działanie na rzecz zrównoważonej przyszłości przez uczniów Szkoły Podstawowej nr 14 w Pabianicach” (2024-1-PL01-KA122-SCH-000238339) finansowany z programu Fundusze Europejskie dla Rozwoju Społecznego (FERS).',
    },
    'laboratoria-przyszlosci': {
      t: 'Laboratoria Przyszłości',
      sec: 'Nasze projekty',
      x: 'Zajęcia z wykorzystaniem sprzętu zakupionego w ramach programu „Laboratoria Przyszłości”.',
    },
    etwinning: {
      t: 'eTwinning',
      sec: 'Nasze projekty',
      x: 'Międzynarodowy projekt „Let’s build bridges, not walls!” – wyróżniony Krajową Odznaką Biura eTwinning.',
    },
    galerie: { t: 'Galerie zdjęć', sec: '' },
    'oferty-pracy': { t: 'Oferty pracy', sec: '' },
  };

  /* ---------- Wpisy ----------
   id = adres wpisu, c = kategoria, d = data, b = akapity, i = zdjęcia (pierwsze = główne), l = załączniki */
  const POSTS = [
    {
      id: 'mein-traumhaus-moj-wymarzony-dom',
      c: 'aktualnosci',
      t: '„Mein Traumhaus. Mój wymarzony dom”',
      d: '4 grudnia 2026',
      x: 'Ósmoklasiści w szkolnym projekcie z języka niemieckiego opisali po niemiecku dom swoich marzeń.',
      b: [],
      i: [
        'uploads/2026/12/Wystawa-szkolna-1024x890.jpg',
        'uploads/2026/12/1m.jpg',
        'uploads/2026/12/2m.jpg',
        'uploads/2026/12/Dyplomy-zwycięzców1.jpg',
      ],
    },
    {
      id: 'miedzynarodowy-dzien-praw-dziecka-w-naszej-szkole',
      c: 'aktualnosci',
      t: 'Międzynarodowy Dzień Praw Dziecka w naszej szkole',
      d: '26 listopada 2026',
      b: [
        '25 listopada w naszej szkole odbył się uroczysty apel z okazji Międzynarodowego Dnia Praw Dziecka. Była to wyjątkowa okazja, aby przypomnieć wszystkim uczniom, jak ważne są prawa dziecka, ich znajomość i przestrzeganie w codziennym życiu.',
        'W wydarzeniu artystycznym wystąpiła klasa 6b wraz z chórem szkolnym. Szczególnym momentem uroczystości był solowy występ dwóch uczennic Poli i Zosi, które zaprezentowały piosenkę poświęconą prawom dziecka. Występ spotkał się z dużym zainteresowaniem i stworzył wyjątkową atmosferę.',
        'Apel został przygotowany przez pedagogów szkolnych, psychologa oraz wychowawcę klasy 6b.',
        'Dziękujemy wszystkim uczniom i osobom zaangażowanym w przygotowanie tej ważnej uroczystości. Pamiętajmy, że każde dziecko ma prawo do szacunku, bezpieczeństwa, miłości i szczęśliwego dzieciństwa!',
      ],
      i: [
        'uploads/2026/11/1000031511-1024x771.jpg',
        'uploads/2026/11/1000031502.jpg',
        'uploads/2026/11/1000031504.jpg',
        'uploads/2026/11/1000031509.jpg',
        'uploads/2026/11/1000031498.jpg',
      ],
    },
    {
      id: 'mistrzostwa-powiatu-w-pilce-siatkowej-id',
      c: 'aktualnosci',
      t: 'Mistrzostwa Powiatu w piłce siatkowej (ID)',
      d: '25 listopada 2026',
      b: [
        'W dniach 23 listopada (dziewczęta) i 24 listopada (chłopcy) 2026 r. w Szkole Podstawowej w Dobroniu odbyły się Mistrzostwa Powiatu w piłce siatkowej w ramach Igrzysk Dzieci.',
        'W zawodach chłopców wzięły udział następujące szkoły: SP Dobroń, SP Lutomiersk, SP Pawlikowice, SP Wola Zaradzyńska, SP nr 14 Pabianice i SP nr 17 Pabianice. Chłopcy w składzie: Kacalak Tymon, Kotas Krzysztof, Kraska Paweł, Maciejewski Michał, Piwoński Tomek, Wardęcki Michał, Gajda Mikołaj, Walaszczyk Natan, Włodarczyk Wojciech, Maciński Mateusz zawody zakończyli na II miejscu. Mistrzem Powiatu została SP w Dobroniu.',
        'W zawodach dziewcząt wzięło udział siedem szkół: SP 3 i SP 14 w Pabianicach, SP Kazimierz, SP Petrykozy, SP Dobroń, SP Konstantynów Łódzki i SP Wola Zaradzyńska. Mistrzem Powiatu zostały siatkarki z SP nr 1 w Konstantynowie Łódzkim. Nasza reprezentacja w składzie: Sulima Kornelia, Blaszczyk Hanna, Hałuszczak Amelia, Krystera Wiktoria, Mokracka Hanna, Wichlińska Zofia, Zambrowicz Maja, Urbankiewicz Maria, Bednarek Julia, Hrytsenko Natalia zajęła miejsce V.',
        'Gratulujemy!',
      ],
      i: ['uploads/2026/11/ch26-1024x771.jpeg', 'uploads/2026/11/dz26.jpeg'],
    },
    {
      id: 'ogolnopolski-konkurs-szachowy-konik-szachowy-edycja-jesienna',
      c: 'aktualnosci',
      t: 'Ogólnopolski Konkurs Szachowy „Konik Szachowy” – edycja jesienna',
      d: '19 listopada 2026',
      b: [
        'W czwartek, 19 listopada uczniowie naszej szkoły wzięli udział w Ogólnopolskim Konkursie Szachowym „Konik Szachowy”. Zadaniem uczestników było rozwiązanie 30 zadań szachowych w ciągu 60 minut. W tym samym czasie do rywalizacji przystąpili uczniowie nie tylko z całej Polski, ale również z czterech innych krajów europejskich: Włoch, Francji, Hiszpanii i Niemiec.',
        'Zawodnicy z „14-tki” wystartowali we wszystkich kategoriach wiekowych przewidzianych dla szkół podstawowych.',
        'W najmłodszej kategorii „Pionek” (rocznik 2017 i młodsi) naszą szkołę reprezentowali: Bartłomiej Janicki, Andrii Pyrohov i Adam Gajda. W kategorii „Goniec” (roczniki 2014–2016) udział wzięli: Emil Grodzki, Artur Pilarczyk, Pola Kacała, Tomasz Piwoński i Mikołaj Gajda. W najstarszej kategorii „Wieża” (roczniki 2012–2013) zadania rozwiązywali: Daria Rybarczyk, Antoni Kozłowski i Kamil Zglinicki.',
        'Wyniki konkursu zostaną przekazane szkołom w ciągu kilku tygodni od jego przeprowadzenia.',
        'Trzymamy kciuki za naszych zawodników i serdecznie dziękujemy za udział w konkursie!',
      ],
      i: [
        'uploads/2026/11/2026-11-19_164614-1024x547.jpg',
        'uploads/2026/11/2026-11-19_164706.jpg',
      ],
    },
    {
      id: 'kartka-dla-rodaka',
      c: 'aktualnosci',
      t: '„Kartka dla Rodaka”',
      d: '9 listopada 2026',
      x: 'Świąteczne kartki przygotowało 154 uczniów klas 4–7.',
      b: [],
      i: [
        'uploads/2026/11/Wystawa2-1024x892.jpg',
        'uploads/2026/11/Kartki-1.jpg',
        'uploads/2026/11/Kartki-2.jpg',
        'uploads/2026/11/Kartki-3.jpg',
        'uploads/2026/11/Kartki-4.jpg',
        'uploads/2026/11/Uczestnicy-klasa-4a.jpg',
        'uploads/2026/11/Uczestnicy-klasa-4b-1.jpg',
        'uploads/2026/11/Uczestnicy-klasa-5a.jpg',
        'uploads/2026/11/Uczestnicy-klasa-5b.jpg',
        'uploads/2026/11/Uczestnicy-klasa-6a.jpg',
        'uploads/2026/11/Uczestnicy-klasa-6b.jpg',
        'uploads/2026/11/Uczestnicy-klasa-7a.jpg',
        'uploads/2026/11/Uczestnicy-klasa-7b.jpg',
        'uploads/2026/11/Zwycięskie-kartki-1.jpg',
        'uploads/2026/11/Zwycięskie-kartki-2.jpg',
      ],
    },
    {
      id: 'mistrzostwa-pabianic-w-siatkowce-id',
      c: 'aktualnosci',
      t: 'Mistrzostwa Pabianic w siatkówce (ID)',
      d: '9 listopada 2026',
      b: [
        'W dniu 5 listopada 2026 r. w hali sportowej przy ul. Grabowej odbyły się Mistrzostwa Pabianic w siatkówce chłopców w ramach Igrzysk Dzieci. Szkoły reprezentowały drużyny ze szkół: SP 1, SP 2, SP 13, SP 14, SP 16, SP 17, SP a’Paulo, które zostały podzielone na dwie grupy. Zespół chłopców rozgrywki grupowe ukończył na pierwszym miejscu, wygrywając ze SP 17 i SP 1. W półfinale pokonali drużynę z SP a’Paulo. W finale o pierwsze miejsce wygrali z SP 17.',
        'Awans do rozgrywek powiatowych i złote medale dla naszej szkoły wywalczyli: Kacalak Tymon, Guzicki Jakub, Kotas Krzysztof, Kraska Paweł, Maciejewski Michał, Piwoński Tomek, Wardęcki Michał, Gajda Mikołaj, Walaszczyk Natan, Włodarczyk Wojciech, Maciński Mateusz.',
        'Dzień później w tej samej hali rywalizowały dziewczęta. W turnieju wzięły udział następujące szkoły: SP 1, SP 3, SP 9, SP 13, SP 14, SP 16, SP 17, które zostały podzielone na dwie grupy. Nasz zespół rozgrywki grupowe ukończył na pierwszym miejscu. Dziewczęta w półfinale pokonały drużynę z SP 16. W finale przegrały z siatkarkami z SP 3.',
        'Awans do rozgrywek powiatowych i srebrne medale dla naszej szkoły wywalczyły: Sulima Kornelia, Blaszczyk Hanna, Hałuszczak Amelia, Krystera Wiktoria, Mokracka Hanna, Wichlińska Zofia, Zambrowicz Maja, Urbankiewicz Maria, Bednarek Julia.',
        'Gratulujemy i życzymy kolejnych sukcesów!',
      ],
      i: ['uploads/2026/11/s2-1024x737.jpg', 'uploads/2026/11/s4.jpg'],
    },
    {
      id: 'mistrzostwa-pabianic-w-siatkowce-ims',
      c: 'aktualnosci',
      t: 'Mistrzostwa Pabianic w siatkówce (IMS)',
      d: '3 listopada 2026',
      b: [
        'W piątek 30 października drużyna dziewcząt zdobyła 1. miejsce w Mistrzostwach Pabianic w piłce siatkowej w ramach Igrzysk Młodzieży Szkolnej, wygrywając wszystkie mecze bez straty seta.',
        'Dziewczęta grały w składzie: Maja Młynarczyk (kapitan), Nikola Kudlińska, Lena Gryś, Michalina Olkusz, Alicja Wlazłowicz, Wiktoria Kurowska, Pola Srzelec, Natalia Lesman.',
        'Ogromne gratulacje!',
      ],
      i: ['uploads/2026/11/891210037_2195196471347156_8694100519045145469_n-1024x768.jpg'],
    },
    {
      id: 'mistrzostwa-powiatu-w-badmintonie-2',
      c: 'aktualnosci',
      t: 'Mistrzostwa Powiatu w badmintonie',
      d: '26 października 2026',
      b: [
        'W piątek 23 października w Hali Powiatowej w Pabianicach został rozegrany turniej badmintona dziewcząt i chłopców w kategorii Igrzyska Młodzieży Szkolnej o Mistrzostwo Powiatu.',
        'Dziewczęta w składzie: Lena Gryś, Nikola Kudlińska i Oliwia Jardzioch zajęły 2. miejsce. Chłopcy w składzie: Antoni Kraszewski i Ignacy Gurazda ukończyli turniej na 4. miejscu.',
        'Gratulujemy!',
      ],
      i: ['uploads/2026/11/bad12-768x1024.jpg'],
    },
    {
      id: 'kolorowy-bilet',
      c: 'aktualnosci',
      t: '„Kolorowy bilet”',
      d: '26 października 2026',
      b: [],
      i: ['uploads/2026/10/Wystawa1-679x1024.jpg'],
    },
    {
      id: 'mistrzostwa-pabianic-i-powiatu-szkol-podstawowych-w-tenisie-stolowym',
      c: 'aktualnosci',
      t: 'Mistrzostwa Pabianic i Powiatu szkół podstawowych w tenisie stołowym',
      d: '25 października 2026',
      b: [
        'W dniu 9.10.2026 r. w hali MOSiR odbyły się Mistrzostwa Pabianic szkół podstawowych w tenisie stołowym chłopców w kategorii Igrzyska Młodzieży Szkolnej. W zawodach wzięły udział następujące szkoły: SP 1, SP 3, SP 9, SP 14, SP 16 i SP a’Paulo.',
        'Nasi uczniowie: Jan Gurazda i Szymon Kowalczyk zajęli V miejsce.',
        '22.10.2026 r. w Szkole Podstawowej w Chechle odbyły się Mistrzostwa Powiatu Pabianickiego w tenisie stołowym w kategorii Igrzyska Dzieci.',
        'Reprezentacja chłopców w składzie: Tymon Kacalak, Natan Walaszczyk i Jakub Guzicki zajęła 4. miejsce.',
        'Gratulujemy!',
      ],
      i: ['uploads/2026/11/WhatsApp-Image-2026-11-03-at-11.24.06-1024x771.jpeg'],
    },

    {
      id: 'edukacja-i-dzialanie-na-rzecz-zrownowazonej-przyszlosci-prace-naszych-uczniow',
      c: 'projekt-fers',
      t: '„Edukacja i działanie na rzecz zrównoważonej przyszłości” – prace naszych uczniów',
      d: '26 lutego 2026',
      b: ['Prace uczniów przygotowane w ramach projektu FERS:'],
      i: ['uploads/2026/02/GREEN_DEAL-724x1024.png'],
      l: [
        [
          'Praca 1',
          'https://onedrive.live.com/?redeem=aHR0cHM6Ly8xZHJ2Lm1zL2IvYy80MDI5M2QwMDIwOWNjMTVlL0lRQmU0UmN1WkJ5SVQ1NUtXallCMUhoMEFiYk92bElhS3hBejFJdTBmbVJINU1v&cid=40293D00209CC15E&id=40293D00209CC15E%21s2e17e15e1c644f889e4a5a3601d47874&parId=40293D00209CC15E%21sea8cc6beffdb43d7976fbc7da445c639&o=OneUp',
        ],
        [
          'Praca 2',
          'https://onedrive.live.com/?redeem=aHR0cHM6Ly8xZHJ2Lm1zL2IvYy80MDI5M2QwMDIwOWNjMTVlL0lRRENOTHdCSUhtVlFKVWgxVFMzU1RRM0FRcjVtbHJ3dkZ4eGpOQTRmLWNlYVpz&cid=40293D00209CC15E&id=40293D00209CC15E%21s01bc34c2792040959521d534b7493437&parId=40293D00209CC15E%21sea8cc6beffdb43d7976fbc7da445c639&o=OneUp',
        ],
        [
          'Praca 3',
          'https://onedrive.live.com/?redeem=aHR0cHM6Ly8xZHJ2Lm1zL2IvYy80MDI5M2QwMDIwOWNjMTVlL0lRRFhNTGFtYURBNVFJV2hDcFd6THMtYUFkNjJfN1pIYWw0V2tSQ0xjMExFbzZ3&cid=40293D00209CC15E&id=40293D00209CC15E%21sa6b630d73068403985a10a95b32ecf9a&parId=40293D00209CC15E%21sea8cc6beffdb43d7976fbc7da445c639&o=OneUp',
        ],
        [
          'Praca 4',
          'https://onedrive.live.com/?redeem=aHR0cHM6Ly8xZHJ2Lm1zL2IvYy80MDI5M2QwMDIwOWNjMTVlL0lRQzhFWXktWFN0dVRwQTRET1Uta3J5M0FVbVRhZ1ZXejhNSkF0eFEzSkxZclk0&cid=40293D00209CC15E&id=40293D00209CC15E%21sbe8c11bc2b5d4e6e90380ce53e92bcb7&parId=40293D00209CC15E%21sea8cc6beffdb43d7976fbc7da445c639&o=OneUp',
        ],
        [
          'Praca 5',
          'https://onedrive.live.com/?redeem=aHR0cHM6Ly8xZHJ2Lm1zL2IvYy80MDI5M2QwMDIwOWNjMTVlL0lRQmR1U0ZFYzJBVFFvZGRza3hhT2wxNEFhNXNuNWNvWTA4RWxrR0V4eDdJTVNZ&cid=40293D00209CC15E&id=40293D00209CC15E%21s4421b95d60734213875db24c5a3a5d78&parId=40293D00209CC15E%21sea8cc6beffdb43d7976fbc7da445c639&o=OneUp',
        ],
      ],
    },
    {
      id: 'podsumowania-projektu-fers',
      c: 'projekt-fers',
      t: 'Podsumowanie projektu FERS',
      d: '7 stycznia 2026',
      b: [
        'W ramach podsumowania projektu FERS pt. „Edukacja i działanie na rzecz zrównoważonej przyszłości przez uczniów Szkoły Podstawowej nr 14 w Pabianicach” jego uczestnicy przedstawili społeczności szkolnej krótką prezentację podsumowującą dwutygodniowy pobyt w Grecji. Była to okazja do podzielenia się wrażeniami i zdobytymi doświadczeniami oraz zaprezentowania poszczególnych etapów projektu, jego realizacji oraz uzyskanych efektów. Wszyscy uczniowie naszej szkoły z zainteresowaniem wysłuchali opowieści koleżanek i kolegów, obejrzeli fotorelację z wyjazdu oraz uzyskali odpowiedzi na pytania dotyczące projektu.',
        'Projekt „Edukacja i działanie na rzecz zrównoważonej przyszłości przez uczniów Szkoły Podstawowej nr 14 w Pabianicach” (2024-1-PL01-KA122-SCH-000238339) sfinansowany został z programu Fundusze Europejskie dla Rozwoju Społecznego (FERS) ze środków Europejskiego Funduszu Społecznego Plus (EFS+) w podziale: 82,52% środki europejskie i 17,48% środki krajowe.',
      ],
      i: [
        'uploads/2026/01/12e45ea1-053d-41b0-bbc6-ce310acb1699-1024x768.jpg',
        'gallery/podsumowania-projektu-fers/thumbs/thumbs_2eba316d-0946-4fd1-93e4-ad7977ecb7ed.jpg',
        'gallery/podsumowania-projektu-fers/thumbs/thumbs_82d8bff8-e3ed-45ba-b946-b731694ee25c.jpg',
        'gallery/podsumowania-projektu-fers/thumbs/thumbs_817e8688-2721-4126-8585-73126e27132e.jpg',
        'gallery/podsumowania-projektu-fers/thumbs/thumbs_6780d14c-b597-4e02-a055-1368a9acbea3.jpg',
        'gallery/podsumowania-projektu-fers/thumbs/thumbs_91808424-1b1a-4c3c-974a-a5fea48941b6.jpg',
        'gallery/podsumowania-projektu-fers/thumbs/thumbs_a9bf3b81-665a-43a5-890a-565c85cdf96f.jpg',
      ],
    },
    {
      id: 'podsumowujemy-grecka-podroz-edukacyjna-z-fers',
      c: 'projekt-fers',
      t: 'Podsumowujemy grecką podróż edukacyjną z FERS',
      d: '26 listopada 2025',
      b: [
        'Projekt „Edukacja i działanie na rzecz zrównoważonej przyszłości przez uczniów Szkoły Podstawowej nr 14 w Pabianicach” (FERS, 2024-1-PL01-KA122-SCH-000238339) stał się dla naszej szkoły wydarzeniem łączącym kształcenie z praktycznym doświadczeniem: spacery edukacyjne, pracę warsztatową w szkole 3 Gymnasium Katerini, odkrywanie innej kultury i… spojrzenie na świat przez zielone okulary. Najważniejszą częścią przedsięwzięcia był wyjazd 25 uczniów i czterech opiekunów do Grecji, który odbył się w dniach od 27 października do 7 listopada 2025 r.',
        'Zanim uczniowie wyjechali do Grecji, szkołę partnerską odwiedził nasz Pan dyrektor i Pan Leszek Józefiak, który został wybrany jako jeden z opiekunów mobilności. Ten pierwszy kontakt miał duże znaczenie: poznaliśmy ludzi, zobaczyliśmy szkołę i jej zaplecze, porozmawialiśmy o programie i o tym, jak chcemy prowadzić wspólne zajęcia. Kiedy uczniowie rozpoczęli projekt, szybko oswoili się z nowym miejscem. Pracowali w międzynarodowych grupach, porównywali dane, szukali informacji, uczyli się korzystać z narzędzi cyfrowych i krytycznej analizy źródeł.',
        'Wyjazd do Grecji okazał się twórczy, angażujący i zachęcający naszą młodzież do samodzielnego myślenia. W terenie uczniowie obserwowali ekosystemy Riwiery Olimpijskiej, pytali ekspertów i mieszkańców o jakość powietrza i o recykling, zbierali materiały do prezentacji. Uczestniczyli też w wykładach i warsztatach cyfrowych w szkole partnerskiej, a praktyczne ćwiczenia językowe realizowali także podczas angażujących gier terenowych. Równolegle poznawali kraj pełen słońca, mitycznych opowieści i różnorodnych krajobrazów.',
        'Efekty pracy uczniów pokazują prezentacje i plakaty. Uczniowie zmierzyli się z pięcioma obszarami: Clean Air, Protect the Beauty, Second Life of Things, Green Lifestyle, Europe for Climate. W rezultacie 10 dni działań projektowych powstał materiał, który ma walor edukacyjny i może służyć nie tylko nam, lecz także innym szkołom. Na uwagę zasługują plakaty, które prezentujemy pod podsumowaniem, bo symbolicznie sumują one wiedzę pozyskaną przez uczniów w Grecji.',
        'W trakcie projektu uczniowie rozwijali kompetencje językowe, cyfrowe i społeczne. Były to dzieci o mniejszych szansach edukacyjnych, dla których to doświadczenie było bezcenną lekcją budującą odwagę i poczucie sprawczości. Nauczyciele poszerzyli swój warsztat dydaktyczny. A cała społeczność szkolna zyskała nowe spojrzenie na ekologię i na rolę szkoły w budowaniu świadomych, uważnych młodych ludzi.',
        'W ramach tego samego projektu kształciła się również nasza kadra: pięć nauczycielek wzięło udział w kursie „AI tools for teachers” w Grecji, organizowanym przez Olympus Education Services. Podczas zajęć poznały one nowe narzędzia i nowe metody z wykorzystaniem możliwości sztucznej inteligencji. Rozmowy w grupach, zadania z design thinking i praktyczne ćwiczenia sprawiły, że wróciły z pomysłami, które dziś wpływają na sposób, w jaki realizujemy lekcje.',
        'Projekt „Edukacja i działanie na rzecz zrównoważonej przyszłości przez uczniów Szkoły Podstawowej nr 14 w Pabianicach” (2024-1-PL01-KA122-SCH-000238339) finansowany jest z programu Fundusze Europejskie dla Rozwoju Społecznego (FERS) ze środków Europejskiego Funduszu Społecznego Plus (EFS+) w podziale: 82,52% środki europejskie i 17,48% środki krajowe.',
      ],
      i: [
        'uploads/2025/11/Zdjęcie-WhatsApp-2025-11-02-o-12.11.30_3ebd81ac-1024x768.jpg',
        'gallery/fers/thumbs/thumbs_1.jpg',
        'gallery/fers/thumbs/thumbs_2.jpg',
        'gallery/fers/thumbs/thumbs_4.jpg',
        'gallery/fers/thumbs/thumbs_7.jpg',
        'gallery/fers/thumbs/thumbs_8.jpg',
        'gallery/fers/thumbs/thumbs_GREEN_DEAL.png',
        'gallery/fers/thumbs/thumbs_IMG-20251028-WA0044.jpg',
        'gallery/fers/thumbs/thumbs_IMG-20251028-WA0047.jpg',
        'gallery/fers/thumbs/thumbs_IMG-20251028-WA0050.jpg',
        'gallery/fers/thumbs/thumbs_IMG-20251028-WA0116.jpg',
        'gallery/fers/thumbs/thumbs_IMG-20251029-WA0140.jpg',
        'gallery/fers/thumbs/thumbs_IMG-20251030-WA0023.jpg',
        'gallery/fers/thumbs/thumbs_IMG-20251106-WA0090.jpg',
        'gallery/fers/thumbs/thumbs_RECYCLING.png',
        'gallery/fers/thumbs/thumbs_SECOND_LIFE.png',
        'gallery/fers/thumbs/thumbs_Zdjęcie-WhatsApp-2025-10-28-o-12.08.13_9415e8fd.jpg',
        'gallery/fers/thumbs/thumbs_Zdjęcie-WhatsApp-2025-10-29-o-10.02.59_85637e4a.jpg',
        'gallery/fers/thumbs/thumbs_Zdjęcie-WhatsApp-2025-10-29-o-10.03.00_75a989c8.jpg',
        'gallery/fers/thumbs/thumbs_Zdjęcie-WhatsApp-2025-10-29-o-10.30.53_c1b74ba4.jpg',
      ],
    },
    {
      id: 'pozdrowienia-z-grecji',
      c: 'projekt-fers',
      t: 'Pozdrowienia z Grecji!',
      d: '28 maja 2025',
      b: [
        'Nasze nauczycielki pozdrawiają z Grecji!',
        'Pięć wspaniałych nauczycielek i pedagożek – Pani Beata, Jola, Ania, Natalia i Magdalena – bierze udział w wyjątkowym kursie „AI tools for teachers”, który odbywa się w ramach programu finansowanego z funduszy unijnych.',
        'Jak wszyscy możemy zauważyć, sztuczna inteligencja przestaje być futurystyczną wizją, a staje się częścią codzienności, także w szkolnej rzeczywistości. Nasze nauczycielki już pierwszego dnia kursu przekonały się, jak bardzo AI może wspierać nauczyciela – nie tylko w planowaniu zajęć, ale też w personalizowaniu nauczania i monitorowaniu postępów uczniów.',
        'Zajęcia łączą teorię z praktyką – wykłady porządkują wiedzę o sztucznej inteligencji, pokazują konkretne narzędzia i ich możliwości. Uczestniczki pracują też w grupach metodą design thinking, analizując wyzwania współczesnej szkoły i projektując rozwiązania, które uczą krytycznego podejścia do nowych technologii.',
        'To intensywny tydzień, pełen inspirujących rozmów, nowych pomysłów i odkryć. Kurs nie tylko poszerza kompetencje cyfrowe, ale pozwala też spojrzeć z nowej perspektywy na rolę nauczyciela w erze AI.',
        'Projekt realizowany jest na zasadach Programu Erasmus+ w ramach projektu Zagraniczna mobilność edukacyjna uczniów i kadry edukacji szkolnej, finansowanego ze środków programu Fundusze Europejskie dla Rozwoju Społecznego (FERS). #FunduszeUE',
      ],
      i: ['uploads/2025/05/Messenger_creation_2974AB07-55AD-4FAC-B4AC-5FCC9962B511.jpeg'],
    },
    {
      id: 'lista-osob-zakwalifikowanych',
      c: 'projekt-fers',
      t: 'Lista osób zakwalifikowanych',
      d: '25 kwietnia 2025',
      b: [],
      i: ['uploads/2025/04/gratulacje.jpg'],
      l: [
        [
          'Lista osób zakwalifikowanych do projektu',
          '2025/04/Protokół-Komisji-Rekrutacyjnej-przy-ogłaszaniu-wyników-2.pdf',
        ],
      ],
    },
    {
      id: 'rekrutacja-3',
      c: 'projekt-fers',
      t: 'Rekrutacja do projektu FERS',
      d: '30 marca 2025',
      b: [
        'Zapraszamy uczniów klas V, VI i VII naszej szkoły, znajdujących się w sytuacji mniejszych szans edukacyjnych, do udziału w rekrutacji do projektu nr 2024-1-PL01-KA122-SCH-000238339 pt. „Edukacja i działanie na rzecz zrównoważonej przyszłości przez uczniów Szkoły Podstawowej nr 14 w Pabianicach”. Rekrutacja rozpoczyna się 1 kwietnia 2025 roku i potrwa do 9 kwietnia 2025 roku, do godz. 12:00. Szczegóły na temat jej przebiegu znajdują się w regulaminie rekrutacji. Poniżej znajduje się regulamin, formularz zgłoszeniowy (które można samodzielnie wydrukować) oraz klauzula informacyjna, z którą należy się zapoznać przed złożeniem dokumentów. Wydrukowane dokumenty znajdują się również w sekretariacie szkoły.',
      ],
      i: ['uploads/2025/03/rekrutacja_SP-Pabianice2-724x1024.png'],
      l: [
        ['Regulamin', '2025/03/Regulamin-Rekrutacji-Uczniów-2.docx'],
        ['Formularz zgłoszeniowy ucznia', '2025/03/Zał_1-formularz-zgloszeniowy-uczen.docx'],
        ['Klauzule informacyjne', '2025/03/Zał_2-klauzule-informacyjne-2024-vfin.pdf'],
        ['Instrukcja wypełnienia dokumentów zgłoszeniowych', '2025/03/Zał_3_Instrukcja2.docx'],
        [
          'Wzór umowy uczestnika ze szkołą',
          '2025/03/Zał_4-umowa-z-uczestnikiem-fers-2024-sch-vfi.docx',
        ],
        ['Zakres danych do umowy', '2025/03/Zał_5-do-umowy_zakres-danych-vfin.pdf'],
      ],
    },
    {
      id: 'projekt-unijny-fers',
      c: 'projekt-fers',
      t: 'Projekt unijny FERS',
      d: '12 marca 2025',
      b: [
        'Droga Szkolna Społeczności,',
        'Miło nam jest poinformować, że otrzymaliśmy dofinansowanie na projekt finansowany ze środków Europejskiego Funduszu Społecznego Plus (EFS+), Fundusze Europejskie dla Rozwoju Społecznego 2021–2027 (FERS) w ramach projektu „Zagraniczna mobilność edukacyjna uczniów i kadry edukacji szkolnej”, o numerze 2024-1-PL01-KA122-SCH-000238339.',
        'Całkowita kwota dofinansowania wynosi 253 387,68 złotych, z czego 209 095,51 złotych pochodzi z funduszy unijnych, pozostała kwota z budżetu państwa.',
        'Idea projektu pt. „Edukacja i działanie na rzecz zrównoważonej przyszłości przez uczniów Szkoły Podstawowej nr 14 w Pabianicach” zakłada uczestnictwo w projekcie 25 uczniów wyłonionych z klas V, VI i VII szkoły podstawowej (będących w momencie wyjazdu w roku szkolnym 2025/2026 w klasach VI, VII i VIII) i nauczycieli znajdujących się w mniej korzystnej sytuacji czy to ze względów zdrowotnych, czy też ekonomicznych, geograficznych, społecznych lub wynikających z różnic kulturowych.',
        'Celem Programu jest wzmocnienie i/lub nabycie kompetencji kluczowych uczniów i kadry szkoły: w zakresie rozumienia i tworzenia informacji; w zakresie wielojęzyczności; matematycznych oraz w zakresie nauk przyrodniczych, technologii i inżynierii; cyfrowych; osobistych, społecznych i w zakresie uczenia się; obywatelskich; w zakresie przedsiębiorczości; w zakresie świadomości i ekspresji kulturalnej. Mobilność zorganizowana zostanie jesienią 2025 roku, jednak rekrutacja opierać się będzie na wynikach, jakie osiągniecie w pierwszym semestrze obecnego roku szkolnego. Gorąco zachęcamy do zaangażowania się w życie szkoły oraz nauki, które mogą zaprocentować dwutygodniowym wyjazdem edukacyjnym do słonecznej Grecji! #FunduszeUE',
      ],
      i: [
        'uploads/2025/03/1-724x1024.png',
        'uploads/2025/03/plakat-informacyjny_SP-Pabianice.jpg',
        'uploads/2025/03/baner-informacyjny-na-wzorze-FERS.png',
      ],
      l: [['Grupa docelowa', '2025/03/Grupa-docelowa.pdf']],
    },

    {
      id: 'fizyka-z-goglami-class-vr',
      c: 'laboratoria-przyszlosci',
      t: 'Fizyka z goglami ClassVR',
      d: '19 czerwca 2026',
      b: [
        'W ramach programu Laboratoria Przyszłości przeprowadzono zajęcia dydaktyczno-wyrównawcze z fizyki z wykorzystaniem gogli ClassVR. Dzięki technologii wirtualnej rzeczywistości uczniowie mogli przenieść się w niedostępne na co dzień miejsca i zdobywać wiedzę w atrakcyjny sposób. Podczas zajęć odbyli wirtualną podróż na Marsa i Księżyc, poznając warunki panujące na tych ciałach niebieskich. Mieli również możliwość obejrzenia realistycznej symulacji czarnej dziury, co pozwoliło lepiej zrozumieć zagadnienia związane z kosmosem i astronomią.',
      ],
      i: [
        'uploads/2026/06/a2bbb843-5e25-445b-b4b6-ce56ec1624d0-768x1024.jpg',
        'uploads/2026/06/6367d985-0e97-4b39-9854-264b8ed4edf6-225x300.jpg',
      ],
    },
    {
      id: 'prace-za-pomoca-dlugopisow-3d',
      c: 'laboratoria-przyszlosci',
      t: 'Prace za pomocą długopisów 3D',
      d: '10 czerwca 2026',
      b: [
        'Warsztaty techniczne z długopisami 3D w ramach „Laboratoriów Przyszłości”, przeprowadzone przez p. Beatę M. w klasie 3a w ramach innowacji ogólnopolskiego programu Klasa w terenie.',
      ],
      i: [
        'uploads/2026/06/712545089_1470410424887878_4722389441716541138_n-1024x576.jpg',
        'uploads/2026/06/715486410_1470410504887870_1503383004357865142_n-300x169.jpg',
      ],
    },
    {
      id: 'sowy-sowki-z-puszki',
      c: 'laboratoria-przyszlosci',
      t: 'Sowy, sówki z puszki',
      d: '10 czerwca 2026',
      b: [
        'Uczniowie klas 6 wykonali prace plastyczno-techniczne przedstawiające sowy. Do ich wykonania wykorzystali puszki oraz różnorodne materiały dekoracyjne. Poszczególne elementy zostały połączone za pomocą pistoletów do kleju na gorąco. Praca rozwijała kreatywność, zdolności manualne oraz umiejętność bezpiecznego posługiwania się narzędziami.',
      ],
      i: [
        'uploads/2026/06/bc0dd476-1d22-4b5b-ae56-c7f71d3d479c-768x1024.jpg',
        'uploads/2026/06/c91fa32a-9fe3-4de0-8f15-0964ab4cf600-225x300.jpg',
        'uploads/2026/06/288192ad-ed52-4d40-a38d-814a933df09f-225x300.jpg',
        'uploads/2026/06/957452e1-e2f1-409b-be18-8eb467e72466-300x225.jpg',
        'uploads/2026/06/54e36069-fb16-4606-8e20-41dcc01392b7-225x300.jpg',
        'uploads/2026/06/3e0d6d7f-357d-4a24-8ccf-aef313343fd7-225x300.jpg',
        'uploads/2026/06/03d0cf58-5e0a-4b18-ba41-94ddc1d3c82d-225x300.jpg',
      ],
    },
    {
      id: 'wazony-i-nie-tylko-metoda-string-art',
      c: 'laboratoria-przyszlosci',
      t: 'Wazony i nie tylko metodą string art',
      d: '10 czerwca 2026',
      b: [
        'Uczniowie klasy 6a podczas lekcji techniki oraz 5a podczas projektu „Na skrzydłach wiedzy” wykonywali prace dekoracyjne – wazony oraz serduszka na desce. W trakcie zajęć korzystali z młotków i kombinerek zakupionych w ramach programu „Laboratoria Przyszłości”. Dzięki wykorzystaniu zakupionego wyposażenia uczniowie rozwijali umiejętności manualne, doskonalili precyzję pracy oraz poznawali zasady bezpiecznego posługiwania się narzędziami.',
      ],
      i: [
        'uploads/2026/06/f6c4b545-604a-41e9-bcd1-4e1e2e349b20-768x1024.jpg',
        'uploads/2026/06/e674fadf-3755-48c0-b214-510368ccefb1-300x225.jpg',
        'uploads/2026/06/0c2c9482-be4b-4ea0-8ea8-ab0cba72c124-225x300.jpg',
        'uploads/2026/06/2e6a0fe5-d230-40ac-81c8-086326e3d2b3-225x300.jpg',
        'uploads/2026/06/5eec8676-a0cc-4904-893e-f5c133828aa9-225x300.jpg',
        'uploads/2026/06/5e190a3e-c722-4c87-90ed-f3801a713eb8-225x300.jpg',
        'uploads/2026/06/4124a811-f7a6-4a4a-b822-beb0f09c766a-225x300.jpg',
        'uploads/2026/06/794582f3-d16e-4750-80e0-90754a146c8c-225x300.jpg',
        'uploads/2026/06/ee580522-a870-411d-9e30-98e42fd5f12c-225x300.jpg',
        'uploads/2026/06/dcb8410d-a418-41b4-a6d8-805f865c75f1-225x300.jpg',
        'uploads/2026/06/5f262173-b1cc-4e4b-8509-3e67b7cfc7ae-225x300.jpg',
        'uploads/2026/06/4ec07fab-73fa-4d79-bd64-209db4377187-300x225.jpg',
      ],
    },
    {
      id: 'makiety-skrzyzowania',
      c: 'laboratoria-przyszlosci',
      t: 'Makiety skrzyżowania',
      d: '10 czerwca 2026',
      b: [
        'W ramach programu „Laboratoria Przyszłości” uczniowie klas 4 wykorzystali pistolety do kleju na gorąco do wykonania makiet skrzyżowań drogowych. Podczas pracy rozwijali swoje umiejętności techniczne, kreatywność oraz zdolność współpracy w grupie. Wykonane makiety pozwoliły uczniom lepiej poznać zasady ruchu drogowego i bezpiecznego poruszania się po drogach.',
      ],
      i: [
        'uploads/2026/06/54164cc9-9ed8-4e71-bf9c-f54d871d5edb-768x1024.jpg',
        'uploads/2026/06/08bcfb57-056b-4353-8593-50a8ef1d0843-300x225.jpg',
        'uploads/2026/06/86babd02-d998-4803-a96b-778097c0444d-225x300.jpg',
        'uploads/2026/06/82eec6cc-eff2-4837-8760-2a58a365b138-300x225.jpg',
        'uploads/2026/06/45fbee17-3cb6-4d04-8427-877e7637c7df-300x225.jpg',
        'uploads/2026/06/17facec1-bcea-4553-abd4-67fb9ac901e6-300x225.jpg',
        'uploads/2026/06/a165006a-1176-40a1-8c1f-cfcc85ed7372-225x300.jpg',
      ],
    },
    {
      id: 'ekologia-w-laboratorium-przyszlosci',
      c: 'laboratoria-przyszlosci',
      t: 'Ekologia w Laboratorium Przyszłości',
      d: '10 czerwca 2026',
      b: [
        'W dniach 22 i 29 maja 2026 uczniowie klas szóstych, pod opieką p. Agnieszki Strzelec, mieli możliwość wykazać swoją kreatywność i umiejętności, tworząc prace za pomocą długopisów 3D zakupionych w ramach „Laboratoriów Przyszłości”. Zajęcia odbyły się w ramach projektu „Na skrzydłach wiedzy”. Motywem przewodnim była biologia, a przede wszystkim organizmy poznane wcześniej w czasie zajęć w ogródku przyszkolnym. Dzieci tworzyły z wielką pasją i zaangażowaniem, czego dowodem są przepiękne prace. Zapraszamy do obejrzenia galerii.',
      ],
      i: [
        'uploads/2026/06/1ddb4539-ff26-4273-8f4f-b30bb9ca58df.jpg',
        'uploads/2026/06/fd59283f-14fe-4b1e-bbc2-4b03a29a4e52-225x300.jpg',
        'uploads/2026/06/e8e8edf5-e1b8-488a-b839-ae2bbbc162c3-225x300.jpg',
        'uploads/2026/06/941ec50e-2c79-4b0c-be15-cc984cf55353-225x300.jpg',
        'uploads/2026/06/84854659-9dfa-4cde-abc0-103c4a762614-225x300.jpg',
        'uploads/2026/06/d0f39229-d00f-4a3e-823c-792bb3276362-225x300.jpg',
        'uploads/2026/06/fb34c965-8298-4ea0-9d1a-11aef9242bfe-225x300.jpg',
        'uploads/2026/06/28b3dc95-13c2-4965-96b3-4aced9dbd609-300x225.jpg',
        'uploads/2026/06/2e174670-1fac-4eb1-8d7a-65aa54864034-300x225.jpg',
        'uploads/2026/06/80b9e916-1a52-4333-9a91-ebdff6ad6158-300x225.jpg',
      ],
    },
    {
      id: 'dlugopisy-3d-na-zajeciach-z-chemii',
      c: 'laboratoria-przyszlosci',
      t: 'Długopisy 3D na zajęciach z chemii',
      d: '22 lutego 2026',
      b: [
        'W ramach zajęć rozwijających z chemii z Panią Natalią Otocką uczniowie klas 7 tworzyli uproszczone modele atomów przy użyciu długopisów 3D. Była to świetna okazja, aby w praktyczny sposób utrwalić wiedzę zdobytą na lekcjach chemii. Nauka połączona z kreatywnością sprawiła uczniom dużo radości, a własnoręcznie wykonane modele pomogły lepiej zrozumieć budowę atomu. Zajęcia spotkały się z dużym entuzjazmem – uczniowie pracowali z zaangażowaniem i świetnie się przy tym bawili. Podczas zajęć wykorzystane zostały długopisy 3D zakupione w ramach programu Laboratoria Przyszłości.',
      ],
      i: [
        'uploads/2026/02/52095f63-205b-4455-ab0f-7cf431bc0faa-768x1024.jpg',
        'uploads/2026/02/989942c6-c3b4-4357-b5e6-b6b06d91a221-225x300.jpg',
        'uploads/2026/02/8d684f49-a8fa-4404-9c8b-611aa4f3e164-225x300.jpg',
        'uploads/2026/02/069af183-99da-43ec-a212-b55a133ee697-225x300.jpg',
        'uploads/2026/02/3e7dee29-8618-425c-ae9f-313ce595a881-225x300.jpg',
        'uploads/2026/02/1831a2f5-9828-4271-8823-e0e6f33164b5-225x300.jpg',
        'uploads/2026/02/972beff8-7183-4178-aa72-561ed007f0ed-225x300.jpg',
        'uploads/2026/02/66035692-4060-41e6-af93-75f4846cdca9-225x300.jpg',
        'uploads/2026/02/c2c01017-b1d7-43aa-9c07-cae333636ea4-225x300.jpg',
        'uploads/2026/02/dc3a0a7a-dece-4dce-9020-96f6b1b4cce5-225x300.jpg',
        'uploads/2026/02/cbf0b785-e780-40ce-9dad-249f26ce89a2-225x300.jpg',
      ],
    },
    {
      id: 'polska-metoda-string-art',
      c: 'laboratoria-przyszlosci',
      t: 'Polska metodą string art',
      d: '20 listopada 2025',
      b: [
        'Podczas zajęć plastycznych w klasie 7 dzieci pracowały techniką string art, czyli tworzenia obrazu za pomocą naciąganej włóczki. Zadaniem uczestników było wykonanie mapy Polski. Dzieci najpierw zapoznały się z konturem mapy, a następnie – korzystając z przygotowanego szablonu – odwzorowały go na kartonie. Kolejnym etapem było tworzenie kompozycji z włóczki: owijanie, przeplatanie i napinanie nici tak, aby wypełnić całą mapę. Zajęcia rozwijały sprawność manualną, koncentrację, wyobraźnię przestrzenną oraz cierpliwość. Wszystkie dzieci wykonały swoje prace z dużym zaangażowaniem, wykorzystując narzędzia zakupione w ramach Laboratoriów Przyszłości.',
      ],
      i: [
        'uploads/2025/11/3c08dd2c-cc21-420c-b53e-f683dc2d6c46-768x1024.jpg',
        'uploads/2025/11/67c1fb73-eb74-4f1f-9032-de92655de037-225x300.jpg',
        'uploads/2025/11/54672c56-bcce-40d8-b4dd-691b40d14b5b-300x225.jpg',
        'uploads/2025/11/a3f18aba-da73-4400-a4fa-03adbef2f848-300x225.jpg',
        'uploads/2025/11/d802687d-5fb6-4f11-8fce-c13ab5afbeb2-300x225.jpg',
        'uploads/2025/11/b283330c-013b-4003-928d-6d259594c6d3-225x300.jpg',
        'uploads/2025/11/58996eab-befb-4654-9553-40ef1693c4c9-225x300.jpg',
        'uploads/2025/11/95119778-c025-4a2a-a132-011703bb0ff5-225x300.jpg',
        'uploads/2025/11/ce237a71-3678-4209-afee-a85eb468cc01-225x300.jpg',
        'uploads/2025/11/255193f9-0aa2-4ccf-95b6-c8ccada3c461-300x225.jpg',
        'uploads/2025/11/076e89dc-194a-4b52-a583-00d64bc710e2-225x300.jpg',
        'uploads/2025/11/8c78a1fd-1bd9-4454-9788-6044c1fb9c3b-225x300.jpg',
      ],
    },
    {
      id: 'jesienne-prace-za-pomoca-dlugopisow-3d',
      c: 'laboratoria-przyszlosci',
      t: 'Jesienne prace za pomocą długopisów 3D',
      d: '7 listopada 2025',
      b: [
        'Z klasą 6b na zajęciach technicznych poznawaliśmy możliwości długopisów 3D. Długopis 3D to narzędzie, które tworzy przestrzenne elementy z kolorowego plastiku, który po rozgrzaniu staje się plastyczny, a po chwili zastyga i twardnieje. Dzięki temu można budować kształty nie tylko na płaskiej kartce, ale w formie obiektów 3D.',
        'W czasie lekcji ćwiczyliśmy prowadzenie długopisu po liniach, tworzenie zwierzątek oraz łączenie elementów ze sobą. Uczyliśmy się też kontroli prędkości i dokładności prowadzenia ręki.',
        'Celem zajęć było rozwijanie precyzji manualnej, twórczości i umiejętności przestrzennych, poznanie nowego narzędzia technologicznego oraz bezpieczne posługiwanie się sprzętem, który pracuje w wysokiej temperaturze.',
      ],
      i: [
        'uploads/2025/11/898c5bd4-538e-41b1-b409-253a16bb72dc-768x1024.jpg',
        'uploads/2025/11/c273bc6b-2bb0-4d81-858e-774466ecb2f9-225x300.jpg',
        'uploads/2025/11/ef152d5f-bb7c-4b44-8271-0cc63d9ec186-225x300.jpg',
        'uploads/2025/11/b20679c6-972f-44a6-ba04-f4cc26b0116f-225x300.jpg',
        'uploads/2025/11/a6ce2791-029d-43cf-9fd7-1042d6a94a9b-225x300.jpg',
        'uploads/2025/11/69979e2c-fcbb-4730-bcd8-c14a1fc55176-225x300.jpg',
        'uploads/2025/11/11135503-2b0a-4224-a5e6-ac4d756183bd-225x300.jpg',
        'uploads/2025/11/a5df1193-1716-4db4-86c9-0186265553a9-225x300.jpg',
        'uploads/2025/11/3dea0f06-9332-49f6-b162-8e2c6d2c3df3-225x300.jpg',
        'uploads/2025/11/2e47ceac-b46d-469e-a92f-a1d7e79a8e4a-225x300.jpg',
        'uploads/2025/11/687c9b50-3617-4983-8501-18fbda8d3b38-225x300.jpg',
        'uploads/2025/11/0c826c4a-2eec-42cc-847a-c6e59284c4bf-225x300.jpg',
        'uploads/2025/11/1c8c003c-c5f5-4b58-88e2-44c2352e25fb-225x300.jpg',
        'uploads/2025/11/b1d46251-5bbc-4dd3-8eda-38de0f766323-225x300.jpg',
      ],
    },
    {
      id: 'makieta-osiedla',
      c: 'laboratoria-przyszlosci',
      t: 'Makieta osiedla',
      d: '',
      b: [
        'Podczas lekcji techniki uczniowie klas 6 wykonywali makiety przedstawiające fragment miasta. Praca odbywała się w zespołach, a uczniowie wykorzystali różne materiały, takie jak karton, papier, plastelina, klej na gorąco z pistoletu zakupionego w ramach Laboratoriów Przyszłości, farby oraz elementy z recyklingu. Zajęcia miały na celu rozwijanie umiejętności planowania, współpracy i kreatywnego myślenia, a także doskonalenie zdolności manualnych. Uczniowie z zaangażowaniem pracowali nad swoimi projektami, a efektem końcowym były estetyczne i pomysłowe makiety.',
      ],
      i: [
        'uploads/2025/10/0a012b09-c4be-4aa0-a3f3-e673ff390ac5-225x300.jpg',
        'uploads/2025/10/0a23416d-e292-43ed-adb6-73b592f647cb-225x300.jpg',
        'uploads/2025/10/8720960f-060e-4f20-80b2-64f690895926-225x300.jpg',
        'uploads/2025/10/a1e59ede-bf64-44c1-9dd7-41325f621f17-300x225.jpg',
        'uploads/2025/10/a42a2e7c-513d-4429-80df-2f729da135f2-225x300.jpg',
        'uploads/2025/10/dfce32ec-410e-4878-977c-e2c2c0629f2a-300x225.jpg',
        'uploads/2025/10/ac91c4a7-612d-49f3-9c55-83a5f4d53592-300x225.jpg',
        'uploads/2025/10/e41d278b-68c2-4305-8a9e-279f2dc86d93-225x300.jpg',
        'uploads/2025/10/e0965f3b-62c2-4f3c-9aee-4c0c7c1e7523-300x225.jpg',
      ],
    },

    {
      id: 'krajowa-odznaka-biura-etwinning',
      c: 'etwinning',
      t: 'Krajowa Odznaka Biura eTwinning',
      d: '14 października 2023',
      b: [
        'Jest nam niezmiernie miło poinformować, że nasz ubiegłoroczny międzynarodowy projekt „Let’s build bridges, not walls!” otrzymał Krajową Odznakę Biura eTwinning.',
        'Mamy w planach kolejny projekt – szczegóły przekażemy niebawem.',
      ],
      i: ['uploads/2023/10/eTwinning-1024x671.png'],
    },
    {
      id: 'konkurs',
      c: 'etwinning',
      t: 'Konkurs',
      d: '18 maja 2023',
      b: [
        'W maju został rozstrzygnięty konkurs na najciekawszą prezentację multimedialną o osobie niepełnosprawnej, która osiągnęła sukces w życiu.',
        'Uczniowie przygotowali niesamowite prezentacje, co więcej, część z nich została napisana w języku angielskim.',
        'Najciekawsze prace zostały zaprezentowane uczestnikom projektu „Let’s build bridges, not walls”.',
      ],
      i: ['uploads/2023/05/etw.jpg'],
    },
    {
      id: '8091',
      c: 'etwinning',
      t: 'Warsztaty wielkanocne z Warsztatem Terapii Zajęciowej',
      d: '18 maja 2023',
      b: [
        'Uczniowie działający w Szkolnym Kole Wolontariusza zorganizowali w ramach projektu eTwinning warsztaty wielkanocne dla podopiecznych Warsztatu Terapii Zajęciowej w Pabianicach.',
        'Przygotowaliśmy krótki koncert muzyczny w wykonaniu uczniów „Czternastki” oraz Państwowej Szkoły Muzycznej w Pabianicach, słodki poczęstunek oraz część główną – tworzenie kolorowych pisanek i palemek wielkanocnych.',
        'Wszystkim bardzo się podobało to spotkanie. Mamy w planach kolejne.',
      ],
      i: ['uploads/2023/04/340181883_1013292690044637_8233348738890404446_n-1024x768.jpg'],
    },
    {
      id: 'spotkania-online',
      c: 'etwinning',
      t: 'Spotkania online',
      d: '18 maja 2023',
      b: [
        'W kwietniu odbyły się 2 spotkania w ramach projektu „Let’s build bridges, not walls”, w których wzięli udział nauczyciele ze szkół partnerskich. Rozmawialiśmy o realizacji zadań projektowych, zaplanowaliśmy kolejne spotkania i wydarzenia.',
        'W maju miały miejsce dwa spotkania online dla uczniów, podczas których rozmawialiśmy o tolerancji oraz omawialiśmy prezentację przygotowaną przez założyciela projektu.',
        'W czerwcu odbędą się kolejne dwa spotkania i podsumowanie projektu.',
      ],
      i: ['uploads/2023/05/346148003_6186722668041058_5997846783560835109_n-1024x768.jpg'],
    },
    {
      id: 'uczestnicy-projektu',
      c: 'etwinning',
      t: 'Uczestnicy projektu',
      d: '23 marca 2023',
      b: [
        'Uczestnicy naszego projektu to uczniowie i nauczyciele pochodzący z państw zaznaczonych na poniższej mapie:',
      ],
      i: ['uploads/2023/03/etw.jpg', 'uploads/2023/03/MAPA-300x225.jpg'],
    },
    {
      id: 'lekcje-o-tolerancji',
      c: 'etwinning',
      t: 'Lekcje o tolerancji',
      d: '23 marca 2023',
      b: [
        'W marcu, podczas zajęć z wychowawcą, uczniowie klas 4–8 rozmawiali na temat tolerancji. Stworzyli wspólnie definicję tego słowa.',
        'Wykonali również plakaty, które pokazują, czym dla nich jest tolerancja.',
        'Wystawę prac uczniów można obejrzeć na parterze oraz na I piętrze budynku szkoły.',
      ],
      i: ['uploads/2023/03/Tolerancja-2-1024x736.jpg'],
    },
    {
      id: 'lets-build-bridges-not-walls',
      c: 'etwinning',
      t: 'Let’s build bridges, not walls!',
      d: '17 marca 2023',
      b: [
        'Miło nam poinformować, że od lutego czternastkowi Wolontariusze uczestniczą w realizacji projektu eTwinning „Let’s build bridges, not walls”.',
        'eTwinning to jeden z programów Unii Europejskiej, którego celem jest wymiana informacji, doświadczeń, materiałów edukacyjnych oraz doskonalenie umiejętności językowych. Uczniowie mają okazję poznać inne kraje, obyczaje, tradycje, zawiązać nowe przyjaźnie. Uczą się tolerancji dla odmienności.',
        'Współzałożycielem projektu jest Antonio Fornelli, nauczyciel ze szkoły Istituto d’Istruzione Superiore Statale „Enrico De Nicola” w Sesto San Giovanni we Włoszech. W projekcie biorą również udział uczniowie z Hiszpanii, Grecji, Czech i Turcji.',
      ],
      i: ['uploads/2023/03/project.png'],
      l: [
        [
          'Istituto d’Istruzione Superiore Statale „Enrico De Nicola”',
          'https://school-education.ec.europa.eu/en/networking/schools-organisations/istituto-distruzione-superiore-statale-enrico-de-nicola',
        ],
      ],
    },

    {
      id: 'swiateczne-paczki-i-kartki-dla-mieszkancow-dps-w-pabianicach-czesc-2',
      c: 'galerie',
      t: 'Świąteczne paczki i kartki dla mieszkańców DPS w Pabianicach – część 2',
      d: '5 marca 2026',
      b: [
        'W styczniu, już po świętach, ponownie wyruszyliśmy z pomocą i dobrym słowem. Tym razem odwiedziliśmy kolejny Dom Pomocy Społecznej w Pabianicach, przekazując paczki pełne herbatek, słodkości i drobnych niespodzianek. Mamy nadzieję, że te małe gesty życzliwości przyniosły mieszkańcom odrobinę ciepła i radości w zimowy czas.',
      ],
      i: ['uploads/2026/03/20260126_105727-1024x768.jpg'],
    },
    {
      id: 'dzien-babci-w-naszej-swietlicy',
      c: 'galerie',
      t: 'Dzień Babci w naszej świetlicy',
      d: '25 stycznia 2026',
      b: [
        'W ramach zajęć tematycznych z panią Martyną, z okazji Dnia Babci uczniowie wzięli udział w wyjątkowych, pełnych uśmiechu i wzruszeń aktywnościach. Dzieci rozpoczęły spotkanie od wykonania „testu znajomości babci” – zabawy, w której mogły sprawdzić, jak dobrze znają swoje ukochane babcie: ich ulubione potrawy, kolory, zajęcia czy wspólne rytuały. Ćwiczenie wywołało wiele radości i stało się okazją do rozmów o rodzinnych wspomnieniach.',
        'Kolejnym etapem zajęć było tworzenie laurek w formie książeczki. Każde dziecko przygotowało własną, miniaturową „książkę dla babci”, w której znalazły się rysunki, życzenia, krótkie opisy oraz ozdobne elementy wykonane różnymi technikami plastycznymi. Powstały prace pełne czułości, kolorów i dziecięcej kreatywności.',
        'Zajęcia były pięknym sposobem na uczczenie Dnia Babci, a wykonane książeczki staną się wyjątkową pamiątką dla najważniejszych osób w życiu naszych uczniów.',
      ],
      i: ['uploads/2026/01/IMG-20260125-WA0007-1024x1024.jpg'],
    },
    {
      id: 'zimowe-prace-plastyczne-w-swietlicy',
      c: 'galerie',
      t: 'Zimowe prace plastyczne w świetlicy',
      d: '18 stycznia 2026',
      b: [
        'W ostatnich dniach w naszej świetlicy zrobiło się naprawdę zimowo. Dzieci tworzyły różnorodne prace plastyczne inspirowane zimą – od śnieżnych pejzaży, przez bałwanki i zimowe zwierzęta, aż po kompozycje z wykorzystaniem waty, farb i kolorowego papieru.',
        'Podczas zajęć uczniowie rozwijali swoją kreatywność, sprawność manualną oraz wyobraźnię, eksperymentując z fakturami, kolorami i technikami. Każda praca była inna, wyjątkowa i pełna dziecięcej radości. Zimowe dekoracje ozdobiły naszą świetlicę, wprowadzając atmosferę ciepła i zimowej magii.',
        'To był czas twórczej zabawy, współpracy i odkrywania, jak pięknie można opowiadać o zimie za pomocą sztuki.',
      ],
      i: ['uploads/2026/01/IMG-20260117-WA0016-1024x445.jpg'],
    },
    {
      id: 'warsztaty-tworzenia-herbatek-dla-babci-i-dziadka',
      c: 'galerie',
      t: 'Warsztaty tworzenia herbatek dla Babci i Dziadka',
      d: '18 stycznia 2026',
      b: [
        'W ramach szkolnych obchodów Święta Babci i Dziadka uczniowie wzięli udział w wyjątkowych, pachnących warsztatach tworzenia herbatkowych kompozycji. Podczas zajęć dzieci, pod opieką pani Joli i pani Martyny, przygotowywały aromatyczne mieszanki na bazie herbaty liściastej, wzbogacając je o zioła, płatki kwiatów, przyprawy oraz suszone owoce.',
        'Każdy uczestnik mógł stworzyć własną, niepowtarzalną kompozycję smaków i zapachów – od delikatnych, kwiatowych po bardziej korzenne i rozgrzewające. Dzieci z ogromnym zaangażowaniem dobierały składniki, wąchały, porównywały i komponowały swoje herbatki, tworząc wyjątkowe prezenty dla ukochanych Babć i Dziadków.',
        'Warsztaty były nie tylko świetną zabawą, ale także okazją do rozwijania kreatywności, zmysłu estetycznego oraz wiedzy o naturalnych składnikach. Powstałe mieszanki zostały pięknie zapakowane, aby stać się pełnymi serca upominkami.',
      ],
      i: ['uploads/2026/01/IMG-20260117-WA0003-768x1024.jpg'],
    },
    {
      id: 'karnawalowe-prace-plastyczne-w-swietlicy',
      c: 'galerie',
      t: 'Karnawałowe prace plastyczne w świetlicy',
      d: '11 stycznia 2026',
      b: [
        'W ramach zajęć tematycznych związanych z karnawałem uczniowie naszej świetlicy wykonali barwne i efektowne karnawałowe fajerwerki. Do stworzenia prac wykorzystali farby oraz słomki, dzięki czemu mogli eksperymentować z techniką rozdmuchiwania kolorów i tworzyć niepowtarzalne kompozycje.',
        'Dzieci z dużą radością obserwowały, jak farba rozchodzi się na kartce, tworząc kształty przypominające rozbłyski fajerwerków. Zajęcia były okazją do rozwijania kreatywności, ćwiczenia motoryki małej oraz poznawania nowych sposobów pracy z materiałami plastycznymi.',
        'Powstałe prace wprowadziły do świetlicy prawdziwie karnawałowy klimat – pełen kolorów, energii i twórczej zabawy.',
      ],
      i: ['uploads/2026/01/IMG-20260111-WA0013-1024x768.jpg'],
    },
    {
      id: 'tworzenie-masek-karnawalowych',
      c: 'galerie',
      t: 'Tworzenie masek karnawałowych',
      d: '11 stycznia 2026',
      b: [
        'W okresie karnawału w naszej świetlicy odbyły się zajęcia tematyczne z panią Martyną, poświęcone tradycjom tego wyjątkowego czasu. Dzieci dowiedziały się, skąd wziął się karnawał, poznały związane z nim pojęcia, takie jak ostatki, oraz obejrzały krótki film przedstawiający, jak karnawał świętowany jest w różnych krajach świata.',
        'Po części edukacyjnej przyszedł czas na twórczą zabawę. Uczniowie projektowali i wykonywali własne maski karnawałowe, dekorując je według własnych pomysłów. W ruch poszły pióra, cekiny, dżety, brokat i kolorowe ozdoby, dzięki czemu każda maska była niepowtarzalna i pełna fantazji.',
        'Zajęcia połączyły naukę z kreatywnością, a świetlica wypełniła się kolorami i radosną atmosferą przygotowań do karnawałowych zabaw.',
      ],
      i: ['uploads/2026/01/IMG-20260111-WA0008-1024x768.jpg'],
    },
    {
      id: 'zimowe-ozdoby-na-zajeciach-tematycznych-w-swietlicy',
      c: 'galerie',
      t: 'Zimowe ozdoby na zajęciach tematycznych w świetlicy',
      d: '11 stycznia 2026',
      b: [
        'W okresie zimowym uczniowie naszej świetlicy wzięli udział w kreatywnych zajęciach tematycznych z panią Martyną, podczas których tworzyli własne zimowe ozdoby. Dzieci z ogromnym zaangażowaniem przygotowywały pierniczkowe dekoracje oraz świąteczne wieńce, wykazując się pomysłowością i starannością.',
        'Podczas pracy panowała radosna, twórcza atmosfera. Uczniowie nie tylko rozwijali swoje zdolności manualne, lecz także uczyli się współpracy, dzielenia materiałami i wspólnego planowania kompozycji. Powstałe ozdoby pięknie udekorowały świetlicę, wprowadzając wszystkich w zimowy, świąteczny nastrój.',
      ],
      i: ['uploads/2026/01/IMG-20260111-WA0011-768x1024.jpg'],
    },
    {
      id: 'wieczor-filmowy-w-swietlicy-szkolnej',
      c: 'galerie',
      t: 'Wieczór filmowy w świetlicy szkolnej',
      d: '11 stycznia 2026',
      b: [
        'W okresie zimowym w naszej świetlicy odbył się wyjątkowy wieczór filmowy, który przyciągnął wielu chętnych uczniów. Dzieci wspólnie obejrzały bajkę, a w świetlicy panowała prawdziwie kinowa atmosfera. Nie zabrakło popcornu, ulubionych przekąsek i radosnych rozmów o filmowych bohaterach.',
        'Spotkanie było doskonałą okazją do integracji, odpoczynku po zajęciach oraz spędzenia czasu w miłej, przyjaznej atmosferze. Uczniowie z entuzjazmem uczestniczyli w wydarzeniu, a ich uśmiechy były najlepszym dowodem na to, jak bardzo im się podobało.',
      ],
      i: ['uploads/2026/01/IMG-20260111-WA0009-768x1024.jpg'],
    },
    {
      id: 'zajecia-ze-straza-miejska-bezpieczna-jazda-na-hulajnodze-elektrycznej',
      c: 'galerie',
      t: 'Zajęcia ze Strażą Miejską – bezpieczna jazda na hulajnodze elektrycznej',
      d: '6 stycznia 2026',
      b: [
        'W grudniu w naszej szkole odbyły się zajęcia profilaktyczno-edukacyjne dla uczniów klas 4–7, prowadzone przez pana Pawła Zyska ze Straży Miejskiej w Pabianicach. Tematem spotkania było bezpieczne użytkowanie hulajnóg elektrycznych, które stają się coraz popularniejszym środkiem transportu wśród dzieci i młodzieży.',
        'Podczas zajęć uczniowie dowiedzieli się m.in.: jakie przepisy regulują poruszanie się hulajnogą elektryczną; gdzie można jeździć, a gdzie jest to zabronione; jak prawidłowo korzystać z infrastruktury drogowej; dlaczego kask i elementy odblaskowe są tak ważne; jakie zagrożenia mogą wynikać z nieostrożnej jazdy lub korzystania z telefonu w trakcie jazdy.',
        'Pan Paweł Zysk w ciekawy i przystępny sposób przedstawił zasady bezpieczeństwa, ilustrując je przykładami z codziennej pracy strażnika miejskiego. Uczniowie chętnie zadawali pytania i dzielili się własnymi doświadczeniami.',
      ],
      i: ['uploads/2026/01/IMG-20260106-WA0000-1024x757.jpg'],
    },
    {
      id: 'swiateczne-zajecia-tematyczne-na-swietlicy-szkolnej',
      c: 'galerie',
      t: 'Świąteczne zajęcia tematyczne w świetlicy szkolnej',
      d: '31 grudnia 2025',
      b: [
        'W grudniu w świetlicy szkolnej odbyły się świąteczne zajęcia tematyczne z panią Martyną, podczas których dzieci z radością i dużym zaangażowaniem tworzyły własne ozdoby oraz prace plastyczne. Uczniowie rozwijali swoją kreatywność, ćwiczyli sprawność manualną i wspólnie budowali ciepłą, przedświąteczną atmosferę. Zajęcia stały się okazją do integracji, rozmów o tradycjach oraz wspólnego przeżywania magii nadchodzących Świąt.',
      ],
      i: ['uploads/2025/12/IMG-20251223-WA0014-768x1024.jpg'],
    },

    {
      id: 'glowny-ksiegowy-2',
      c: 'oferty-pracy',
      t: 'Główny księgowy – wyniki konkursu',
      d: '21 stycznia 2020',
      b: [],
      i: [],
      l: [['Wyniki konkursu', '2020/01/wyniki-konkursu.pdf']],
    },
    {
      id: 'glowny-ksiegowy',
      c: 'oferty-pracy',
      t: 'Główny księgowy – nabór',
      d: '10 grudnia 2019',
      b: [],
      i: [],
      l: [
        ['Ogłoszenie o naborze', '2019/12/nabór-1.pdf'],
        ['Klauzula informacyjna', '2019/12/nabór-2.pdf'],
      ],
    },
  ];

  window.SP14 = { PAGES, CATS, POSTS, F, U, docs };
})();
