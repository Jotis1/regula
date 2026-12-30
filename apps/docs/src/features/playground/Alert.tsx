// Alert in the interactive example (one file per component: design D4): the actions are nodes, chosen from prepared
// options.
import { Button } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { Alert as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	actions: {
		kind: "content",
		options: [
			{
				label: "Descartar y reintentar",
				value: (
					<>
						<Button hierarchy="secondary" size="sm">
							Descartar
						</Button>
						<Button size="sm">Reintentar</Button>
					</>
				),
				code: [
					"<>",
					'\t<Button hierarchy="secondary" size="sm">Descartar</Button>',
					'\t<Button size="sm">Reintentar</Button>',
					"</>",
				].join("\n"),
				imports: ["Button"],
			},
		],
	},
};
