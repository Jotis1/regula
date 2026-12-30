// StreamStatus in the interactive example: one file per component, so that each page only loads its own (design D4).
import type { Tweak } from "../../lib/playground";
import { data } from "./lib/options";

export { StreamStatus as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	viewers: {
		kind: "content",
		options: [data("1284", 1284), data("Twitch y YouTube", { twitch: 842, youtube: 516 })],
	},
};
