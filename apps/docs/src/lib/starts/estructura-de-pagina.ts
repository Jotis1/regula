// Puntos de partida del ejemplo interactivo del grupo «estructura-de-pagina» del catálogo (design D3).
import type { Start } from "../playground";

export const estructuraDePagina: Record<string, Start> = {
	Container: {
		props: { as: "main" },
		children: "El contenido de la página, alineado a la misma columna.",
		wide: true,
	},
	PageHeader: {
		props: {
			title: "Gastos",
			description: "Controla lo que entra y lo que sale.",
			actions: "Exportar y nuevo gasto",
		},
		wide: true,
		// The example always paints an `<h2>` (its page has the `<h1>`): the control would not change anything
		tweaks: { headingLevel: { kind: "hidden" } },
	},
	CardHeader: {
		props: { title: "Suscripciones", badge: "12 activas", description: "Pagos recurrentes de este mes." },
		wide: true,
	},
	SectionHeader: {
		props: { title: "Contactos", description: "Personas y empresas con las que tratas." },
		wide: true,
	},
	SectionLabel: {
		props: {
			title: "Equipo",
			help: "Quién puede ver y editar el proyecto.",
			description: "Gestiona quién entra y con qué permisos.",
		},
	},
	ContentDivider: {
		props: { label: "o continúa con" },
		wide: true,
	},
	Disclosure: {
		props: { title: "Iconos", defaultOpen: true },
		children: "icon, iconLeading e iconTrailing.",
		wide: true,
	},
	SectionFooter: {
		props: { actions: "Cancelar y guardar" },
		wide: true,
	},
	InlineCTA: {
		props: {
			type: "actions",
			title: "Novedades de noviembre",
			description: "Hemos publicado los estados vacíos y las gráficas.",
			actions: "Ahora no y novedades",
		},
		wide: true,
	},
	LinkCard: {
		props: {
			href: "#",
			title: "Pecunia",
			description: "Gastos e ingresos de un vistazo.",
			preview: "Muestra",
		},
	},
	RegulaMessages: {
		props: { messages: { previous: "Previous", next: "Next" }, children: "Pagination" },
		wide: true,
		tweaks: {
			messages: {
				kind: "content",
				options: [
					{
						label: "Inglés",
						value: { previous: "Previous", next: "Next" },
						code: '{ previous: "Previous", next: "Next" }',
					},
					{
						label: "Portugués",
						value: { previous: "Anterior", next: "Seguinte" },
						code: '{ previous: "Anterior", next: "Seguinte" }',
					},
					{
						label: "Solo una palabra",
						value: { next: "Continuar" },
						code: '{ next: "Continuar" }',
					},
				],
			},
			// The module of the example paints the component by its name (src/features/playground)
			children: {
				kind: "content",
				options: [
					{
						label: "Pagination",
						value: "Pagination",
						code: '<Pagination type="page-default" total={3} />',
						imports: ["Pagination"],
					},
				],
			},
		},
	},
};
