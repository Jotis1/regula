// StreamEvents in the interactive example: one file per component, so that each page only loads its own (design D4).
import type { StreamEventItem } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";
import { eventLabels } from "./lib/event-labels";
import { data } from "./lib/options";

export { StreamEvents as Component } from "@jotis-me/react";

const MIXED: StreamEventItem[] = [
	{ type: "follow", user: "lucia_pixel", time: "ahora" },
	{ type: "donation", user: "Zaphod_en_Directo", amount: 5, time: "2 min" },
	{ type: "raid", user: "TioBigotes", amount: 1284, time: "9 min" },
	{ type: "resub", user: "fordXL", months: 14, time: "12 min" },
	{ type: "gift", user: "ElSilencioso", amount: 5, time: "20 min" },
	{ type: "bits", user: "Pixel_Panda", amount: 500, time: "31 min" },
];
const BOTH: StreamEventItem[] = [
	{ type: "superChat", platform: "youtube", user: "Zaphod en Directo", amount: 50, time: "ahora" },
	{ type: "sub", platform: "twitch", user: "cafeconleche", time: "4 min" },
	{ type: "member", platform: "youtube", user: "Ford Retro", time: "15 min" },
];

export const tweaks: Record<string, Tweak> = {
	labels: eventLabels,
	items: {
		kind: "content",
		options: [data("Una noche movida", MIXED), data("Twitch y YouTube", BOTH)],
	},
};
