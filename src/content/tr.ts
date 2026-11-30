import type { SiteCopy } from "./types.ts";

/** Turkish copy. Same shape as en.ts; app terms match plith-core's lang/tr.rs. */
export const tr: SiteCopy = {
  meta: {
    title: "Plith: Windows 11'in tepesindeki ada",
    description:
      "Windows 11 için ses ve parlaklık göstergelerinin yerini alan dinamik bir ada. Voicemeeter'ı, gerçek çıkışını ve çalan şarkıyı bilir, tam ekran oyunların üstünde de görünür. Ücretsiz ve açık kaynak.",
  },
  nav: {
    label: "Bölümler",
    island: "Ada",
    worlds: "Dünyalar",
    games: "Oyunlar",
    faq: "SSS",
    download: "İndir",
    language: "Dil",
  },
  suggest: {
    text: "Bu sayfa Türkçe de var.",
    go: "Türkçe oku",
    dismiss: "Hayır, teşekkürler",
  },
  hero: {
    title: "Ses, ekranının tepesinden iner.",
    lead:
      "Windows 11'in üst kenarında, ses ve parlaklık göstergelerinin yerini alan bir ada. Voicemeeter'ı, gerçek çıkışını ve çalan şarkıyı bilir, tam ekran oyunların üstünde de görünür.",
    download: "Windows için indir",
    source: "Kaynak kodu GitHub'da",
    picker: "Bir dünya seç",
  },
  island: {
    title: "Adaya tıkla. Dört sayfa, her biri tek bir iş yapar.",
    lead: "Boştayken üst kenarda küçük siyah bir haptır. Tıklayınca açılır, üzerine gelince hiçbir şey açılmaz.",
    tablist: "Ada sayfaları",
    swipe: "Sayfanın tamamını görmek için resmi kaydır.",
    shelfHint: "Bilgisayarından bir dosyayı rafa sürükle. Bu sayfada kalır, hiçbir şey yüklenmez.",
    pages: [
      { id: "audio", tab: "Ses",
        alt: "Plith ses sayfası: kulaklık, hoparlör ve Discord bus'larına bağlı dört Voicemeeter şeridi",
        text: "Voicemeeter Standard, Banana ya da Potato'nun her şeridi ve bus'ı, seviye göstergeleri ve sessize alma ile. Yönlendirmek için bir kaynağa, sonra bir çıkışa tıkla. Limon yeşili çizgi, sesin şu an nereye aktığını gösterir." },
      { id: "media", tab: "Medya",
        alt: "Plith medya sayfası: M83'ten Midnight City çalıyor, hangi çıkıştan çaldığı da görünüyor",
        text: "Spotify'da, tarayıcıda ya da Windows'un tanıdığı herhangi bir uygulamada çalan şey ve hangi çıkışa ulaştığı." },
      { id: "shelf", tab: "Raf",
        alt: "Plith raf sayfası: dosyalar için boş bir bırakma alanı",
        text: "Bir dosyayı adanın üzerine sürükle, raf açılır. Sen geri sürükleyene kadar dosya orada bekler." },
      { id: "system", tab: "Sistem",
        alt: "Plith sistem sayfası: monitör parlaklığı yüzde 70, mikrofon B1 bus'ına bağlı",
        text: "Harici olsa bile monitörünün parlaklığı ve mikrofonun. Kısayol tuşları parlaklığı seçtiğin adımlarla değiştirir." },
      { id: "plain", tab: "Voicemeeter olmadan",
        alt: "Voicemeeter olmadan Plith ses sayfası: yüzde 62'de varsayılan kulaklık ve diğer Windows çıkışları",
        text: "Voicemeeter yok mu? Ses sayfası Windows çıkışlarını gösterir. Birine tıklayıp varsayılan yapabilir ya da adayı tek bir çıkışa sabitleyebilirsin." },
    ],
    rest: {
      tab: "Boşta",
      alt: "Plith boştayken: saat, 14:00'te okunan hava durumu ve bugün çalan şarkılar tek satırda",
      text: "Yapacak bir şey yokken açarsan günü gösterir: saati, okunduğu saatle birlikte hava durumunu ve çaldığın şarkıları tek satırda.",
    },
  },
  worlds: {
    title: "Beş dünya. Her biri kendi izini bırakır.",
    lead:
      "Dünya, renk değişikliği değil bir malzemedir: kendi yüzeyi, kenarı ve açılış hareketi vardır, mürekkebi de her kelime okunur kalacak şekilde ayarlanmıştır.",
    note: "Hepsini bu sayfanın tepesindeki seçiciden dene.",
    wear: "Kullan",
    worn: "Kullanılıyor",
  },
  games: {
    title: "Oyun ekranın tamamını kaplasa da orada.",
    lead:
      "Özel tam ekranda, imzalı küçük bir yardımcı olan plith-osd.exe, ses ve parlaklık göstergesini oyunun üstüne çizer. Plith'in kendisi yönetici yetkisi olmadan çalışır.",
    points: [
      "Ses ve parlaklık tuşları, düzeyi oyunun üstünde Plith'in yazı tipiyle gösterir.",
      "Plith'in göstergesi çalışırken Windows'un kendi göstergesi gizli kalabilir.",
      "Oyunun üstünde kendi penceresinde çizer, oyuna hiç dokunmaz.",
    ],
    figure: "Tam ekran bir oyunun üstüne çizilen Plith ses göstergesi",
    caption: "Özel tam ekran · plith-osd.exe çizer",
    hint: "Ok tuşlarına bas, oyunun üstünde tekerleği çevir ya da düğmeleri kullan.",
    up: "Sesi aç",
    down: "Sesi kıs",
    flyout: "Windows'un kendi göstergesini gizle",
  },
  measured: {
    title: "Buradaki her iddianın arkasında bir ölçüm var.",
    lead:
      "Plith 0.4.0 sıfırdan Rust ile, yeni bir motorla yeniden yazıldı: Win32, Direct3D 11, Direct2D ve DirectComposition, tüm grafik nesnelerine sahip tek bir çizim iş parçacığıyla.",
    readings: [
      { value: "240", unit: "fps", what: "açılış ve kapanış", where: "240 Hz monitörde ölçüldü" },
      { value: "0–1", unit: "", what: "açılış başına takılma", where: "Aynı ölçüm" },
      { value: "8", unit: "", what: "dil", where: "Her metin, her dilde yerine sığıyor mu diye denetlendi" },
      { value: "1", unit: "", what: "kurulumda UAC isteği", where: "Gelmeden önce ekranda söylenir" },
    ],
    meter: {
      axis: "Kare süresi, ms · son 4 sn",
      chart: "Bu sayfanın kare süreleri, Plith'in 240 Hz'deki 4,2 ms'lik karesiyle karşılaştırılıyor",
      button: "Aç ve kapat",
      browser: "Bu sayfa, tarayıcında",
      display: "Ekranının karesi",
      displayLive: "Ekranın: yaklaşık {hz} Hz, her {ms} ms'de bir kare",
      plith: "240 Hz'de Plith: her 4,2 ms'de bir kare",
      note: "Gri çizgi bu sayfadır, küçük ada açılıp kapanırken canlı ölçülür. Tarayıcı, ekranın yenilendiği sıklıktan fazla çizemez, bu yüzden kesikli çizgiyi izler. Limon yeşili çizgi, Plith'in 240 Hz'lik ekranda tuttuğu karedir, 0.4.0 sürüm kaydından alınmıştır. Bir web sayfası uygulamanın kendisini ölçemez.",
    },
  },
  setup: {
    title: "Kendi kurulumu, aynı motorla çizildi.",
    points: [
      { title: "Tek istek, önceden söylenir", text: "Kurulum, tek UAC isteğini Windows göstermeden önce sana anlatır." },
      { title: "Yerinde yükseltme", text: "Kurar, günceller ve kaldırır, eski WPF 0.3.x uygulamasının üzerine de. Temanın, hava durumu ayarın ve şehrin korunur." },
      { title: "Güncellemeler GitHub'dan", text: "Plith yeni sürümü GitHub'dan kontrol eder ve bulunduğun yerde sunar." },
      { title: "Dürüst bir sertifika", text: "Kurulum ve OSD yardımcısı, yalnızca kod imzalamayla sınırlı, kendinden imzalı bir sertifikayla imzalıdır. Windows yardımcının tam ekran oyunların üstüne çizmesine izin versin diye kurulum sertifikaya bu bilgisayarda güvenir. Sonraki bir sürümde gerçek bir kod imzalama sertifikası onun yerini alacak." },
    ],
    languagesTitle: "Sekiz dil",
    sample: "Plith kurulumu, canlı örnek",
    again: "Yeniden çalıştır",
    langHint: "Bir dil seç, ada o dilde cevap versin.",
  },
  download: {
    title: "Windows 11 için Plith.",
    lead: "MIT lisansıyla ücretsiz ve açık kaynak. Yalnızca Windows 11.",
    button: "Kurulumu indir",
    notes: "Sürüm notları",
    smartscreen:
      "Sertifika kendinden imzalı olduğu için Windows SmartScreen bilgisayarını koruduğunu söyleyebilir. Ek bilgi'yi, ardından Yine de çalıştır'ı seç.",
  },
  faq: {
    title: "En çok sorulanlar.",
    items: [
      { q: "Plith ücretsiz mi?", a: "Evet. MIT lisansıyla açık kaynak, kodu GitHub'da." },
      { q: "Voicemeeter gerekli mi?", a: "Hayır. Olmadan ses sayfası Windows çıkışlarını gösterir, birine tıklayıp varsayılan yaparsın. Voicemeeter çalışırken her şeridi ve bus'ı, seviye göstergeleri ve sessize alma ile görürsün." },
      { q: "Kurulum neden bir sertifika ekliyor?", a: "Windows, OSD yardımcısının özel tam ekran oyunların üstüne çizmesine ancak imzası güvenilen bir kök sertifikaya bağlanıyorsa izin verir. Plith şimdilik kendinden imzalı bir sertifikayla imzalı, bu yüzden kurulum onu bu bilgisayarın güvenilen kök ve yayıncılarına ekler. Yalnızca kod imzalamayla sınırlıdır ve sonraki bir sürümde gerçek bir sertifika onun yerini alacak." },
      { q: "Adayı tek bir çıkışta tutabilir miyim?", a: "Evet. Adayı bir Windows çıkışına sabitlersen varsayılan aygıtı izlemek yerine orada kalır." },
      { q: "0.3.x kullanıyorum. Ne değişiyor?", a: "Kurulum eski uygulamanın üzerine yükseltir ve temanı, hava durumu ayarını ve şehrini korur. Ada artık tıklayınca açılır ve üst kenarda tek sabit bir yeri vardır. Açık ve Otomatik modlar kalktı: yerlerini tema dünyaları aldı." },
      { q: "Windows 10'da çalışır mı?", a: "Hayır. Plith yalnızca Windows 11 için yapıldı." },
      { q: "Günlük dosyası nerede?", a: "%LOCALAPPDATA%\\Plith\\plith.log içinde. OSD yardımcısı kendi plith-osd.log dosyasını onun yanına yazar." },
    ],
  },
  footer: {
    free: "Ücretsiz",
    made: "Praxvon'da Berke Erdoğan yaptı.",
    linksLabel: "Proje bağlantıları",
    languages: "Diller",
    releases: "Sürümler",
    issues: "Sorun bildir",
  },
};
