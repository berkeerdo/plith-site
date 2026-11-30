/**
 * The island renders shown on the page. Each language has its own copy under
 * `/island/<lang>/`, rendered by the app in that language (`docs/design/r7/lang-<code>`);
 * sizes are the same in every language.
 */
import type { Lang } from "../lib/langs.ts";

export const ISLAND_MEDIA = {
  audio: { file: "audio.webp", width: 1360, height: 664 },
  media: { file: "media.webp", width: 1360, height: 528 },
  shelf: { file: "shelf.webp", width: 1360, height: 404 },
  system: { file: "system.webp", width: 1360, height: 420 },
  plain: { file: "audio-plain.webp", width: 1360, height: 556 },
  rest: { file: "welcome-rest.webp", width: 1360, height: 528 },
} as const;

export type IslandMediaId = keyof typeof ISLAND_MEDIA;

export const islandSrc = (lang: Lang, id: IslandMediaId): string => `/island/${lang}/${ISLAND_MEDIA[id].file}`;

export const LINKS = {
  repo: "https://github.com/berkeerdo/Plith",
  releases: "https://github.com/berkeerdo/Plith/releases",
  issues: "https://github.com/berkeerdo/Plith/issues",
  praxvon: "https://praxvon.com",
} as const;
