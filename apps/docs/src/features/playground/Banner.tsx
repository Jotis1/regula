// Banner in the interactive example (one file per component: design D4): the actions are nodes, chosen from prepared
// options.
import { Button } from "@jotis-me/react";
import { prepared, type Tweak } from "../../lib/playground";

export { Banner as Component } from "@jotis-me/react";

const DAY = 24 * 60 * 60 * 1000;

export const tweaks: Record<string, Tweak> = {
	email: {
		kind: "content",
		options: [
			prepared("Campo de correo", {
				hint: "Te puedes dar de baja cuando quieras.",
			}),
		],
	},
	countdown: {
		kind: "content",
		options: [
			{
				label: "Quedan tres días",
				value: new Date(Date.now() + 3 * DAY),
				code: "new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)",
			},
		],
	},
	actions: {
		kind: "content",
		options: [
			{
				label: "Ver novedades",
				value: (
					<>
						<Button hierarchy="secondary" size="sm">
							Descartar
						</Button>
						<Button size="sm">Ver novedades</Button>
					</>
				),
				code: [
					"<>",
					'\t<Button hierarchy="secondary" size="sm">Descartar</Button>',
					'\t<Button size="sm">Ver novedades</Button>',
					"</>",
				].join("\n"),
				imports: ["Button"],
			},
		],
	},
};
