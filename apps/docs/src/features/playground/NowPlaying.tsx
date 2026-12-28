// NowPlaying en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import cover from "../../assets/photos/caratula.webp?url";
import type { Tweak } from "../../lib/playground";

export { NowPlaying as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	cover: {
		kind: "content",
		options: [{ label: "Carátula", value: cover, code: '"/caratulas/cuatro-paredes.jpg"' }],
	},
};
