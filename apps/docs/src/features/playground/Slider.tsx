// Slider en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";

export { Slider as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	formatValue: {
		kind: "content",
		options: [
			{ label: "Euros", value: (v: number) => `${v} €`, code: `(v) => \`\${v} €\`` },
			{ label: "Porcentaje", value: (v: number) => `${v} %`, code: `(v) => \`\${v} %\`` },
		],
	},
};
