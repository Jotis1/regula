// `/components/`: what goes around the cards. The names of the groups are in `nav`.
export const components = {
	title: "Componentes",
	description:
		"Los {total} componentes de @jotis-me/react, agrupados por lo que resuelven, con su descripción.",
	lead: "Los {total} componentes de `@jotis-me/react`, agrupados por lo que resuelven: {app} de aplicación y {stream} de Stream, que van siempre en oscuro.",
	search: { label: "Buscar por nombre o por lo que hace", placeholder: "Prueba con «fecha» o «aviso»" },
	count: { some: "{n} de {total} componentes", none: "Sin resultados" },
	map: { title: "Qué necesitas hacer", description: "{n} grupos. Elige por la tarea y baja al grupo." },
	/** After the number of components of a group, for screen readers. */
	unit: "componentes",
	empty: {
		/** Around what was searched. */
		title: ["Nada con «", "»"],
		description:
			"Ningún componente coincide. Revisa la errata o prueba con lo que hace: «fecha», «tabla», «aviso».",
		clear: "Limpiar búsqueda",
	},
};
export type ComponentsTexts = typeof components;
