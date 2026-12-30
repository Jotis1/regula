// ChannelBanner in the interactive example: one file per component so that each page loads only its own (design D4).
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
