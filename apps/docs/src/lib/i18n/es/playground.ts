// The interactive example of a component. It is an island: plain text only, that the page sends it as JSON.
export const playground = {
	loading: "Montando el ejemplo",
	shortcuts: "Atajos",
	shortcutsPlaceholder: "Empezar desde un atajo",
	changes: { none: "Sin cambios", one: "1 cambio", other: "{n} cambios" },
	groupChanges: { one: "1 cambiada", other: "{n} cambiadas" },
	props: { one: "1 prop", other: "{n} props" },
	reset: "Restablecer",
	resetAll: "Restablecer todo",
	resetProp: "Restablecer {prop}",
	changed: "Cambiado",
	changedList: "Cambiado:",
	unchanged: "Todo como viene de fábrica. Toca algo, que para eso está.",
	removeChange: "Quitar el cambio de {prop}",
	/** A changed prop that was left without a value. */
	without: "sin {prop}",
	/** Why a control is off: the reason starts in lower case. */
	notApplicable: "No aplica: {reason}",
	/** Removes an optional icon or content. */
	none: "Ninguno",
	/** Leaves out a choice that the component does not need. */
	unset: "Sin valor",
	noText: "Sin texto",
	/** The prepared content of `error`, and the option with the value that a content prop starts with. */
	error: { label: "Con error", value: "Revisa este campo." },
	default: "Por defecto",
	/** The only group of a component without groups, and the name of the panel. */
	controls: "Propiedades",
	/** The group of the controls that no group names. */
	moreProps: "Más props",
	filter: "Filtrar propiedades",
	filterPlaceholder: "Filtrar las {n} props",
	nothing: "Ninguna prop lleva «{query}» en el nombre.",
	clearFilter: "Limpiar filtro",
	preview: "Vista previa",
	expanded: "Ejemplo de {name} ampliado",
	expand: "Ampliar",
	reduce: "Reducir",
	showControls: "Mostrar controles",
	hideControls: "Ocultar controles",
	view: { label: "Tamaño de la vista previa", desktop: "Escritorio", mobile: "Móvil" },
	scale: {
		expand: "Lo ves al {percent} %. Amplíalo para verlo a su tamaño.",
		hide: "Lo ves al {percent} %. Oculta los controles para verlo más grande.",
		narrow: "Lo ves al {percent} %: tu pantalla es más estrecha que el componente.",
	},
	copy: "Copiar código",
	copied: "Copiado",
	copyFailed: "No se ha podido copiar. Selecciona el código y cópialo a mano.",
	icons: {
		label: "Elegir un icono",
		search: "Buscar un icono",
		placeholder: "Buscar en inglés: arrow, youtube",
		failed: "No se han podido cargar los demás. Cierra y vuelve a abrir.",
		loading: "Cargando los demás…",
		nothing: "Ningún icono con ese nombre.",
		some: "{n} de {total}. Escribe para ver más.",
		results: { one: "1 resultado", other: "{n} resultados" },
		remove: "Quitar",
	},
};
export type PlaygroundTexts = typeof playground;
