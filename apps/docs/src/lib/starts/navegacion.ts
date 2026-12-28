// Puntos de partida del ejemplo interactivo del grupo «navegacion» del catálogo (design D3).

import type { Start } from "../playground";

const CUENTAS = [
	{ value: "arthur", name: "Arthur Dent", email: "arthur@example.com", initials: "AD", status: "online" },
	{ value: "ford", name: "Ford Prefect", email: "ford@example.com", initials: "FP" },
];

const NAVEGADOR = [
	{ icon: "ArrowLeft", label: "Atrás" },
	{ icon: "RefreshCw01", label: "Recargar", shortcut: "⌘R" },
	{ divider: true },
	{ icon: "Edit02", label: "Editar página" },
	{ icon: "Star01", label: "Añadir a favoritos" },
];
const EDICION = [
	{ label: "Cortar", shortcut: "⌘X" },
	{ label: "Copiar", shortcut: "⌘C" },
	{ label: "Pegar", shortcut: "⌘V" },
	{ divider: true },
	{ icon: "Trash01", label: "Eliminar", danger: true },
];

export const navegacion: Record<string, Start> = {
	Tabs: {
		props: {
			"aria-label": "Secciones",
			items: [
				{ id: "resumen", label: "Resumen" },
				{ id: "movimientos", label: "Movimientos", count: 12 },
			],
		},
		tweaks: {
			// Con `href` en todos, las pestañas pasan a ser una navegación de enlaces
			items: {
				kind: "content",
				options: [
					{
						label: "Enlaces a anclas",
						value: [
							{ id: "resumen", label: "Resumen", href: "#resumen" },
							{ id: "movimientos", label: "Movimientos", count: 12, href: "#movimientos" },
						],
						code: '[{ id: "resumen", label: "Resumen", href: "#resumen" }, { id: "movimientos", label: "Movimientos", count: 12, href: "#movimientos" }]',
					},
				],
			},
		},
	},
	Breadcrumbs: {
		props: {
			items: [
				{ label: "Inicio", href: "#", icon: "HomeLine" },
				{ label: "Gastos", href: "#" },
				{ label: "Octubre" },
			],
		},
	},
	Pagination: {
		shortcuts: [
			{
				label: "Tarjeta avanzada",
				props: { type: "card-advanced", pageSizes: [10, 20, 50], defaultPageSize: 10 },
			},
			{ label: "Redonda", props: { type: "page-default", shape: "circle" } },
		],
		props: { total: 12, defaultPage: 3 },
	},
	PaginationDots: {
		props: { total: 5, current: 2, onChange: "Navegable" },
		// The types of the Figma file, and the one that is only ours
		shortcuts: [{ label: "Avanza sola", props: { variant: "line", fillMs: 4000 } }],
	},
	Pager: {
		props: { prev: "Color", next: "Tipografía" },
		tweaks: {
			prev: {
				kind: "content",
				options: [
					{
						label: "Color",
						value: { href: "#", label: "Color" },
						code: '{ href: "#", label: "Color" }',
					},
					{
						label: "Contenido y tono",
						value: { href: "#", label: "Contenido y tono" },
						code: '{ href: "#", label: "Contenido y tono" }',
					},
				],
			},
			next: {
				kind: "content",
				options: [
					{
						label: "Tipografía",
						value: { href: "#", label: "Tipografía" },
						code: '{ href: "#", label: "Tipografía" }',
					},
					{
						label: "Espaciado",
						value: { href: "#", label: "Espaciado" },
						code: '{ href: "#", label: "Espaciado" }',
					},
				],
			},
		},
	},
	Dropdown: {
		props: {
			label: "Opciones",
			accounts: CUENTAS,
			items: [
				{ icon: "Edit02", label: "Editar", shortcut: "⌘E" },
				{ icon: "Copy01", label: "Duplicar", shortcut: "⌘D" },
				{ divider: true },
				{ icon: "Trash01", label: "Eliminar", danger: true },
			],
		},
	},
	ContextMenu: {
		props: { defaultOpen: true, items: "Navegador" },
		children: "Pulsa con el botón derecho",
		fill: 260,
		tweaks: {
			items: {
				kind: "content",
				options: [
					{ label: "Navegador", value: NAVEGADOR, code: JSON.stringify(NAVEGADOR) },
					{ label: "Edición", value: EDICION, code: JSON.stringify(EDICION) },
				],
			},
		},
	},
	HeaderNav: {
		shortcuts: [
			{ label: "Con menús", props: { items: "Con menús", previewItem: "Producto" } },
			{ label: "Con tarjeta destacada", props: { items: "Con tarjeta", previewItem: "Producto" } },
			{ label: "Con pie", props: { items: "Con pie", previewItem: "Producto" } },
			{ label: "Dos columnas", props: { items: "Dos columnas", previewItem: "Producto" } },
			{
				label: "Menús a todo el ancho",
				props: { items: "Dos columnas", menu: "full-width", previewItem: "Producto" },
			},
			{ label: "Flotante", props: { items: "Con menús", floating: true, previewItem: "Producto" } },
		],
		wide: 1280,
		props: {
			items: [
				{ label: "Inicio", href: "#" },
				{
					label: "Panel",
					href: "#",
					current: true,
					children: [
						{ label: "Resumen", href: "#", current: true },
						{ label: "Avisos", href: "#", badge: 2 },
						{ label: "Analítica", href: "#" },
					],
				},
				{ label: "Proyectos", href: "#" },
				{ label: "Tareas", href: "#", badge: 8 },
			],
		},
	},
	CommandMenu: {
		props: {
			open: true,
			contained: true,
			autoFocus: false,
			groups: [
				{
					label: "Apps",
					items: [
						{
							icon: "Palette",
							label: "Regula",
							description: "Sistema de diseño",
							shortcut: "⌘1",
						},
						{
							icon: "BookOpen01",
							label: "Iter",
							description: "Cursos y lecciones",
							shortcut: "⌘2",
						},
					],
				},
				{
					label: "Acciones",
					items: [
						{ icon: "Plus", label: "Nuevo gasto" },
						{ icon: "Settings02", label: "Ajustes" },
					],
				},
			],
		},
		fill: 400,
	},
	SkipLink: {
		props: { className: "static" },
		children: "Saltar al contenido",
	},
	TreeView: {
		props: {
			defaultOpen: ["notas", "trabajo"],
			defaultSelected: "roadmap",
			onMove: "Mover con el asa",
			items: [
				{
					id: "notas",
					label: "Notas",
					children: [
						{
							id: "trabajo",
							label: "Trabajo",
							children: [
								{ id: "roadmap", label: "Hoja de ruta.pdf", meta: "4 KB" },
								{ id: "gastos", label: "Gastos.xlsx", meta: "12 KB" },
							],
						},
						{ id: "foto", label: "Portada.png", meta: "840 KB" },
						{ id: "leeme", label: "LEEME.md", meta: "2 KB" },
					],
				},
				{
					id: "archivo",
					label: "Archivo",
					children: [{ id: "copia", label: "Copia.zip", meta: "3 MB" }],
				},
			],
		},
	},
	// La marca (el icono de Regula) la pone `src/features/playground/SidebarNav.tsx`: los nodos no cruzan a la isla.
	// Con submenú, secciones, pie y cuenta, cada `type` se ve distinto: `dual-tier` y `slim` abren el panel de Panel.
	SidebarNav: {
		tall: true,
		props: {
			search: true,
			items: [
				{ icon: "HomeLine", label: "Inicio", href: "#" },
				{
					icon: "BarChart01",
					label: "Panel",
					defaultOpen: true,
					children: [
						{ icon: "Eye", label: "Resumen", href: "#", active: true },
						{ icon: "Bell01", label: "Avisos", href: "#", badge: 10 },
						{ icon: "Star01", label: "Guardados", href: "#" },
						{ icon: "Clock", label: "Programados", href: "#" },
					],
				},
				{ icon: "File04", label: "Ornatus", href: "#", badge: 3 },
				{ icon: "Users01", label: "Equipo", href: "#" },
			],
			sections: [
				{
					title: "General",
					items: [
						{ icon: "HomeLine", label: "Inicio", href: "#" },
						{ icon: "BarChart01", label: "Panel", href: "#", active: true },
					],
				},
				{
					title: "Apps",
					items: [
						{ icon: "File04", label: "Ornatus", href: "#", badge: 3 },
						{
							icon: "Folder",
							label: "Carpetas",
							defaultOpen: true,
							children: [
								{ label: "Recientes", href: "#", badge: 8 },
								{ label: "Compartidas", href: "#", badge: 4 },
							],
						},
					],
				},
			],
			footerItems: [{ icon: "Settings02", label: "Ajustes", href: "#" }],
			account: {
				items: [{ icon: "User01", label: "Ver perfil" }],
				accounts: [
					{
						value: "arthur",
						name: "Arthur Dent",
						email: "arthur@example.com",
						initials: "AD",
						status: "online",
					},
					{ value: "ford", name: "Ford Prefect", email: "ford@example.com", initials: "FP" },
				],
			},
		},
		fill: 760,
	},
	FilterBar: {
		wide: 1120,
		props: {
			type: "simple",
			segments: [
				{ value: "todo", label: "Todo" },
				{ value: "gastos", label: "Gastos" },
			],
			defaultSegment: "todo",
		},
	},
};
