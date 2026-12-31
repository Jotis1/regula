// What surrounds every page: the header, the side navigation, the search, the index, the footer and the 404.
// What an island uses is plain text, because the page sends it as JSON; `{x}` is filled with `fill`.
export const shell = {
	description: "Las reglas de diseño, los tokens y los componentes de la suite jotis.me.",
	ogAlt: "Regula: «Busca antes de construir», junto a varios componentes.",
	skip: "Saltar al contenido",
	sections: "Secciones",
	breadcrumbs: "Migas de pan",
	theme: { label: "Tema", system: "Sistema", light: "Claro", dark: "Oscuro" },
	/** What the page in the other language shows to come to this one: the link of its header and its notice. */
	otherLang: {
		name: "Español",
		title: "Esta página también está en español",
		description: "Recordaremos lo que elijas.",
		go: "Leerla en español",
		close: "Seguir en inglés",
	},
	search: {
		title: "Buscar en Regula",
		placeholder: "Busca páginas, componentes, tokens o iconos",
		nothing: "Nada por aquí. Prueba con lo que hace (borrar, fecha) en vez de cómo se llama.",
		loading: "Cargando el índice…",
		groups: {
			pages: "Páginas",
			components: "Componentes",
			tokens: "Tokens",
			icons: "Iconos",
			standards: "Normas",
			text: "En el texto",
		},
	},
	/** What the entries of the search say under their name. */
	index: {
		tokens: {
			color: "Color",
			type: "Tipografía",
			spacing: "Espaciado y radios",
			radius: "Espaciado y radios",
			width: "Anchos",
			shadow: "Sombras",
			blur: "Desenfoques",
		},
		icons: {
			icons: "Icono de Untitled UI",
			flags: "Bandera",
			files: "Icono de tipo de archivo",
			payments: "Método de pago",
			cursors: "Cursor",
		},
	},
	docnav: {
		label: "Documentación",
		filter: "Filtrar navegación",
		/** Around the key that opens the search. */
		empty: ["Nada se llama así. Prueba la búsqueda global con ", ", que también mira tokens e iconos."],
	},
	toc: "En esta página",
	propose: "Proponer un cambio",
	pager: { label: "Anterior y siguiente", previous: "Anterior", next: "Siguiente" },
	footer: {
		description:
			"Las reglas de la suite jotis.me, con su código al lado. Esta web está hecha con ellas, así que si algo chirría aquí, chirría en todas partes. Contamos las visitas con Vercel, sin cookies y sin saber quién eres.",
		docs: "Documentación",
		suite: "La suite",
		changes: "Qué ha cambiado",
	},
	notFound: {
		title: "Página no encontrada",
		description: "Esta dirección no lleva a ninguna página de Regula.",
		error: "Error 404",
		heading: "Esta página no existe",
		text: "O se ha mudado con el rediseño, o la dirección tiene una errata. Búscala o vuelve a la portada.",
		home: "Ir a la portada",
	},
};
export type ShellTexts = typeof shell;
