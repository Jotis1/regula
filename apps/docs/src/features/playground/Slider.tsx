// Slider in the interactive example: one file per component, so that each page only loads its own (design D4).
import type { Tweak } from "../../lib/playground";

export { Slider as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	format: {
		kind: "content",
		options: [
			{ label: "Euros", value: (v: number) => `${v} €`, code: `(v) => \`\${v} €\`` },
			{ label: "Porcentaje", value: (v: number) => `${v} %`, code: `(v) => \`\${v} %\`` },
		],
	},
};
