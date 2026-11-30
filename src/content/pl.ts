import type { SiteCopy } from "./types.ts";

export const pl: SiteCopy = {
  meta: {
    title: "Plith: wyspa na górze Windows 11",
    description:
      "Dynamiczna wyspa dla Windows 11, która zastępuje okienka głośności i jasności. Zna Voicemeeter, twoje prawdziwe wyjście i to, co aktualnie gra, a w grach pełnoekranowych zostaje na wierzchu. Darmowa i otwartoźródłowa.",
  },
  nav: {
    label: "Sekcje",
    island: "Wyspa",
    worlds: "Światy",
    games: "Gry",
    faq: "FAQ",
    download: "Pobierz",
    language: "Język",
  },
  suggest: {
    text: "Ta strona jest też po polsku.",
    go: "Czytaj po polsku",
    dismiss: "Nie, dziękuję",
  },
  hero: {
    title: "Dźwięk schodzi z góry ekranu.",
    lead:
      "Wyspa przy górnej krawędzi Windows 11, która zastępuje okienka głośności i jasności. Zna Voicemeeter, twoje prawdziwe wyjście i to, co aktualnie gra, a w grach pełnoekranowych zostaje na wierzchu.",
    download: "Pobierz dla Windows",
    source: "Kod na GitHub",
    picker: "Wybierz świat",
  },
  island: {
    title: "Kliknij wyspę. Cztery strony, każda do jednego zadania.",
    lead: "W spoczynku to mała czarna pigułka przy górnej krawędzi. Klik ją otwiera; po najechaniu nic się nie pojawia.",
    tablist: "Strony wyspy",
    swipe: "Przesuń obraz, by zobaczyć całą stronę.",
    shelfHint: "Przeciągnij plik z komputera na półkę. Zostaje na tej stronie, nic nie jest wysyłane.",
    pages: [
      { id: "audio", tab: "Audio",
        alt: "Strona audio w Plith: cztery kanały Voicemeeter skierowane na szyny słuchawek, głośników i Discorda",
        text: "Każdy kanał i każda szyna Voicemeeter Standard, Banana lub Potato, z miernikami i wyciszeniem. Kliknij źródło, potem wyjście, by wyznaczyć trasę. Limonkowa linia pokazuje, którędy płynie dźwięk w tej chwili." },
      { id: "media", tab: "Media",
        alt: "Strona media w Plith: gra Midnight City zespołu M83 wraz z wyjściem, na które trafia dźwięk",
        text: "Co gra w Spotify, w przeglądarce lub w dowolnej aplikacji znanej Windows, i na które wyjście trafia dźwięk." },
      { id: "shelf", tab: "Półka",
        alt: "Strona półki w Plith: puste pole na upuszczanie plików",
        text: "Przeciągnij plik nad wyspę, a półka się otworzy. Plik czeka tam, aż przeciągniesz go z powrotem." },
      { id: "system", tab: "System",
        alt: "Strona system w Plith: jasność monitora 70 procent i mikrofon skierowany na szynę B1",
        text: "Jasność monitora, także zewnętrznego, oraz mikrofon. Skróty klawiszowe zmieniają jasność o wybrany przez ciebie krok." },
      { id: "plain", tab: "Bez Voicemeeter",
        alt: "Strona audio w Plith bez Voicemeeter: domyślne słuchawki na 62 procentach i inne wyjścia Windows",
        text: "Nie masz Voicemeeter? Strona audio pokaże wyjścia Windows. Kliknij jedno, by uczynić je domyślnym, albo przypnij wyspę do jednego wyjścia." },
    ],
    rest: {
      tab: "W spoczynku",
      alt: "Plith w spoczynku: godzina, pogoda odczytana o 14:00 i dzisiejsze utwory w jednym wierszu",
      text: "Otwarta bez zadania pokazuje dzień: godzinę, pogodę z godziną odczytu i odtwarzane dziś utwory w jednym wierszu.",
    },
  },
  worlds: {
    title: "Pięć światów. Każdy zostawia własny ślad.",
    lead:
      "Świat to materiał, nie zmiana koloru: własna powierzchnia, krawędź i ruch otwierania, z tuszem dobranym tak, by każde słowo pozostało czytelne.",
    note: "Wypróbuj każdy w wyborze u góry tej strony.",
    wear: "Użyj",
    worn: "Aktywny",
  },
  games: {
    title: "Wciąż na miejscu, gdy gra zajmie cały ekran.",
    lead:
      "W trybie wyłącznego pełnego ekranu mały podpisany program pomocniczy, plith-osd.exe, rysuje wskaźnik głośności i jasności nad grą. Sam Plith działa bez podniesionych uprawnień.",
    points: [
      "Klawisze głośności i jasności pokazują poziom nad grą, krojem pisma Plith.",
      "Okienko Windows może pozostać ukryte, gdy działa wskaźnik Plith.",
      "Rysuje we własnym oknie nad grą i nigdy nie dotyka samej gry.",
    ],
    figure: "Wskaźnik głośności Plith narysowany nad grą pełnoekranową",
    caption: "Wyłączny pełny ekran · rysuje plith-osd.exe",
    hint: "Naciśnij strzałki, przewiń nad grą albo użyj przycisków.",
    up: "Głośniej",
    down: "Ciszej",
    flyout: "Ukryj wskaźnik Windows",
  },
  measured: {
    title: "Za każdym twierdzeniem stoi odczyt.",
    lead:
      "Plith 0.4.0 napisano od zera w Rust, na nowym silniku: Win32, Direct3D 11, Direct2D i DirectComposition, z jednym wątkiem renderującym, który jest właścicielem wszystkich obiektów graficznych.",
    readings: [
      { value: "240", unit: "fps", what: "otwieranie i zamykanie", where: "Zmierzone na monitorze 240 Hz" },
      { value: "0–1", unit: "", what: "zacięć na otwarcie", where: "Ten sam pomiar" },
      { value: "8", unit: "", what: "języków", where: "Każdy napis sprawdzony pod kątem mieszczenia się w swoim miejscu" },
      { value: "1", unit: "", what: "monit UAC w instalatorze", where: "Zapowiedziany na ekranie, zanim się pojawi" },
    ],
    meter: {
      axis: "Czas klatki, ms · ostatnie 4 s",
      chart: "Czasy klatek tej strony w porównaniu z klatką Plith 4,2 ms przy 240 Hz",
      button: "Otwórz i zamknij",
      browser: "Ta strona, w twojej przeglądarce",
      display: "Klatka twojego ekranu",
      displayLive: "Twój ekran: około {hz} Hz, jedna klatka co {ms} ms",
      plith: "Plith przy 240 Hz: jedna klatka co 4,2 ms",
      note: "Szara linia to ta strona, mierzona na żywo, gdy mała wyspa się otwiera i zamyka. Przeglądarka rysuje najwyżej tak często, jak odświeża się ekran, więc podąża za linią przerywaną. Limonkowa linia to klatka, którą Plith utrzymuje na ekranie 240 Hz, z zapisu wydania 0.4.0. Strona internetowa nie zmierzy samej aplikacji.",
    },
  },
  setup: {
    title: "Własny instalator, rysowany tym samym silnikiem.",
    points: [
      { title: "Jeden monit, zapowiedziany", text: "Instalator informuje o jedynym monicie UAC, zanim pokaże go Windows." },
      { title: "Aktualizacja na miejscu", text: "Instaluje, aktualizuje i odinstalowuje, także nad aplikacją WPF 0.3.x. Twój motyw, przełącznik pogody i miasto zostają." },
      { title: "Aktualizacje z GitHub", text: "Plith sprawdza na GitHub, czy jest nowe wydanie, i proponuje je tam, gdzie jesteś." },
      { title: "Uczciwy certyfikat", text: "Instalator i program OSD są podpisane certyfikatem z własnym podpisem, ograniczonym do podpisywania kodu. Instalator ufa mu na tym komputerze, by Windows pozwolił programowi rysować nad grami pełnoekranowymi. W jednym z kolejnych wydań zastąpi go prawdziwy certyfikat do podpisywania kodu." },
    ],
    languagesTitle: "Osiem języków",
    sample: "Instalator Plith jako przykład na żywo",
    again: "Jeszcze raz",
    langHint: "Wybierz język, a wyspa odpowie w nim.",
  },
  download: {
    title: "Plith dla Windows 11.",
    lead: "Darmowy i otwartoźródłowy, na licencji MIT. Tylko Windows 11.",
    button: "Pobierz instalator",
    notes: "Informacje o wydaniu",
    smartscreen:
      "Windows SmartScreen może napisać, że ochronił twój komputer, bo certyfikat ma własny podpis. Wybierz Więcej informacji, potem Uruchom mimo to.",
  },
  faq: {
    title: "Pytania, które padają najpierw.",
    items: [
      { q: "Czy Plith jest darmowy?", a: "Tak. Jest otwartoźródłowy na licencji MIT, a kod leży na GitHub." },
      { q: "Czy potrzebuję Voicemeeter?", a: "Nie. Bez niego strona audio pokazuje wyjścia Windows, a kliknięcie jednego czyni je domyślnym. Gdy Voicemeeter działa, dostajesz każdy kanał i każdą szynę, z miernikami i wyciszeniem." },
      { q: "Po co instalator dodaje certyfikat?", a: "Windows pozwala programowi OSD rysować nad grami w wyłącznym pełnym ekranie tylko wtedy, gdy jego podpis prowadzi do zaufanego głównego urzędu. Plith jest na razie podpisany certyfikatem z własnym podpisem, więc instalator dodaje go do zaufanych głównych urzędów i wydawców tego komputera. Jest ograniczony do podpisywania kodu, a w jednym z kolejnych wydań zastąpi go prawdziwy certyfikat." },
      { q: "Czy mogę zostawić wyspę przy jednym wyjściu?", a: "Tak. Przypnij ją do jednego wyjścia Windows, a zostanie przy nim zamiast podążać za urządzeniem domyślnym." },
      { q: "Używam 0.3.x. Co się zmienia?", a: "Instalator aktualizuje starą aplikację i zachowuje motyw, przełącznik pogody i miasto. Wyspa otwiera się teraz kliknięciem i ma jedno stałe miejsce u góry. Tryby Jasny i Auto zniknęły: zastępują je światy motywów." },
      { q: "Czy działa na Windows 10?", a: "Nie. Plith powstał tylko dla Windows 11." },
      { q: "Gdzie jest log?", a: "W %LOCALAPPDATA%\\Plith\\plith.log. Program OSD zapisuje obok własny plik plith-osd.log." },
    ],
  },
  footer: {
    free: "Za darmo",
    made: "Autor: Berke Erdoğan, Praxvon.",
    linksLabel: "Linki projektu",
    languages: "Języki",
    releases: "Wydania",
    issues: "Zgłoś problem",
  },
};
