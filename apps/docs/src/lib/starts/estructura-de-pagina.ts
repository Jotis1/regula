// Puntos de partida del ejemplo interactivo del grupo «estructura-de-pagina» del catálogo (design D3).
import type { Start } from "../playground";

/** The level changes only the tag: its control would seem to do nothing, and a second `<h1>` breaks SEO-004. */
const LEVEL: Start["tweaks"] = { headingLevel: { kind: "hidden" } };

export const estructuraDePagina: Record<string, Start> = {
	Container: {
		props: { as: "main" },
		children: "El contenido de la página, alineado a la misma columna.",
	},
	PageHeader: {
		wide: 1024,
		props: {
			title: "Gastos",
			description: "Controla lo que entra y lo que sale.",
			actions: "Exportar y nuevo gasto",
		},
		tweaks: LEVEL,
	},
	CardHeader: {
		props: { title: "Suscripciones", badge: "12 activas", description: "Pagos recurrentes de este mes." },
		tweaks: LEVEL,
	},
	SectionHeader: {
		wide: 1024,
		props: { title: "Contactos", description: "Personas y empresas con las que tratas." },
		tweaks: LEVEL,
	},
	SectionLabel: {
		props: {
			title: "Equipo",
			help: "Quién puede ver y editar el proyecto.",
			description: "Gestiona quién entra y con qué permisos.",
		},
		tweaks: LEVEL,
	},
	ContentDivider: {
		props: { label: "o continúa con" },
	},
	Disclosure: {
		props: { title: "Iconos", defaultOpen: true },
		children: "icon, iconLeading e iconTrailing.",
	},
	SectionFooter: {
		props: { actions: "Cancelar y guardar" },
	},
	InlineCTA: {
		props: {
			type: "actions",
			title: "Novedades de noviembre",
			description: "Hemos publicado los estados vacíos y las gráficas.",
			actions: "Ahora no y novedades",
		},
		tweaks: LEVEL,
	},
	LinkCard: {
		props: {
			href: "#",
			title: "Regula",
			description: "Gastos e ingresos de un vistazo.",
			preview: "Muestra",
		},
	},
	RegulaLinks: {
		props: {
			link: "MiEnlace",
		},
		children:
			'<Pager prev={{ href: "/gastos", label: "Gastos" }} next={{ href: "/recibos", label: "Recibos" }} />',
	},
	RegulaMessages: {
		props: { messages: { previous: "Previous", next: "Next" }, children: "Pagination" },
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
