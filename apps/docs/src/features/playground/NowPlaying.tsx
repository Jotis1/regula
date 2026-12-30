// NowPlaying in the interactive example: one file per component, so that each page only loads its own (design D4).
import cover from "../../assets/photos/caratula.webp?url";
import type { Tweak } from "../../lib/playground";

export { NowPlaying as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	cover: {
		kind: "content",
		options: [{ label: "Carátula", value: cover, code: '"/caratulas/cuatro-paredes.jpg"' }],
	},
};
