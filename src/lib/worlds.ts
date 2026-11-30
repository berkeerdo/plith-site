/**
 * Plith's five theme worlds, as the site draws them. Every colour is copied from the
 * world's own pack in the app repo (`crates/plith-core/themes/<id>/theme.ini`), so text on a
 * world here uses the same ink the app has already checked for contrast on that material.
 */
export type WorldId = "halka" | "firn" | "kablo" | "serit" | "gece";

export interface World {
  id: WorldId;
  name: string;
  /** The pack's own English blurb (`blurb.en`). */
  blurb: string;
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
    id: "halka", name: "Halka", blurb: "Lime fabric, opens ring by ring",
    floor: "#CCFA0D", floorImage: "/worlds/halka/floor.webp",
    ink: "#141A05", muted: "#3A4512", faint: "#4E5C1A", flow: "#000000", onInk: "#CCFA0D",
  },
  {
    id: "firn", name: "Firn", blurb: "Packed snow, settles layer by layer",
    floor: "#D4E1F2", floorImage: "/worlds/firn/floor.webp",
    ink: "#0E1A2B", muted: "#34465E", faint: "#52647C", flow: "#1C5D99", onInk: "#D4E1F2",
  },
  {
    id: "kablo", name: "Kablo", blurb: "Gutta-percha, armoured cable pulls taut",
    floor: "#2A1810", floorImage: "/worlds/kablo/floor.webp",
    ink: "#F3E6DA", muted: "#C4AE9E", faint: "#9C8574", flow: "#E0874A", onInk: "#2A1810",
  },
  {
    id: "serit", name: "Şerit", blurb: "Telegraph tape, feeds in from the left",
    floor: "#F8E6C6", floorImage: "/worlds/serit/floor.webp",
    ink: "#1E1610", muted: "#574634", faint: "#7A6650", flow: "#1E1610", onInk: "#F8E6C6",
  },
  {
    id: "gece", name: "Gece", blurb: "Plain black, no material",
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
