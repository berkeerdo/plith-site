import type { SiteCopy } from "./types.ts";

export const it: SiteCopy = {
  meta: {
    title: "Plith: l'isola in cima a Windows 11",
    description:
      "Una dynamic island per Windows 11 che sostituisce i riquadri di volume e luminosità. Conosce Voicemeeter, la tua vera uscita e ciò che sta suonando, e resta sopra i giochi a schermo intero. Gratuita e open source.",
  },
  nav: {
    label: "Sezioni",
    island: "Isola",
    worlds: "Mondi",
    games: "Giochi",
    faq: "FAQ",
    download: "Scarica",
    language: "Lingua",
  },
  suggest: {
    text: "Questa pagina è anche in italiano.",
    go: "Leggi in italiano",
    dismiss: "No, grazie",
  },
  hero: {
    title: "Il suono scende dall'alto del tuo schermo.",
    lead:
      "Un'isola sul bordo superiore di Windows 11 che sostituisce i riquadri di volume e luminosità. Conosce Voicemeeter, la tua vera uscita e ciò che sta suonando, e resta sopra i giochi a schermo intero.",
    download: "Scarica per Windows",
    source: "Codice su GitHub",
    picker: "Scegli un mondo",
  },
  island: {
    title: "Clicca l'isola. Quattro pagine, ognuna con un solo compito.",
    lead: "A riposo è una piccola pillola nera sul bordo superiore. Un clic la apre; al passaggio del mouse non succede nulla.",
    tablist: "Pagine dell'isola",
    swipe: "Scorri l'immagine per vedere la pagina intera.",
    shelfHint: "Trascina un file dal tuo computer sulla mensola. Resta in questa pagina, non viene caricato nulla.",
    pages: [
      { id: "audio", tab: "Audio",
        alt: "Pagina audio di Plith: quattro strip di Voicemeeter instradate verso i bus di cuffie, altoparlanti e Discord",
        text: "Ogni strip e ogni bus di Voicemeeter Standard, Banana o Potato, con indicatori di livello e muto. Clicca una sorgente, poi un'uscita, per instradarla. La linea lime mostra dove scorre il suono in questo momento." },
      { id: "media", tab: "Media",
        alt: "Pagina media di Plith: Midnight City di M83 in riproduzione, con l'uscita a cui arriva",
        text: "Cosa sta suonando in Spotify, in un browser o in qualsiasi app che Windows riconosce, e a quale uscita arriva." },
      { id: "shelf", tab: "Mensola",
        alt: "Pagina mensola di Plith: un'area di rilascio vuota per i file",
        text: "Trascina un file sull'isola e la mensola si apre. Lo tiene lì finché non lo trascini fuori di nuovo." },
      { id: "system", tab: "Sistema",
        alt: "Pagina sistema di Plith: luminosità del monitor al 70 percento e microfono instradato al bus B1",
        text: "La luminosità del monitor, anche esterno, e il microfono. Le scorciatoie da tastiera cambiano la luminosità del passo che scegli tu." },
      { id: "plain", tab: "Senza Voicemeeter",
        alt: "Pagina audio di Plith senza Voicemeeter: le cuffie predefinite al 62 percento e le altre uscite di Windows",
        text: "Niente Voicemeeter? La pagina audio mostra le uscite di Windows. Clicca un'uscita per renderla predefinita, oppure fissa l'isola a una sola uscita." },
    ],
    rest: {
      tab: "A riposo",
      alt: "Plith a riposo: l'ora, il meteo letto alle 14:00 e i brani di oggi su una riga",
      text: "Aperta senza nulla da fare, mostra la giornata: l'ora, il meteo con l'ora della lettura e i brani che hai ascoltato su una riga.",
    },
  },
  worlds: {
    title: "Cinque mondi. Ognuno lascia la sua impronta.",
    lead:
      "Un mondo è un materiale, non un cambio di colore: ha la sua superficie, il suo bordo e il suo movimento di apertura, con un inchiostro calibrato perché ogni parola resti leggibile.",
    note: "Provali uno per uno con il selettore in cima a questa pagina.",
    wear: "Usa",
    worn: "In uso",
  },
  games: {
    title: "Ancora lì quando il gioco prende tutto lo schermo.",
    lead:
      "Sopra lo schermo intero esclusivo, un piccolo helper firmato, plith-osd.exe, disegna l'indicatore di volume e luminosità sopra il gioco. Plith in sé funziona senza privilegi elevati.",
    points: [
      "I tasti di volume e luminosità mostrano il livello sopra il gioco, con il carattere di Plith.",
      "Il riquadro di Windows può restare nascosto mentre l'indicatore di Plith è attivo.",
      "Disegna in una finestra tutta sua sopra il gioco e non tocca mai il gioco stesso.",
    ],
    figure: "L'indicatore di volume di Plith disegnato sopra un gioco a schermo intero",
    caption: "Schermo intero esclusivo · disegnato da plith-osd.exe",
    hint: "Premi le frecce, scorri sopra il gioco o usa i pulsanti.",
    up: "Alza il volume",
    down: "Abbassa il volume",
    flyout: "Nascondi l'indicatore di Windows",
  },
  measured: {
    title: "Ogni affermazione qui ha la misura che la sostiene.",
    lead:
      "Plith 0.4.0 è riscritto da zero in Rust, su un nuovo motore: Win32, Direct3D 11, Direct2D e DirectComposition, con un solo thread di rendering che possiede ogni oggetto grafico.",
    readings: [
      { value: "240", unit: "fps", what: "apertura e chiusura", where: "Misurato su un monitor a 240 Hz" },
      { value: "0–1", unit: "", what: "scatti per apertura", where: "Stessa misura" },
      { value: "8", unit: "", what: "lingue", where: "Ogni testo verificato perché stia nel suo spazio in ciascuna" },
      { value: "1", unit: "", what: "richiesta UAC nell'installazione", where: "Annunciata a schermo prima che arrivi" },
    ],
    meter: {
      axis: "Tempo di frame, ms · ultimi 4 s",
      chart: "Tempi di frame di questa pagina a confronto con il frame di 4,2 ms di Plith a 240 Hz",
      button: "Apri e chiudi",
      browser: "Questa pagina, nel tuo browser",
      display: "Il frame del tuo schermo",
      displayLive: "Il tuo schermo: circa {hz} Hz, un frame ogni {ms} ms",
      plith: "Plith a 240 Hz: un frame ogni 4,2 ms",
      note: "La linea grigia è questa pagina, misurata dal vivo mentre la piccola isola si apre e si chiude. Un browser può disegnare solo quanto è veloce l'aggiornamento del tuo schermo, quindi segue la linea tratteggiata. La linea lime è il frame che Plith mantiene su uno schermo a 240 Hz, dal registro di rilascio della 0.4.0. Una pagina web non può misurare l'app stessa.",
    },
  },
  setup: {
    title: "Un'installazione tutta sua, disegnata con lo stesso motore.",
    points: [
      { title: "Una sola richiesta, annunciata prima", text: "L'installazione ti parla dell'unica richiesta UAC prima che Windows la mostri." },
      { title: "Aggiornamenti sul posto", text: "Installa, aggiorna e disinstalla, anche sopra l'app WPF 0.3.x. Il tuo tema, l'interruttore del meteo e la tua città restano." },
      { title: "Aggiornamenti da GitHub", text: "Plith controlla su GitHub se c'è una nuova versione e te la propone dove sei." },
      { title: "Un certificato onesto", text: "L'installazione e l'helper OSD sono firmati con un certificato autofirmato, limitato alla firma del codice. L'installazione lo considera attendibile su questo computer, così Windows lascia che l'helper disegni sopra i giochi a schermo intero. Un vero certificato di firma del codice lo sostituirà in una versione futura." },
    ],
    languagesTitle: "Otto lingue",
    sample: "L'installazione di Plith, come esempio dal vivo",
    again: "Ripeti",
    langHint: "Scegli una lingua e l'isola risponde in quella.",
  },
  download: {
    title: "Plith per Windows 11.",
    lead: "Gratuito e open source con licenza MIT. Solo Windows 11.",
    button: "Scarica l'installer",
    notes: "Note di rilascio",
    smartscreen:
      "Windows SmartScreen potrebbe dire di aver protetto il PC, perché il certificato è autofirmato. Scegli Ulteriori informazioni, poi Esegui comunque.",
  },
  faq: {
    title: "Le domande che arrivano per prime.",
    items: [
      { q: "Plith è gratuito?", a: "Sì. È open source con licenza MIT e il codice è su GitHub." },
      { q: "Mi serve Voicemeeter?", a: "No. Senza, la pagina audio mostra le uscite di Windows e ne clicchi una per renderla predefinita. Con Voicemeeter attivo ottieni ogni strip e ogni bus, con indicatori di livello e muto." },
      { q: "Perché l'installazione aggiunge un certificato?", a: "Windows lascia disegnare l'helper OSD sopra i giochi a schermo intero esclusivo solo se la sua firma risale a una radice attendibile. Per ora Plith è firmato con un certificato autofirmato, quindi l'installazione lo aggiunge alle radici attendibili e agli autori attendibili di questo computer. È limitato alla firma del codice e un vero certificato lo sostituirà in una versione futura." },
      { q: "Posso tenere l'isola su una sola uscita?", a: "Sì. Fissala a un'uscita di Windows e resta lì, invece di seguire il dispositivo predefinito." },
      { q: "Uso la 0.3.x. Cosa cambia?", a: "L'installazione aggiorna sopra la vecchia app e mantiene il tuo tema, l'interruttore del meteo e la tua città. Ora l'isola si apre con un clic e ha un solo posto fisso in alto. Le modalità Chiaro e Auto non ci sono più: i mondi del tema le sostituiscono." },
      { q: "Funziona su Windows 10?", a: "No. Plith è fatto solo per Windows 11." },
      { q: "Dov'è il log?", a: "In %LOCALAPPDATA%\\Plith\\plith.log. L'helper OSD scrive il suo plith-osd.log accanto." },
    ],
  },
  footer: {
    free: "Gratis",
    made: "Creato da Berke Erdoğan presso Praxvon.",
    linksLabel: "Link del progetto",
    languages: "Lingue",
    releases: "Rilasci",
    issues: "Segnala un problema",
  },
};
