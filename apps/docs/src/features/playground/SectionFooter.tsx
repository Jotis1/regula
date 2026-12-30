// SectionFooter in the interactive example (one file per component: design D4): the actions and what goes on the left
// are nodes, chosen from prepared options.
import { Button } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { SectionFooter as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	actions: {
		kind: "content",
		options: [
			{
				label: "Cancelar y guardar",
				value: (
					<>
						<Button hierarchy="secondary">Cancelar</Button>
						<Button>Guardar</Button>
					</>
				),
				code: [
					"<>",
					'\t<Button hierarchy="secondary">Cancelar</Button>',
					"\t<Button>Guardar</Button>",
					"</>",
				].join("\n"),
				imports: ["Button"],
			},
		],
	},
	start: {
		kind: "content",
		options: [
			{
				label: "Ayuda",
				value: <Button hierarchy="link-color">Ayuda</Button>,
				code: '<Button hierarchy="link-color">Ayuda</Button>',
				imports: ["Button"],
			},
			{
				label: "Texto",
				value: <span className="text-sm text-tertiary">Guardado hace 2 minutos</span>,
				code: '<span className="text-sm text-tertiary">Guardado hace 2 minutos</span>',
			},
		],
	},
};
