/**
 * Every visible string on plith.app, in one typed module. Facts come from the Plith repo
 * (CHANGELOG 0.4.0, docs/VISION.md, theme packs) and the GitHub release; nothing here is a
 * claim the app does not make itself. A Turkish mirror can satisfy the same shape later.
 */
export const site = {
  meta: {
    title: "Plith: the island at the top of Windows 11",
    description:
      "A dynamic island for Windows 11 that replaces the volume and brightness flyouts. Knows Voicemeeter, your real output and what is playing, and stays on top of fullscreen games. Free and open source.",
  },
  nav: [
    { href: "#island", label: "Island" },
    { href: "#worlds", label: "Worlds" },
    { href: "#games", label: "Games" },
    { href: "#faq", label: "FAQ" },
  ],
  hero: {
    title: "Sound comes down from the top of your screen.",
    lead:
      "An island at the top edge of Windows 11 that replaces the volume and brightness flyouts. It knows Voicemeeter, your real output and what is playing, and it stays on top of fullscreen games.",
    download: "Download for Windows",
    source: "Source on GitHub",
    picker: "Pick a world",
    nowPlaying: "Nightcall · Kavinsky",
  },
  island: {
    title: "Click the island. Four pages, each doing one job.",
    lead: "At rest it is a small black pill at the top edge. A click opens it; nothing pops up on hover.",
    pages: [
      { id: "audio", tab: "Audio", image: "/island/audio.webp", width: 1360, height: 664,
        alt: "Plith audio page: four Voicemeeter strips routed to headset, speakers and Discord buses",
        text: "Every strip and bus of Voicemeeter Standard, Banana or Potato, with meters and mute. Click a source, then an output, to route it. The lime line is where sound flows right now." },
      { id: "media", tab: "Media", image: "/island/media.webp", width: 1360, height: 528,
        alt: "Plith media page: Midnight City by M83 playing, with the output it plays to",
        text: "What is playing in Spotify, a browser or any app Windows knows about, and which output it reaches." },
      { id: "shelf", tab: "Shelf", image: "/island/shelf.webp", width: 1360, height: 404,
        alt: "Plith shelf page: an empty drop zone for files",
        text: "Drag a file over the island and the shelf opens. It waits there until you drag it out again." },
      { id: "system", tab: "System", image: "/island/system.webp", width: 1360, height: 420,
        alt: "Plith system page: monitor brightness at 70 percent and the microphone routed to bus B1",
        text: "Brightness for your monitor, even an external one, and your microphone. Hotkeys step brightness by the amount you choose." },
      { id: "plain", tab: "Without Voicemeeter", image: "/island/audio-plain.webp", width: 1360, height: 556,
        alt: "Plith audio page without Voicemeeter: the default headset at 62 percent and other Windows outputs",
        text: "No Voicemeeter? The audio page shows your Windows outputs. Click one to make it the default, or pin the island to one output." },
    ],
    rest: { image: "/island/welcome-rest.webp", width: 1360, height: 528,
      alt: "Plith at rest: the time, the weather read at 14:00 and today's songs on one line",
      text: "Open with nothing to do and it shows the day: the time, the weather with the hour it was read, and the songs you played on one line." },
  },
  worlds: {
    title: "Five worlds. Each one leaves its own print.",
    lead:
      "A world is a material, not a colour swap: its own surface, edge and opening motion, with ink tuned so every word stays readable on it.",
    note: "Try each one in the picker at the top of this page.",
  },
  games: {
    title: "Still there when the game takes the whole screen.",
    lead:
      "Over exclusive fullscreen, a small signed helper, plith-osd.exe, draws the volume and brightness readout above the game. Plith itself runs without elevation.",
    points: [
      "Volume and brightness keys show their level over the game, in Plith's type.",
      "Windows' own flyout can stay hidden while Plith's readout runs.",
      "It draws in its own window above the game and never touches the game itself.",
    ],
    osd: { device: "LOGITECH G733", value: "62" },
  },
  measured: {
    title: "Every claim here carries the reading behind it.",
    lead:
      "Plith 0.4.0 is rewritten from scratch in Rust, on a new engine: Win32, Direct3D 11, Direct2D and DirectComposition, with one render thread that owns every graphics object.",
    readings: [
      { value: "240", unit: "fps", what: "open and close", where: "Measured on a 240 Hz monitor" },
      { value: "0–1", unit: "", what: "hitches per open", where: "Same measurement" },
      { value: "8", unit: "", what: "languages", where: "Every string checked to fit its place in each" },
      { value: "1", unit: "", what: "UAC prompt in setup", where: "Named on screen before it comes" },
    ],
    meter: {
      title: "Frame time",
      button: "Open and close",
      browser: "This page, in your browser",
      display: "Your display's frame",
      plith: "Plith at 240 Hz: one frame every 4.2 ms",
      note: "The grey line is this page, measured live while the small island opens and closes. A browser can only draw as often as your display refreshes, so it follows the dashed line. The lime line is the frame Plith keeps on a 240 Hz screen, from the 0.4.0 release record. A web page cannot measure the app itself.",
    },
  },
  setup: {
    title: "Its own setup, drawn with the same engine.",
    points: [
      { title: "One prompt, named first", text: "Setup tells you about the single UAC prompt before Windows shows it." },
      { title: "Upgrades in place", text: "It installs, updates and uninstalls, also over the WPF 0.3.x app. Your theme, the weather switch and your city stay." },
      { title: "Updates from GitHub", text: "Plith checks GitHub for a new release and offers it where you are." },
      { title: "An honest certificate", text: "The setup and the OSD helper are signed with a self-signed certificate, limited to code signing. Setup trusts it on this machine so Windows lets the helper draw over fullscreen games. A real code-signing certificate replaces it in a later release." },
    ],
    languagesTitle: "Eight languages",
    languages: ["Türkçe", "English", "Deutsch", "Français", "Español", "Italiano", "Português", "Polski"],
  },
  download: {
    title: "Plith for Windows 11.",
    lead: "Free and open source under the MIT licence. Windows 11 only.",
    button: "Download the setup",
    notes: "Release notes",
    smartscreen:
      "Windows SmartScreen may say it protected your PC, because the certificate is self-signed. Choose More info, then Run anyway.",
  },
  faq: {
    title: "Questions people ask first.",
    items: [
      { q: "Is Plith free?", a: "Yes. It is open source under the MIT licence, and the code is on GitHub." },
      { q: "Do I need Voicemeeter?", a: "No. Without it the audio page shows your Windows outputs and you click one to make it the default. With Voicemeeter running you get every strip and bus, with meters and mute." },
      { q: "Why does setup add a certificate?", a: "Windows only lets the OSD helper draw over exclusive fullscreen games when its signature chains to a trusted root. Plith is signed with a self-signed certificate for now, so setup adds it to this machine's trusted roots and publishers. It is limited to code signing, and a real certificate replaces it in a later release." },
      { q: "Can I keep the island on one output?", a: "Yes. Pin it to one Windows output and it stays there instead of following the default device." },
      { q: "I use 0.3.x. What changes?", a: "Setup upgrades over the old app and keeps your theme, the weather switch and your city. The island now opens on click and has one fixed place at the top. Light and Auto modes are gone: theme worlds replace them." },
      { q: "Does it run on Windows 10?", a: "No. Plith is made for Windows 11 only." },
      { q: "Where is the log?", a: "In %LOCALAPPDATA%\\Plith\\plith.log. The OSD helper writes its own plith-osd.log next to it." },
    ],
  },
  footer: {
    made: "Made by Berke Erdoğan at Praxvon.",
    links: [
      { href: "https://github.com/berkeerdo/Plith", label: "GitHub" },
      { href: "https://github.com/berkeerdo/Plith/releases", label: "Releases" },
      { href: "https://github.com/berkeerdo/Plith/issues", label: "Report an issue" },
      { href: "https://praxvon.com", label: "Praxvon" },
    ],
  },
} as const;

/** "27.8 MB" from a byte count. */
export function formatSize(bytes: number): string {
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}
