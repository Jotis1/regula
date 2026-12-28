// NowPlaying en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";
import { HARBOUR } from "./lib/photos";

export { NowPlaying as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	cover: {
		kind: "content",
		options: [{ label: "Carátula", value: HARBOUR, code: '"/caratulas/cuatro-paredes.jpg"' }],
	},
};
