// PageHeader en el ejemplo interactivo (un fichero por componente: design D4): las acciones y el avatar son nodos, que
// se eligen entre opciones preparadas. The title is an `<h2>` here: the page of the guide already has its `<h1>`
// (SEO-004). The code of the example does not show it: in an app, the header keeps its `<h1>`.
import { Avatar, Button, PageHeader, type PageHeaderProps, Tabs } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export function Component(props: PageHeaderProps) {
	return <PageHeader headingLevel={2} {...props} />;
}

export const tweaks: Record<string, Tweak> = {
	banner: {
		kind: "content",
		options: [{ label: "Degradado de marca", value: true, code: "true" }],
	},
	children: {
		kind: "content",
		options: [
			{
				label: "Pestañas",
				value: (
					<Tabs
						aria-label="Vista"
						items={[
							{ id: "todos", label: "Todos" },
							{ id: "pendientes", label: "Pendientes", count: 4 },
						]}
					/>
				),
				code: [
					"<Tabs",
					'\taria-label="Vista"',
					'\titems={[{ id: "todos", label: "Todos" }, { id: "pendientes", label: "Pendientes", count: 4 }]}',
					"/>",
				].join("\n"),
				imports: ["Tabs"],
			},
		],
	},
	actions: {
		kind: "content",
		options: [
			{
				label: "Exportar y nuevo gasto",
				value: (
					<>
						<Button hierarchy="secondary">Exportar</Button>
						<Button>Nuevo gasto</Button>
					</>
				),
				code: [
					"<>",
					'\t<Button hierarchy="secondary">Exportar</Button>',
					"\t<Button>Nuevo gasto</Button>",
					"</>",
				].join("\n"),
				imports: ["Button"],
			},
			{
				label: "Solo nuevo gasto",
				value: <Button>Nuevo gasto</Button>,
				code: "<Button>Nuevo gasto</Button>",
				imports: ["Button"],
			},
		],
	},
	avatar: {
		kind: "content",
		options: [
			{
				label: "Avatar",
				value: <Avatar size="2xl" initials="AD" alt="Arthur Dent" />,
				code: '<Avatar size="2xl" initials="AD" alt="Arthur Dent" />',
				imports: ["Avatar"],
			},
		],
	},
};
