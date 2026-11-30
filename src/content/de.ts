import type { SiteCopy } from "./types.ts";

export const de: SiteCopy = {
  meta: {
    title: "Plith: die Insel am oberen Rand von Windows 11",
    description:
      "Eine Dynamic Island für Windows 11, die die Lautstärke- und Helligkeitsanzeigen ersetzt. Sie kennt Voicemeeter, deinen echten Ausgang und was gerade läuft, und bleibt auch über Vollbildspielen sichtbar. Kostenlos und Open Source.",
  },
  nav: {
    label: "Bereiche",
    island: "Insel",
    worlds: "Welten",
    games: "Spiele",
    faq: "FAQ",
    download: "Download",
    language: "Sprache",
  },
  suggest: {
    text: "Diese Seite gibt es auch auf Deutsch.",
    go: "Auf Deutsch lesen",
    dismiss: "Nein, danke",
  },
  hero: {
    title: "Der Ton kommt von oben auf deinen Bildschirm.",
    lead:
      "Eine Insel am oberen Rand von Windows 11, die die Lautstärke- und Helligkeitsanzeigen ersetzt. Sie kennt Voicemeeter, deinen echten Ausgang und was gerade läuft, und bleibt über Vollbildspielen sichtbar.",
    download: "Für Windows laden",
    source: "Quellcode auf GitHub",
    picker: "Welt wählen",
  },
  island: {
    title: "Klick auf die Insel. Vier Seiten, jede mit einer Aufgabe.",
    lead: "In Ruhe ist sie eine kleine schwarze Pille am oberen Rand. Ein Klick öffnet sie; beim Darüberfahren passiert nichts.",
    tablist: "Seiten der Insel",
    swipe: "Wische über das Bild, um die ganze Seite zu sehen.",
    shelfHint: "Zieh eine Datei von deinem Computer in die Ablage. Sie bleibt auf dieser Seite, nichts wird hochgeladen.",
    pages: [
      { id: "audio", tab: "Audio",
        alt: "Plith-Audioseite: vier Voicemeeter-Strips, geroutet auf die Busse Headset, Lautsprecher und Discord",
        text: "Jeder Strip und jeder Bus von Voicemeeter Standard, Banana oder Potato, mit Pegelanzeige und Stummschaltung. Quelle, dann Ausgang klicken, um zu routen. Die Linie in Limette zeigt, wohin der Ton gerade fließt." },
      { id: "media", tab: "Medien",
        alt: "Plith-Medienseite: Midnight City von M83 läuft, mit dem Ausgang, auf dem es spielt",
        text: "Was in Spotify, im Browser oder in jeder App läuft, die Windows kennt, und auf welchem Ausgang es ankommt." },
      { id: "shelf", tab: "Ablage",
        alt: "Plith-Ablageseite: eine leere Ablagefläche für Dateien",
        text: "Zieh eine Datei über die Insel, und die Ablage öffnet sich. Dort wartet sie, bis du sie wieder herausziehst." },
      { id: "system", tab: "System",
        alt: "Plith-Systemseite: Monitorhelligkeit bei 70 Prozent und das Mikrofon, geroutet auf Bus B1",
        text: "Helligkeit für deinen Monitor, auch einen externen, und dein Mikrofon. Mit Hotkeys änderst du die Helligkeit in Schritten, die du selbst festlegst." },
      { id: "plain", tab: "Ohne Voicemeeter",
        alt: "Plith-Audioseite ohne Voicemeeter: das Standard-Headset bei 62 Prozent und weitere Windows-Ausgänge",
        text: "Kein Voicemeeter? Dann zeigt die Audioseite deine Windows-Ausgänge. Klick auf einen, um ihn zum Standard zu machen, oder hefte die Insel an einen Ausgang." },
    ],
    rest: {
      tab: "In Ruhe",
      alt: "Plith in Ruhe: die Uhrzeit, das Wetter von 14:00 Uhr und die heutigen Songs in einer Zeile",
      text: "Öffnest du sie ohne Aufgabe, zeigt sie den Tag: die Uhrzeit, das Wetter mit der Stunde der Messung und die Songs, die du gehört hast, in einer Zeile.",
    },
  },
  worlds: {
    title: "Fünf Welten. Jede mit eigener Handschrift.",
    lead:
      "Eine Welt ist ein Material, kein Farbtausch: eigene Oberfläche, eigener Rand, eigene Öffnungsbewegung, mit Schrift, die darauf immer gut lesbar bleibt.",
    note: "Probier jede im Auswahlfeld oben auf dieser Seite aus.",
    wear: "Verwenden",
    worn: "Aktiv",
  },
  games: {
    title: "Auch da, wenn das Spiel den ganzen Bildschirm einnimmt.",
    lead:
      "Über exklusivem Vollbild zeichnet ein kleiner signierter Helfer, plith-osd.exe, die Anzeige für Lautstärke und Helligkeit über das Spiel. Plith selbst läuft ohne Administratorrechte.",
    points: [
      "Lautstärke- und Helligkeitstasten zeigen ihren Pegel über dem Spiel, in Pliths Schrift.",
      "Die eigene Anzeige von Windows kann verborgen bleiben, solange Plith zeichnet.",
      "Gezeichnet wird in einem eigenen Fenster über dem Spiel; das Spiel selbst bleibt unberührt.",
    ],
    figure: "Pliths Lautstärkeanzeige über einem Vollbildspiel",
    caption: "Exklusives Vollbild · gezeichnet von plith-osd.exe",
    hint: "Drück die Pfeiltasten, scroll über dem Spiel oder nutz die Tasten.",
    up: "Lauter",
    down: "Leiser",
    flyout: "Windows-eigene Anzeige ausblenden",
  },
  measured: {
    title: "Hinter jeder Aussage steht ein Messwert.",
    lead:
      "Plith 0.4.0 ist von Grund auf in Rust neu geschrieben, auf einer neuen Engine: Win32, Direct3D 11, Direct2D und DirectComposition, mit einem Render-Thread, dem alle Grafikobjekte gehören.",
    readings: [
      { value: "240", unit: "fps", what: "beim Öffnen und Schließen", where: "Gemessen an einem 240-Hz-Monitor" },
      { value: "0–1", unit: "", what: "Ruckler pro Öffnen", where: "Gleiche Messung" },
      { value: "8", unit: "", what: "Sprachen", where: "Jeder Text passt in jeder Sprache an seinen Platz" },
      { value: "1", unit: "", what: "UAC-Abfrage im Setup", where: "Vorher auf dem Bildschirm angekündigt" },
    ],
    meter: {
      axis: "Frame-Zeit, ms · letzte 4 s",
      chart: "Frame-Zeiten dieser Seite im Vergleich zu Pliths 4,2-ms-Frame bei 240 Hz",
      button: "Öffnen und schließen",
      browser: "Diese Seite, in deinem Browser",
      display: "Der Frame deines Displays",
      displayLive: "Dein Display: etwa {hz} Hz, ein Frame alle {ms} ms",
      plith: "Plith bei 240 Hz: ein Frame alle 4,2 ms",
      note: "Die graue Linie ist diese Seite, live gemessen, während sich die kleine Insel öffnet und schließt. Ein Browser kann nur so oft zeichnen, wie dein Display aktualisiert, also folgt er der gestrichelten Linie. Die Linie in Limette ist der Frame, den Plith auf einem 240-Hz-Bildschirm hält, laut Messprotokoll der Version 0.4.0. Eine Webseite kann die App selbst nicht messen.",
    },
  },
  setup: {
    title: "Ein eigenes Setup, mit derselben Engine gezeichnet.",
    points: [
      { title: "Eine Abfrage, vorher genannt", text: "Das Setup weist dich auf die einzige UAC-Abfrage hin, bevor Windows sie zeigt." },
      { title: "Update an Ort und Stelle", text: "Es installiert, aktualisiert und deinstalliert, auch über die WPF-App 0.3.x. Dein Design, der Wetterschalter und deine Stadt bleiben erhalten." },
      { title: "Updates über GitHub", text: "Plith sucht auf GitHub nach einer neuen Version und bietet sie dir dort an, wo du gerade bist." },
      { title: "Ein ehrliches Zertifikat", text: "Setup und OSD-Helfer sind mit einem selbstsignierten Zertifikat signiert, das nur für Codesignierung gilt. Das Setup vertraut ihm auf diesem Rechner, damit Windows dem Helfer erlaubt, über Vollbildspiele zu zeichnen. In einer späteren Version ersetzt es ein echtes Codesignatur-Zertifikat." },
    ],
    languagesTitle: "Acht Sprachen",
    sample: "Plith-Setup als Live-Beispiel",
    again: "Noch einmal",
    langHint: "Wähl eine Sprache, die Insel antwortet darin.",
  },
  download: {
    title: "Plith für Windows 11.",
    lead: "Kostenlos und Open Source unter der MIT-Lizenz. Nur für Windows 11.",
    button: "Setup laden",
    notes: "Versionshinweise",
    smartscreen:
      "Windows SmartScreen meldet eventuell, es habe deinen PC geschützt, weil das Zertifikat selbstsigniert ist. Wähle Weitere Informationen, dann Trotzdem ausführen.",
  },
  faq: {
    title: "Fragen, die zuerst kommen.",
    items: [
      { q: "Ist Plith kostenlos?", a: "Ja. Es ist Open Source unter der MIT-Lizenz, der Code liegt auf GitHub." },
      { q: "Brauche ich Voicemeeter?", a: "Nein. Ohne zeigt die Audioseite deine Windows-Ausgänge, und mit einem Klick machst du einen zum Standard. Läuft Voicemeeter, bekommst du jeden Strip und jeden Bus, mit Pegelanzeige und Stummschaltung." },
      { q: "Warum fügt das Setup ein Zertifikat hinzu?", a: "Windows erlaubt dem OSD-Helfer nur dann, über exklusive Vollbildspiele zu zeichnen, wenn seine Signatur zu einem vertrauenswürdigen Stammzertifikat führt. Plith ist vorerst selbstsigniert, deshalb trägt das Setup das Zertifikat in die vertrauenswürdigen Stammzertifizierungsstellen und Herausgeber dieses Rechners ein. Es gilt nur für Codesignierung, und in einer späteren Version ersetzt es ein echtes Zertifikat." },
      { q: "Kann ich die Insel an einem Ausgang halten?", a: "Ja. Hefte sie an einen Windows-Ausgang, dann bleibt sie dort, statt dem Standardgerät zu folgen." },
      { q: "Ich nutze 0.3.x. Was ändert sich?", a: "Das Setup aktualisiert die alte App und behält dein Design, den Wetterschalter und deine Stadt. Die Insel öffnet sich jetzt per Klick und hat einen festen Platz am oberen Rand. Hell und Auto gibt es nicht mehr: Designwelten ersetzen sie." },
      { q: "Läuft es unter Windows 10?", a: "Nein. Plith ist nur für Windows 11 gemacht." },
      { q: "Wo liegt das Protokoll?", a: "In %LOCALAPPDATA%\\Plith\\plith.log. Der OSD-Helfer schreibt daneben sein eigenes plith-osd.log." },
    ],
  },
  footer: {
    free: "Kostenlos",
    made: "Gemacht von Berke Erdoğan bei Praxvon.",
    linksLabel: "Projektlinks",
    languages: "Sprachen",
    releases: "Versionen",
    issues: "Problem melden",
  },
};
