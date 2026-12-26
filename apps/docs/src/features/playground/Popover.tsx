// Popover en el ejemplo interactivo (un fichero por componente: design D4): el contenido es un nodo, que se elige entre
// opciones preparadas.
import { Button, Input } from "@jotis-me/react";
import { Settings01 } from "@untitledui/icons";
import type { Tweak } from "../../lib/playground";

export { Popover as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	trigger: {
		kind: "content",
		options: [
			{
				label: "Botón",
				value: <Button hierarchy="secondary">Compartir</Button>,
				code: '<Button hierarchy="secondary">Compartir</Button>',
				imports: ["Button"],
			},
			{
				label: "Botón de icono",
				value: <Button hierarchy="tertiary" iconOnly={Settings01} label="Ajustes" />,
				code: '<Button hierarchy="tertiary" iconOnly={Settings01} label="Ajustes" />',
				imports: ["Button"],
			},
		],
	},
	children: {
		kind: "content",
		options: [
			{
				label: "Un campo y un botón",
				value: (
					<div className="mt-3 flex flex-col gap-4">
						<Input label="Correo" type="email" placeholder="tu@jotis.me" />
						<Button>Invitar</Button>
					</div>
				),
				code: [
					'<div className="mt-3 flex flex-col gap-4">',
					'\t<Input label="Correo" type="email" placeholder="tu@jotis.me" />',
					"\t<Button>Invitar</Button>",
					"</div>",
				].join("\n"),
				imports: ["Button", "Input"],
			},
			{
				label: "Texto",
				value: "Quien tenga el enlace podrá verlo.",
				code: '"Quien tenga el enlace podrá verlo."',
			},
		],
	},
};
