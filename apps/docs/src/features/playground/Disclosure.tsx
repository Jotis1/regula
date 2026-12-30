// Disclosure in the interactive example (one file per component: design D4): what goes at the right of the title is a
// node, chosen from prepared options.
import { Badge } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { Disclosure as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	aside: {
		kind: "content",
		options: [
			{
				label: "Insignia",
				value: <Badge size="sm">Nuevo</Badge>,
				code: '<Badge size="sm">Nuevo</Badge>',
				imports: ["Badge"],
			},
			{ label: "Texto", value: "4 cosas", code: '"4 cosas"' },
		],
	},
};
