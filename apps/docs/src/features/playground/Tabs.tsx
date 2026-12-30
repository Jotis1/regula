// Tabs in the interactive example (one file per component: design D4). `children` is a function and does not cross from
// Astro: here it is chosen as a prepared value.
import { Tabs, type TabsProps } from "@jotis-me/react";
import { prepared, type Tweak } from "../../lib/playground";

// Other tabs start again on the first one: the chosen one may not be there
export function Component(props: TabsProps) {
	return <Tabs key={props.items.map((tab) => tab.id).join()} {...props} />;
}

export const tweaks: Record<string, Tweak> = {
	items: {
		kind: "content",
		options: [
			prepared("Solo texto", [
				{ id: "dia", label: "Día" },
				{ id: "semana", label: "Semana" },
				{ id: "mes", label: "Mes" },
				{ id: "ano", label: "Año" },
			]),
			// With `href` in all of them, the tabs become a navigation of links
			prepared("Enlaces a anclas", [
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
