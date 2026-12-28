// Tabs en el ejemplo interactivo (un fichero por componente: design D4). `children` es una función y no cruza de Astro: aquí
// se elige como valor preparado.
import { Tabs, type TabsProps } from "@jotis-me/react";
import { type ContentOption, codeOfValue, type Tweak } from "../../lib/playground";

// Other tabs start again on the first one: the chosen one may not be there
export function Component(props: TabsProps) {
	return <Tabs key={props.items.map((tab) => tab.id).join()} {...props} />;
}

const option = (label: string, value: object[]): ContentOption => ({
	label,
	value,
	code: codeOfValue(value),
});

export const tweaks: Record<string, Tweak> = {
	items: {
		kind: "content",
		options: [
			option("Solo texto", [
				{ id: "dia", label: "Día" },
				{ id: "semana", label: "Semana" },
				{ id: "mes", label: "Mes" },
				{ id: "ano", label: "Año" },
			]),
			// Con `href` en todos, las pestañas pasan a ser una navegación de enlaces
			option("Enlaces a anclas", [
				{ id: "resumen", label: "Resumen", href: "#resumen" },
				{ id: "movimientos", label: "Movimientos", count: 12, href: "#movimientos" },
			]),
		],
	},
	children: {
		kind: "content",
		options: [
			{
				label: "Contenido de cada pestaña",
				value: (id: string) => <p className="m-0 text-sm text-tertiary">Contenido de «{id}»</p>,
				code: "{(id) => <p>Contenido de «{id}»</p>}",
			},
		],
	},
};
