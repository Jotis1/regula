// ChannelBanner en el ejemplo interactivo: un fichero por componente para que cada pagina cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";
import { data } from "./lib/options";

export { ChannelBanner as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	schedule: {
		kind: "content",
		options: [
			data("Tres días", [
				{ day: "Lun", time: "20:00" },
				{ day: "Mié", time: "20:00" },
				{ day: "Sáb", time: "17:00" },
			]),
			data("Un día", [{ day: "Sábados", time: "17:00" }]),
		],
	},
};
