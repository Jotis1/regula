// Card in the interactive example (one file per component: design D4): the header is a node, chosen from prepared ones.
import { CardHeader } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { Card as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	header: {
		kind: "content",
		options: [
			{
				label: "Con título",
				value: <CardHeader title="Suscripciones" badge="12 activas" />,
				code: '<CardHeader title="Suscripciones" badge="12 activas" />',
				imports: ["CardHeader"],
			},
		],
	},
};
