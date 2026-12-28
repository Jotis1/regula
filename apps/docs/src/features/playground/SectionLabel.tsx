// SectionLabel en el ejemplo interactivo (un fichero por componente: design D4): las acciones se eligen entre opciones
// preparadas.
import { Button } from "@jotis-me/react";
import { UserPlus01 } from "@untitledui/icons";
import type { Tweak } from "../../lib/playground";

export { SectionLabel as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	// The text is in the tooltip of its icon: what is seen is the icon
	help: {
		kind: "content",
		options: [
			{
				label: "Con ayuda",
				value: "Quién puede ver y editar el proyecto.",
				code: '"Quién puede ver y editar el proyecto."',
			},
		],
	},
	actions: {
		kind: "content",
		options: [
			{
				label: "Invitar",
				value: (
					<Button hierarchy="secondary" size="sm" iconLeading={UserPlus01}>
						Invitar
					</Button>
				),
				code: '<Button hierarchy="secondary" size="sm" iconLeading={UserPlus01}>Invitar</Button>',
				imports: { "@jotis-me/react": ["Button"], "@untitledui/icons": ["UserPlus01"] },
			},
		],
	},
};
