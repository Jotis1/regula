// SectionHeader en el ejemplo interactivo (un fichero por componente: design D4): las acciones, el buscador y las
// pestañas son nodos, que se eligen entre opciones preparadas.
import { Button, ButtonGroup, Input, Tabs } from "@jotis-me/react";
import { DotsVertical, Plus, SearchLg } from "@untitledui/icons";
import type { Tweak } from "../../lib/playground";

export { SectionHeader as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	buttonGroup: {
		kind: "content",
		options: [
			{
				label: "Periodos",
				value: (
					<ButtonGroup
						aria-label="Periodo"
						items={[
							{ value: "semana", label: "Semana" },
							{ value: "mes", label: "Mes" },
							{ value: "ano", label: "Año" },
						]}
					/>
				),
				code: [
					"<ButtonGroup",
					'\taria-label="Periodo"',
					"\titems={[",
					'\t\t{ value: "semana", label: "Semana" },',
					'\t\t{ value: "mes", label: "Mes" },',
					'\t\t{ value: "ano", label: "Año" },',
					"\t]}",
					"/>",
				].join("\n"),
				imports: ["ButtonGroup"],
			},
		],
	},
	menu: {
		kind: "content",
		options: [
			{
				label: "Botón de tres puntos",
				value: <Button hierarchy="tertiary" iconOnly={DotsVertical} label="Más opciones" />,
				code: '<Button hierarchy="tertiary" iconOnly={DotsVertical} label="Más opciones" />',
				imports: { "@jotis-me/react": ["Button"], "@untitledui/icons": ["DotsVertical"] },
			},
		],
	},
	actions: {
		kind: "content",
		options: [
			{
				label: "Importar y añadir",
				value: (
					<>
						<Button hierarchy="secondary">Importar</Button>
						<Button iconLeading={Plus}>Añadir</Button>
					</>
				),
				code: [
					"<>",
					'\t<Button hierarchy="secondary">Importar</Button>',
					"\t<Button iconLeading={Plus}>Añadir</Button>",
					"</>",
				].join("\n"),
				imports: { "@jotis-me/react": ["Button"], "@untitledui/icons": ["Plus"] },
			},
		],
	},
	search: {
		kind: "content",
		options: [
			{
				label: "Buscador",
				value: <Input aria-label="Buscar" placeholder="Buscar" icon={SearchLg} />,
				code: '<Input aria-label="Buscar" placeholder="Buscar" icon={SearchLg} />',
				imports: { "@jotis-me/react": ["Input"], "@untitledui/icons": ["SearchLg"] },
			},
		],
	},
	tabs: {
		kind: "content",
		options: [
			{
				label: "Pestañas",
				value: (
					<Tabs
						aria-label="Vista"
						items={[
							{ id: "todos", label: "Todos" },
							{ id: "activos", label: "Activos" },
						]}
					/>
				),
				code: '<Tabs aria-label="Vista" items={[{ id: "todos", label: "Todos" }, { id: "activos", label: "Activos" }]} />',
				imports: ["Tabs"],
			},
		],
	},
};
