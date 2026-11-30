import type { SiteCopy } from "./types.ts";

export const pt: SiteCopy = {
  meta: {
    title: "Plith: a ilha no topo do Windows 11",
    description:
      "Uma ilha dinâmica para o Windows 11 que substitui os avisos de volume e brilho. Conhece o Voicemeeter, a sua saída real e o que está tocando, e fica por cima dos jogos em tela cheia. Gratuito e de código aberto.",
  },
  nav: {
    label: "Seções",
    island: "Ilha",
    worlds: "Mundos",
    games: "Jogos",
    faq: "Perguntas",
    download: "Baixar",
    language: "Idioma",
  },
  suggest: {
    text: "Esta página também está em português.",
    go: "Ler em português",
    dismiss: "Não, obrigado",
  },
  hero: {
    title: "O som desce do topo da sua tela.",
    lead:
      "Uma ilha na borda superior do Windows 11 que substitui os avisos de volume e brilho. Ela conhece o Voicemeeter, a sua saída real e o que está tocando, e fica por cima dos jogos em tela cheia.",
    download: "Baixar para Windows",
    source: "Código no GitHub",
    picker: "Escolha um mundo",
  },
  island: {
    title: "Clique na ilha. Quatro páginas, cada uma com uma função.",
    lead: "Em repouso é uma pequena pílula preta na borda superior. Um clique a abre; nada aparece ao passar o mouse.",
    tablist: "Páginas da ilha",
    swipe: "Deslize a imagem para ver a página inteira.",
    shelfHint: "Arraste um arquivo do seu computador para a estante. Ele fica nesta página, nada é enviado.",
    pages: [
      { id: "audio", tab: "Áudio",
        alt: "Página de áudio do Plith: quatro faixas do Voicemeeter roteadas para os barramentos de fone, alto-falantes e Discord",
        text: "Todas as faixas e barramentos do Voicemeeter Standard, Banana ou Potato, com medidores e mudo. Clique na fonte, depois na saída, para criar a rota. A linha verde-limão mostra por onde o som passa agora." },
      { id: "media", tab: "Mídia",
        alt: "Página de mídia do Plith: Midnight City, de M83, tocando, com a saída para onde vai o som",
        text: "O que está tocando no Spotify, em um navegador ou em qualquer app que o Windows reconheça, e a saída que ele alcança." },
      { id: "shelf", tab: "Estante",
        alt: "Página da estante do Plith: uma área vazia para soltar arquivos",
        text: "Arraste um arquivo sobre a ilha e a estante se abre. Ele fica lá até você arrastá-lo de volta para onde quiser." },
      { id: "system", tab: "Sistema",
        alt: "Página de sistema do Plith: brilho do monitor em 70 por cento e o microfone roteado para o barramento B1",
        text: "Brilho do monitor, até de um externo, e o microfone. Atalhos de teclado ajustam o brilho no passo que você escolher." },
      { id: "plain", tab: "Sem Voicemeeter",
        alt: "Página de áudio do Plith sem Voicemeeter: o fone padrão em 62 por cento e as outras saídas do Windows",
        text: "Sem Voicemeeter? A página de áudio mostra as saídas do Windows. Clique em uma para torná-la a padrão ou fixe a ilha em uma saída." },
    ],
    rest: {
      tab: "Em repouso",
      alt: "Plith em repouso: a hora, a previsão do tempo lida às 14:00 e as músicas de hoje em uma linha",
      text: "Abra sem nada a fazer e ela mostra o dia: a hora, o tempo com o horário da leitura e as músicas que você ouviu em uma linha.",
    },
  },
  worlds: {
    title: "Cinco mundos. Cada um deixa a sua marca.",
    lead:
      "Um mundo é um material, não uma troca de cor: tem superfície, borda e movimento de abertura próprios, com a tinta ajustada para que cada palavra continue legível.",
    note: "Experimente cada um no seletor no topo desta página.",
    wear: "Usar",
    worn: "Em uso",
  },
  games: {
    title: "Continua lá quando o jogo ocupa a tela toda.",
    lead:
      "Em tela cheia exclusiva, um pequeno auxiliar assinado, o plith-osd.exe, desenha o indicador de volume e brilho acima do jogo. O Plith em si roda sem elevação.",
    points: [
      "As teclas de volume e brilho mostram o nível sobre o jogo, na tipografia do Plith.",
      "O aviso do próprio Windows pode ficar oculto enquanto o indicador do Plith funciona.",
      "Ele desenha em uma janela própria acima do jogo e nunca mexe no jogo em si.",
    ],
    figure: "O indicador de volume do Plith desenhado sobre um jogo em tela cheia",
    caption: "Tela cheia exclusiva · desenhado pelo plith-osd.exe",
    hint: "Pressione as setas, role sobre o jogo ou use os botões.",
    up: "Aumentar volume",
    down: "Diminuir volume",
    flyout: "Ocultar o indicador do Windows",
  },
  measured: {
    title: "Cada afirmação aqui traz a medição por trás.",
    lead:
      "O Plith 0.4.0 foi reescrito do zero em Rust, sobre um motor novo: Win32, Direct3D 11, Direct2D e DirectComposition, com uma única thread de renderização dona de todos os objetos gráficos.",
    readings: [
      { value: "240", unit: "fps", what: "ao abrir e fechar", where: "Medido em um monitor de 240 Hz" },
      { value: "0–1", unit: "", what: "travadas por abertura", where: "Mesma medição" },
      { value: "8", unit: "", what: "idiomas", where: "Cada texto verificado para caber no seu lugar em todos" },
      { value: "1", unit: "", what: "aviso do UAC na instalação", where: "Anunciado na tela antes de aparecer" },
    ],
    meter: {
      axis: "Tempo de quadro, ms · últimos 4 s",
      chart: "Tempos de quadro desta página comparados ao quadro de 4,2 ms do Plith a 240 Hz",
      button: "Abrir e fechar",
      browser: "Esta página, no seu navegador",
      display: "O quadro da sua tela",
      displayLive: "Sua tela: cerca de {hz} Hz, um quadro a cada {ms} ms",
      plith: "Plith a 240 Hz: um quadro a cada 4,2 ms",
      note: "A linha cinza é esta página, medida ao vivo enquanto a pequena ilha abre e fecha. Um navegador só consegue desenhar tantas vezes quanto a sua tela atualiza, por isso segue a linha tracejada. A linha verde-limão é o quadro que o Plith mantém em uma tela de 240 Hz, segundo o registro da versão 0.4.0. Uma página web não consegue medir o próprio app.",
    },
  },
  setup: {
    title: "Instalador próprio, desenhado com o mesmo motor.",
    points: [
      { title: "Um aviso, anunciado antes", text: "O instalador avisa sobre o único pedido do UAC antes de o Windows mostrá-lo." },
      { title: "Atualiza por cima", text: "Instala, atualiza e desinstala, inclusive sobre o app WPF 0.3.x. Seu tema, a chave do clima e sua cidade permanecem." },
      { title: "Atualizações pelo GitHub", text: "O Plith consulta o GitHub em busca de uma nova versão e a oferece onde você está." },
      { title: "Um certificado honesto", text: "O instalador e o auxiliar do OSD são assinados com um certificado autoassinado, limitado à assinatura de código. O instalador o aceita nesta máquina para que o Windows deixe o auxiliar desenhar sobre jogos em tela cheia. Uma versão futura o substitui por um certificado de assinatura de código de verdade." },
    ],
    languagesTitle: "Oito idiomas",
    sample: "A instalação do Plith, como exemplo ao vivo",
    again: "Repetir",
    langHint: "Escolha um idioma e a ilha responde nele.",
  },
  download: {
    title: "Plith para Windows 11.",
    lead: "Gratuito e de código aberto, sob a licença MIT. Somente Windows 11.",
    button: "Baixar o instalador",
    notes: "Notas da versão",
    smartscreen:
      "O Windows SmartScreen pode avisar que protegeu o seu PC, porque o certificado é autoassinado. Escolha Mais informações e depois Executar assim mesmo.",
  },
  faq: {
    title: "As perguntas mais comuns.",
    items: [
      { q: "O Plith é gratuito?", a: "Sim. É de código aberto sob a licença MIT, e o código está no GitHub." },
      { q: "Preciso do Voicemeeter?", a: "Não. Sem ele, a página de áudio mostra as saídas do Windows e você clica em uma para torná-la a padrão. Com o Voicemeeter aberto, você vê todas as faixas e barramentos, com medidores e mudo." },
      { q: "Por que o instalador adiciona um certificado?", a: "O Windows só deixa o auxiliar do OSD desenhar sobre jogos em tela cheia exclusiva quando a assinatura leva a uma raiz confiável. Por enquanto o Plith é assinado com um certificado autoassinado, então o instalador o adiciona às raízes e aos editores confiáveis desta máquina. Ele é limitado à assinatura de código, e uma versão futura o substitui por um certificado de verdade." },
      { q: "Posso manter a ilha em uma única saída?", a: "Sim. Fixe-a em uma saída do Windows e ela fica ali, em vez de seguir o dispositivo padrão." },
      { q: "Uso a 0.3.x. O que muda?", a: "O instalador atualiza por cima do app antigo e mantém seu tema, a chave do clima e sua cidade. A ilha agora abre com um clique e tem um único lugar fixo no topo. Os modos Claro e Auto foram removidos: os mundos de tema os substituem." },
      { q: "Funciona no Windows 10?", a: "Não. O Plith foi feito somente para o Windows 11." },
      { q: "Onde fica o registro?", a: "Em %LOCALAPPDATA%\\Plith\\plith.log. O auxiliar do OSD grava o seu próprio plith-osd.log ao lado." },
    ],
  },
  footer: {
    free: "Gratuito",
    made: "Feito por Berke Erdoğan na Praxvon.",
    linksLabel: "Links do projeto",
    languages: "Idiomas",
    releases: "Versões",
    issues: "Relatar um problema",
  },
};
