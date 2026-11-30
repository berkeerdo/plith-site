/**
 * Plith's five theme worlds, as the site draws them. Every colour and blurb is copied from the
 * world's own pack in the app repo (`crates/plith-core/themes/<id>/theme.ini`), so text on a
 * world here uses the same ink the app has already checked for contrast on that material.
 */
import type { Lang } from "./langs.ts";

export type WorldId = "halka" | "firn" | "kablo" | "serit" | "gece";

export interface World {
  id: WorldId;
  name: string;
  /** The pack's own blurb per language (`blurb.<code>`). */
  blurb: Record<Lang, string>;
  /** Average colour of the floor material, used under the texture and for the theme colour. */
  floor: string;
  floorImage: string | null;
  ink: string;
  muted: string;
  faint: string;
  /** The pack's flow colour: "sound flows here now". */
  flow: string;
  /** Ink of the download button's label, sitting on `ink`. */
  onInk: string;
}

export const WORLDS: readonly World[] = [
  {
    id: "halka", name: "Halka",
    blurb: { en: "Lime fabric, opens ring by ring", tr: "Limon kumaş, halka halka açılır", de: "Limettenstoff, öffnet sich Ring um Ring", es: "Tela lima, se abre anillo a anillo", fr: "Tissu citron vert, s'ouvre en anneaux", it: "Tessuto lime, si apre anello dopo anello", pl: "Limonkowa tkanina w kręgach", pt: "Tecido lima, abre anel a anel" },
    floor: "#CCFA0D", floorImage: "/worlds/halka/floor.webp",
    ink: "#141A05", muted: "#3A4512", faint: "#4E5C1A", flow: "#000000", onInk: "#CCFA0D",
  },
  {
    id: "firn", name: "Firn",
    blurb: { en: "Packed snow, settles layer by layer", tr: "Sıkışmış kar, kat kat oturur", de: "Verdichteter Schnee, Schicht für Schicht", es: "Nieve compacta, se asienta capa a capa", fr: "Neige tassée, couche par couche", it: "Neve compatta, strato su strato", pl: "Ubity śnieg osiada warstwa po warstwie", pt: "Neve compactada, em camadas" },
    floor: "#D4E1F2", floorImage: "/worlds/firn/floor.webp",
    ink: "#0E1A2B", muted: "#34465E", faint: "#52647C", flow: "#1C5D99", onInk: "#D4E1F2",
  },
  {
    id: "kablo", name: "Kablo",
    blurb: { en: "Gutta-percha, armoured cable pulls taut", tr: "Gutaperka, zırhlı kablo gerilir", de: "Guttapercha, das Panzerkabel spannt sich", es: "Gutapercha, el cable blindado se tensa", fr: "Gutta-percha, le câble armé se tend", it: "Guttaperca, il cavo armato si tende", pl: "Gutaperka, pancerny kabel się napina", pt: "Guta-percha, o cabo blindado estica" },
    floor: "#2A1810", floorImage: "/worlds/kablo/floor.webp",
    ink: "#F3E6DA", muted: "#C4AE9E", faint: "#9C8574", flow: "#E0874A", onInk: "#2A1810",
  },
  {
    id: "serit", name: "Şerit",
    blurb: { en: "Telegraph tape, feeds in from the left", tr: "Telgraf bandı, soldan girer, delik açar", de: "Lochstreifen, läuft von links ein", es: "Cinta de telégrafo, entra rodando", fr: "Ruban de télégraphe, entre à gauche", it: "Nastro del telegrafo, scorre dentro", pl: "Taśma telegraficzna wjeżdża z lewej", pt: "Fita de telégrafo, entra rodando" },
    floor: "#F8E6C6", floorImage: "/worlds/serit/floor.webp",
    ink: "#1E1610", muted: "#574634", faint: "#7A6650", flow: "#1E1610", onInk: "#F8E6C6",
  },
  {
    id: "gece", name: "Gece",
    blurb: { en: "Plain black, no material", tr: "Sade siyah, malzemesiz", de: "Schlichtes Schwarz, ohne Material", es: "Negro sencillo, sin material", fr: "Noir sobre, sans matière", it: "Nero semplice, senza materiale", pl: "Zwykła czerń, bez materiału", pt: "Preto simples, sem material" },
    floor: "#0B0B0A", floorImage: null,
    ink: "#ECE9E2", muted: "#A39E94", faint: "#8A847A", flow: "#CAFF33", onInk: "#0B0B0A",
  },
];

export const DEFAULT_WORLD: WorldId = "halka";

/** CSS custom properties for one world, applied to the hero sheet that carries it. */
export function worldVars(w: World): string {
  return [
    `--w-floor:${w.floor}`,
    `--w-image:${w.floorImage ? `url(${w.floorImage})` : "none"}`,
    `--w-ink:${w.ink}`,
    `--w-muted:${w.muted}`,
    `--w-faint:${w.faint}`,
    `--w-flow:${w.flow}`,
    `--w-on-ink:${w.onInk}`,
  ].join(";");
}
