// Puntos de partida del ejemplo interactivo del grupo «navegacion» del catálogo (design D3).

import type { Start } from "../playground";

const CUENTAS = [
	{ value: "arthur", name: "Arthur Dent", email: "arthur@example.com", initials: "AD", status: "online" },
	{ value: "ford", name: "Ford Prefect", email: "ford@example.com", initials: "FP" },
];

const ACCIONES = [
	{ icon: "Plus", label: "Nuevo gasto" },
	{ icon: "Settings02", label: "Ajustes" },
];

export const navegacion: Record<string, Start> = {
	Tabs: {
		props: {
			"aria-label": "Secciones",
			items: [
				{ id: "resumen", label: "Resumen" },
				{ id: "movimientos", label: "Movimientos", count: 12 },
				{ id: "ajustes", label: "Ajustes" },
			],
		},
		rules: [
			{
				when: { orientation: "vertical" },
				disable: ["fullWidth"],
				reason: "En vertical, la lista ya ocupa su columna.",
			},
		],
	},
	Breadcrumbs: {
		props: { items: "Tres pasos" },
		shortcuts: [
			{
				label: "Cambiar de cuenta",
				props: { variant: "account", items: "Cuenta y proyecto", divider: "slash" },
			},
		],
	},
	Pagination: {
		// Its numbers are only seen from 576 px, and `card-advanced` takes two rows in less than this
		wide: 860,
		shortcuts: [
			{
				label: "Tabla con filas por página",
				props: { variant: "card-advanced", pageSizes: [10, 20, 50], defaultPageSize: 20 },
			},
		],
		props: { total: 12, defaultPage: 3 },
		tweaks: {
			total: { kind: "number", min: 1 },
			defaultPage: { kind: "number", min: 1 },
			page: { kind: "hidden" },
			pageSize: { kind: "hidden" },
			pageSizes: {
				kind: "content",
				options: [{ label: "10, 20 y 50", value: [10, 20, 50], code: "[10, 20, 50]" }],
			},
			defaultPageSize: { kind: "choice", values: ["10", "20", "50"], coerce: true },
		},
		rules: [
			{
				when: { variant: ["page-default", "page-minimal", "card-default"] },
				disable: ["align"],
				reason: "Solo con card-minimal, card-advanced y card-button-group.",
			},
			{
				when: { variant: ["card-minimal", "card-button-group"] },
				disable: ["shape"],
				reason: "Este tipo no lleva números sueltos.",
			},
			{
				when: { variant: ["page-default", "page-minimal", "card-default", "card-button-group"] },
				disable: ["pageSizes", "defaultPageSize"],
				reason: "Solo con card-minimal y card-advanced.",
			},
			{
				when: { variant: ["card-minimal", "card-advanced"], pageSizes: null },
				disable: ["defaultPageSize"],
				reason: "Elige antes unos tamaños en pageSizes.",
			},
		],
		groups: [
			{ name: "Lo esencial", props: ["variant", "total", "defaultPage", "shape", "align"] },
			{ name: "Filas por página", props: ["pageSizes", "defaultPageSize"] },
		],
	},
	PaginationDots: {
		props: { total: 5, current: 2, onChange: "Navegable" },
		tweaks: {
			total: { kind: "number", min: 1, max: 12 },
			current: { kind: "number", min: 1 },
			fillMs: { kind: "number", min: 1000, step: 500 },
		},
		rules: [
			{ when: { variant: "dot" }, disable: ["fillMs", "paused"], reason: "Solo con variant line." },
			{
				when: { variant: "line", onChange: null },
				disable: ["fillMs", "paused"],
				reason: "Solo si se puede navegar, con onChange.",
			},
			{
				when: { variant: "line", onChange: true, fillMs: null },
				disable: ["paused"],
				reason: "Solo si avanza sola, con fillMs.",
			},
		],
		shortcuts: [{ label: "Avanza sola", props: { variant: "line", fillMs: 4000 } }],
	},
	Pager: {
		props: { previous: "Color", next: "Tipografía" },
		tweaks: {
			previous: {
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
		tall: true,
		props: { label: "Opciones", items: "Acciones" },
		tweaks: {
			// Names for screen readers, and texts that are only seen while searching or with `onAddAccount`
			triggerLabel: { kind: "hidden" },
			searchPlaceholder: { kind: "hidden" },
			emptyLabel: { kind: "hidden" },
			accountsLabel: { kind: "hidden" },
			addAccountLabel: { kind: "hidden" },
		},
		rules: [
			{
				when: {
					variant: [
						"account-avatar",
						"account-card-xs",
						"account-card-sm",
						"account-card-md",
						"account-breadcrumb",
					],
				},
				disable: ["label", "triggerVariant"],
				set: { accounts: CUENTAS, "aria-label": "Cuenta" },
				reason: "El botón es la cuenta elegida.",
			},
			{
				when: { variant: "account-button" },
				disable: [],
				set: { accounts: CUENTAS },
				reason: "Necesita sus cuentas.",
			},
		],
		groups: [
			{ name: "Lo esencial", props: ["label", "items", "variant", "triggerVariant"] },
			{ name: "Más contenido", props: ["searchable", "header", "footer"] },
		],
		shortcuts: [
			{
				label: "Conectar una app",
				props: {
					label: "Conectar",
					variant: "integrations",
					items: "Integraciones",
					searchable: true,
				},
			},
			{
				label: "Cuenta de la persona",
				props: {
					variant: "account-avatar",
					items: "Grupos con título",
					header: "Persona",
				},
			},
		],
	},
	ContextMenu: {
		props: { items: "Navegador" },
		children: "Pulsa con el botón derecho",
		fill: 260,
	},
	HeaderNav: {
		// Wider than its column of 1280 px: `fullWidth` changes nothing in less
		wide: 1360,
		atTop: true,
		props: {
			variant: "dual-tier",
			brand: "Icono y nombre",
			items: "Con menús",
			search: "Buscador",
			actions: "Avisos",
			account: "Menú de cuenta",
		},
		tweaks: {
			mobileActions: { kind: "choice", values: ["false", "true", "menu"], coerce: true },
			previewItem: { kind: "choice", values: ["Producto"] },
		},
		rules: [
			{
				when: { variant: ["simple", "tabs", "centered", "underline"] },
				disable: ["search"],
				reason: "En escritorio, el buscador solo sale con variant dual-tier.",
			},
			{
				when: { previewItem: null },
				disable: ["menu"],
				reason: "Se nota con un menú abierto: elige «Producto» en previewItem.",
			},
			{ when: { floating: true }, disable: ["fullWidth"], reason: "Flotante, va en su caja." },
			{
				when: { actions: null },
				disable: ["mobileActions"],
				reason: "No hay acciones que llevar al móvil.",
			},
		],
		groups: [
			{ name: "Lo esencial", props: ["variant", "items", "previewItem", "menu"] },
			{ name: "Contenido", props: ["brand", "search", "actions", "account"] },
			{ name: "Aspecto", props: ["floating", "fullWidth"] },
			{ name: "Solo en el móvil", props: ["mobileActions"] },
		],
		shortcuts: [
			{
				label: "Menú con tarjeta destacada",
				props: { items: "Con tarjeta", previewItem: "Producto" },
			},
			{
				label: "Web pública con menú a todo el ancho",
				props: {
					variant: "simple",
					items: "Dos columnas",
					menu: "full-width",
					previewItem: "Producto",
					actions: "Entrar y empezar",
					account: "",
				},
			},
			{
				label: "Web pública flotante",
				props: {
					variant: "simple",
					floating: true,
					actions: "Entrar y empezar",
					account: "",
				},
			},
		],
	},
	CommandMenu: {
		props: {
			open: true,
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
							icon: "File04",
							label: "Iter",
							description: "Cursos y lecciones",
							shortcut: "⌘2",
						},
					],
				},
				{
					label: "Acciones",
					items: ACCIONES,
				},
			],
		},
		tweaks: {
			// Only noticed while writing
			filter: { kind: "hidden" },
			groups: {
				kind: "content",
				options: [
					{
						label: "Solo acciones",
						value: [{ label: "Acciones", items: ACCIONES }],
						code: '[\n\t{\n\t\tlabel: "Acciones",\n\t\titems: [\n\t\t\t{ icon: Plus, label: "Nuevo gasto" },\n\t\t\t{ icon: Settings02, label: "Ajustes" },\n\t\t],\n\t},\n]',
					},
					{ label: "Sin resultados", value: [], code: "[]" },
				],
			},
		},
		tall: true,
		fill: 400,
	},
	SkipLink: {
		children: "Saltar al contenido",
	},
	TreeView: {
		tweaks: { selected: { kind: "hidden" } },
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
	// Con submenú, secciones, pie y cuenta, cada `variant` se ve distinto: `dual-tier` y `slim` abren el panel de Panel.
	SidebarNav: {
		wide: 700,
		tall: true,
		props: {
			brand: "Icono y nombre",
			mark: "Icono de la app",
			search: true,
			items: "Con submenú",
			sections: "General y apps",
			footerItems: "Ajustes",
			account: "Dos cuentas",
			user: "Arthur Dent",
		},
		tweaks: {
			// They follow the width of the window, not that of the example
			responsive: { kind: "hidden" },
			defaultMenuOpen: { kind: "hidden" },
			menuOpen: { kind: "hidden" },
			// It looks the same: it changes whether it needs JavaScript
			disclosure: { kind: "hidden" },
		},
		rules: [
			{
				when: { variant: ["simple", "dual-tier", "slim"] },
				disable: ["sections"],
				reason: "Solo con sections-dividers y sections-subheadings.",
			},
			{
				when: { variant: ["sections-dividers", "sections-subheadings"] },
				disable: ["items"],
				reason: "Con este tipo, los apartados van en sections.",
			},
			{
				when: { variant: ["simple", "dual-tier", "sections-dividers", "sections-subheadings"] },
				disable: ["mark"],
				reason: "Solo con variant slim, donde no cabe el nombre.",
			},
			{
				when: { variant: "slim" },
				disable: ["search", "featured"],
				reason: "No cabe con variant slim.",
			},
			{
				when: { variant: "slim" },
				disable: ["searchShortcut"],
				reason: "Con variant slim solo sale la lupa.",
			},
			{
				when: { onOpenSearch: null },
				disable: ["searchShortcut"],
				reason: "Va dentro del botón de onOpenSearch.",
			},
			{
				when: { account: true },
				disable: ["user"],
				reason: "Si hay account, se ve esa: quítala para usar user.",
			},
		],
		groups: [
			{ name: "Lo esencial", props: ["variant", "items", "sections"] },
			{ name: "Arriba", props: ["brand", "mark", "search", "onOpenSearch", "searchShortcut"] },
			{ name: "Abajo", props: ["featured", "footerItems", "account", "user"] },
		],
		shortcuts: [
			{
				label: "Con el buscador de la app",
				props: { onOpenSearch: "Abre el de la app", searchShortcut: "Ctrl K" },
			},
			{
				label: "Ajustes por secciones",
				props: {
					variant: "sections-subheadings",
					sections: "Ajustes de una cuenta",
					footerItems: "",
				},
			},
		],
	},
	FilterBar: {
		wide: 1120,
		// The example has its own: what is written there, which «Limpiar todo» empties
		tweaks: { searchValue: { kind: "hidden" } },
		// Each type takes some of these, and the rules leave out the rest
		props: {
			segments: "Todo, gastos e ingresos",
			defaultSegment: "todo",
			search: true,
			activeFilters: "Dos filtros",
			dates: "Un periodo",
			fields: "Categoría y estado",
			conditions: "Dos condiciones",
			conditionFields: [
				{ value: "concepto", label: "Concepto" },
				{ value: "categoria", label: "Categoría" },
			],
			conditionOperators: [
				{ value: "es", label: "Es" },
				{ value: "contiene", label: "Contiene" },
			],
		},
		shortcuts: [
			{
				label: "Por fechas",
				props: { variant: "date", extra: "Atajos de fecha", activeFilters: null },
			},
		],
		groups: [
			{
				name: "Lo esencial",
				props: ["variant", "activeFilters", "segments", "search", "searchPlaceholder"],
			},
			{ name: "Piezas de cada tipo", props: ["dates", "extra", "fields", "conditions"] },
		],
		rules: [
			{
				when: { variant: ["simple", "date", "dropdowns", "dropdowns-date", "advanced"] },
				disable: ["segments", "defaultSegment"],
				reason: "Este tipo no lleva vistas.",
			},
			{
				when: { variant: ["tabs-date", "dropdowns", "dropdowns-date", "advanced"] },
				disable: ["search", "searchPlaceholder"],
				reason: "Este tipo no lleva buscador.",
			},
			{
				when: { search: null },
				disable: ["searchPlaceholder"],
				reason: "Es el texto del buscador.",
			},
			{
				when: { variant: ["dropdowns", "dropdowns-date", "advanced"] },
				disable: ["activeFilters"],
				reason: "Aquí los filtros se ven en sus campos.",
			},
			...[null, ["tabs-search", "dropdowns", "advanced"]].map((type) => ({
				when: { variant: type },
				disable: ["dates"],
				reason: "Solo en los tipos con fechas.",
			})),
			{
				when: {
					variant: ["simple", "tabs-date", "dropdowns", "dropdowns-date", "advanced"],
				},
				disable: ["extra"],
				reason: "Solo en «tabs-search» y «date».",
			},
			...[null, ["simple", "tabs-search", "tabs-date", "date", "advanced"]].map((type) => ({
				when: { variant: type },
				disable: ["fields"],
				reason: "Solo en «dropdowns» y «dropdowns-date».",
			})),
			...[null, ["simple", "tabs-search", "tabs-date", "date", "dropdowns", "dropdowns-date"]].map(
				(type) => ({
					when: { variant: type },
					disable: ["conditions", "conditionFields", "conditionOperators"],
					reason: "Solo en «advanced».",
				}),
			),
		],
	},
};
