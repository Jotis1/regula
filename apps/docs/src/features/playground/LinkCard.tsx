// LinkCard in the interactive example (one file per component: design D4): the sample at the top is a node, chosen from
// prepared options.
import { Badge, Button } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { LinkCard as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	preview: {
		kind: "content",
		options: [
			{
				label: "Muestra",
				value: (
					<div className="flex items-center justify-center gap-2 bg-secondary py-8">
						<Button size="sm" tabIndex={-1}>
							Guardar
						</Button>
						<Badge color="brand" size="sm">
							Nuevo
						</Badge>
					</div>
				),
				code: [
					'<div className="flex items-center justify-center gap-2 bg-secondary py-8">',
					'\t<Button size="sm">Guardar</Button>',
					'\t<Badge color="brand" size="sm">Nuevo</Badge>',
					"</div>",
				].join("\n"),
				imports: ["Badge", "Button"],
			},
			{
				label: "Color de marca",
				value: <div className="h-32 bg-brand-solid" />,
				code: '<div className="h-32 bg-brand-solid" />',
			},
		],
	},
};
