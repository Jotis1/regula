// CardHeader in the interactive example (one file per component: design D4): the actions and the menu are chosen from
// prepared options.
import { Button } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { CardHeader as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	avatar: {
		kind: "content",
		options: [
			{
				label: "Con avatar",
				value: { initials: "AD", alt: "Arthur Dent" },
				code: '{ initials: "AD", alt: "Arthur Dent" }',
			},
		],
	},
	actions: {
		kind: "content",
		options: [
			{
				label: "Ver todas",
				value: (
					<Button hierarchy="secondary" size="sm">
						Ver todas
					</Button>
				),
				code: '<Button hierarchy="secondary" size="sm">Ver todas</Button>',
				imports: ["Button"],
			},
		],
	},
	onMenu: { kind: "content", options: [{ label: "Con menú", value: () => {}, code: "() => {}" }] },
};
