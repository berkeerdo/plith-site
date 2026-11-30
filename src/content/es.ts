import type { SiteCopy } from "./types.ts";

export const es: SiteCopy = {
  meta: {
    title: "Plith: la isla en la parte superior de Windows 11",
    description:
      "Una isla dinámica para Windows 11 que reemplaza los paneles de volumen y brillo. Conoce Voicemeeter, tu salida real y lo que está sonando, y se queda por encima de los juegos a pantalla completa. Gratis y de código abierto.",
  },
  nav: {
    label: "Secciones",
    island: "Isla",
    worlds: "Mundos",
    games: "Juegos",
    faq: "Preguntas",
    download: "Descargar",
    language: "Idioma",
  },
  suggest: {
    text: "Esta página también está en español.",
    go: "Leer en español",
    dismiss: "No, gracias",
  },
  hero: {
    title: "El sonido baja desde la parte superior de tu pantalla.",
    lead:
      "Una isla en el borde superior de Windows 11 que reemplaza los paneles de volumen y brillo. Conoce Voicemeeter, tu salida real y lo que está sonando, y se queda por encima de los juegos a pantalla completa.",
    download: "Descargar para Windows",
    source: "Código en GitHub",
    picker: "Elige un mundo",
  },
  island: {
    title: "Haz clic en la isla. Cuatro páginas, cada una con una tarea.",
    lead: "En reposo es una pequeña píldora negra en el borde superior. Un clic la abre; al pasar el cursor no aparece nada.",
    tablist: "Páginas de la isla",
    swipe: "Desliza la imagen para ver la página completa.",
    shelfHint: "Arrastra un archivo de tu ordenador al estante. Se queda en esta página, no se sube nada.",
    pages: [
      { id: "audio", tab: "Audio",
        alt: "Página de audio de Plith: cuatro canales de Voicemeeter enrutados a los buses de auriculares, altavoces y Discord",
        text: "Todos los canales y buses de Voicemeeter Standard, Banana o Potato, con medidores y mudo. Haz clic en una fuente y luego en una salida para enrutarla. La línea lima muestra por dónde fluye el sonido ahora mismo." },
      { id: "media", tab: "Medios",
        alt: "Página de medios de Plith: suena Midnight City de M83, con la salida a la que llega",
        text: "Lo que suena en Spotify, en un navegador o en cualquier app que Windows reconozca, y a qué salida llega." },
      { id: "shelf", tab: "Estante",
        alt: "Página del estante de Plith: una zona vacía para soltar archivos",
        text: "Arrastra un archivo sobre la isla y se abre el estante. Allí espera hasta que vuelvas a arrastrarlo fuera." },
      { id: "system", tab: "Sistema",
        alt: "Página de sistema de Plith: brillo del monitor al 70 por ciento y el micrófono enrutado al bus B1",
        text: "El brillo de tu monitor, incluso de uno externo, y tu micrófono. Los atajos de teclado cambian el brillo en el paso que elijas." },
      { id: "plain", tab: "Sin Voicemeeter",
        alt: "Página de audio de Plith sin Voicemeeter: los auriculares predeterminados al 62 por ciento y otras salidas de Windows",
        text: "¿Sin Voicemeeter? La página de audio muestra tus salidas de Windows. Haz clic en una para hacerla la salida principal, o fija la isla a una salida." },
    ],
    rest: {
      tab: "En reposo",
      alt: "Plith en reposo: la hora, el clima leído a las 14:00 y las canciones de hoy en una línea",
      text: "Ábrela sin nada que hacer y te muestra el día: la hora, el clima con la hora en que se leyó y las canciones que escuchaste, en una línea.",
    },
  },
  worlds: {
    title: "Cinco mundos. Cada uno deja su propia huella.",
    lead:
      "Un mundo es un material, no un cambio de color: tiene su propia superficie, su borde y su movimiento de apertura, con una tinta ajustada para que cada palabra se lea bien sobre él.",
    note: "Prueba cada uno con el selector en la parte superior de esta página.",
    wear: "Usar",
    worn: "En uso",
  },
  games: {
    title: "Sigue ahí cuando el juego ocupa toda la pantalla.",
    lead:
      "Sobre el modo exclusivo de pantalla completa, un pequeño ayudante firmado, plith-osd.exe, dibuja el indicador de volumen y brillo encima del juego. Plith en sí se ejecuta sin elevación.",
    points: [
      "Las teclas de volumen y brillo muestran su nivel sobre el juego, con la tipografía de Plith.",
      "El panel propio de Windows puede quedar oculto mientras funciona el indicador de Plith.",
      "Se dibuja en su propia ventana sobre el juego y nunca toca el juego en sí.",
    ],
    figure: "El indicador de volumen de Plith dibujado sobre un juego a pantalla completa",
    caption: "Pantalla completa exclusiva · dibujado por plith-osd.exe",
    hint: "Pulsa las flechas, gira la rueda sobre el juego o usa los botones.",
    up: "Subir volumen",
    down: "Bajar volumen",
    flyout: "Ocultar el indicador de Windows",
  },
  measured: {
    title: "Cada afirmación aquí lleva la medición que la respalda.",
    lead:
      "Plith 0.4.0 está reescrito desde cero en Rust, sobre un motor nuevo: Win32, Direct3D 11, Direct2D y DirectComposition, con un único hilo de render que posee todos los objetos gráficos.",
    readings: [
      { value: "240", unit: "fps", what: "al abrir y cerrar", where: "Medido en un monitor de 240 Hz" },
      { value: "0–1", unit: "", what: "tirones por apertura", where: "La misma medición" },
      { value: "8", unit: "", what: "idiomas", where: "Cada texto se comprobó para que quepa en su lugar en todos" },
      { value: "1", unit: "", what: "aviso de UAC en la instalación", where: "Se nombra en pantalla antes de aparecer" },
    ],
    meter: {
      axis: "Tiempo de fotograma, ms · últimos 4 s",
      chart: "Tiempos de fotograma de esta página comparados con el fotograma de 4,2 ms de Plith a 240 Hz",
      button: "Abrir y cerrar",
      browser: "Esta página, en tu navegador",
      display: "El fotograma de tu pantalla",
      displayLive: "Tu pantalla: unos {hz} Hz, un fotograma cada {ms} ms",
      plith: "Plith a 240 Hz: un fotograma cada 4,2 ms",
      note: "La línea gris es esta página, medida en vivo mientras la isla pequeña se abre y se cierra. Un navegador solo puede dibujar tan a menudo como se actualiza tu pantalla, así que sigue la línea discontinua. La línea lima es el fotograma que Plith mantiene en una pantalla de 240 Hz, según el registro de la versión 0.4.0. Una página web no puede medir la app en sí.",
    },
  },
  setup: {
    title: "Su propio instalador, dibujado con el mismo motor.",
    points: [
      { title: "Un aviso, anunciado antes", text: "El instalador te avisa del único aviso de UAC antes de que Windows lo muestre." },
      { title: "Se actualiza sobre la marcha", text: "Instala, actualiza y desinstala, también sobre la app WPF 0.3.x. Se conservan tu tema, el interruptor del clima y tu ciudad." },
      { title: "Actualizaciones desde GitHub", text: "Plith consulta GitHub por una versión nueva y te la ofrece donde estés." },
      { title: "Un certificado honesto", text: "El instalador y el ayudante del OSD están firmados con un certificado autofirmado, limitado a la firma de código. El instalador lo marca como de confianza en este equipo para que Windows deje al ayudante dibujar sobre los juegos a pantalla completa. Un certificado de firma de código real lo reemplazará en una versión posterior." },
    ],
    languagesTitle: "Ocho idiomas",
    sample: "La instalación de Plith, como ejemplo en vivo",
    again: "Repetir",
    langHint: "Elige un idioma y la isla responde en él.",
  },
  download: {
    title: "Plith para Windows 11.",
    lead: "Gratis y de código abierto con licencia MIT. Solo para Windows 11.",
    button: "Descargar el instalador",
    notes: "Notas de la versión",
    smartscreen:
      "Es posible que Windows SmartScreen diga que protegió tu equipo, porque el certificado es autofirmado. Elige Más información y luego Ejecutar de todas formas.",
  },
  faq: {
    title: "Las preguntas más frecuentes.",
    items: [
      { q: "¿Plith es gratis?", a: "Sí. Es de código abierto con licencia MIT, y el código está en GitHub." },
      { q: "¿Necesito Voicemeeter?", a: "No. Sin él, la página de audio muestra tus salidas de Windows y haces clic en una para hacerla la salida principal. Con Voicemeeter en marcha ves todos los canales y buses, con medidores y mudo." },
      { q: "¿Por qué el instalador agrega un certificado?", a: "Windows solo deja que el ayudante del OSD dibuje sobre juegos en pantalla completa exclusiva cuando su firma encadena con una raíz de confianza. Por ahora Plith está firmado con un certificado autofirmado, así que el instalador lo agrega a las raíces de confianza y a los editores de confianza de este equipo. Está limitado a la firma de código, y un certificado real lo reemplazará en una versión posterior." },
      { q: "¿Puedo dejar la isla en una sola salida?", a: "Sí. Fíjala a una salida de Windows y se queda ahí en lugar de seguir al dispositivo predeterminado." },
      { q: "Uso la 0.3.x. ¿Qué cambia?", a: "El instalador actualiza sobre la app anterior y conserva tu tema, el interruptor del clima y tu ciudad. Ahora la isla se abre con un clic y tiene un único lugar fijo en la parte superior. Los modos Claro y Automático ya no existen: los mundos de tema los reemplazan." },
      { q: "¿Funciona en Windows 10?", a: "No. Plith está hecho solo para Windows 11." },
      { q: "¿Dónde está el registro?", a: "En %LOCALAPPDATA%\\Plith\\plith.log. El ayudante del OSD escribe su propio plith-osd.log junto a él." },
    ],
  },
  footer: {
    free: "Gratis",
    made: "Hecho por Berke Erdoğan en Praxvon.",
    linksLabel: "Enlaces del proyecto",
    languages: "Idiomas",
    releases: "Versiones",
    issues: "Informar de un problema",
  },
};
