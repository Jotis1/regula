// ContentDivider en el ejemplo interactivo (un fichero por componente: design D4): lo del centro es un nodo, que se elige entre
// opciones preparadas.
import { Button, ButtonGroup } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { ContentDivider as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	actions: {
		kind: "content",
		options: [
			{
				label: "Cargar más",
				value: (
					<Button hierarchy="secondary" size="sm">
						Cargar más
					</Button>
				),
				code: '<Button hierarchy="secondary" size="sm">Cargar más</Button>',
				imports: ["Button"],
			},
			{
				label: "Grupo de botones",
				value: (
					<ButtonGroup
						aria-label="Filtro"
						items={[
							{ value: "todos", label: "Todos" },
							{ value: "activos", label: "Activos" },
						]}
					/>
				),
				code: [
					"<ButtonGroup",
					'\taria-label="Filtro"',
					'\titems={[{ value: "todos", label: "Todos" }, { value: "activos", label: "Activos" }]}',
					"/>",
				].join("\n"),
				imports: ["ButtonGroup"],
			},
		],
	},
};
