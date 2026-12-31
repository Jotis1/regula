// The token tables, the colour explorer and the contrast table of the standards pages.
export const tokens = {
	/** The sentence that shows each type style. */
	sample: "Gasto de octubre",
	copy: "Copiar {name}",
	heads: {
		token: "Token",
		style: "Estilo",
		size: "Tamaño",
		use: "Uso",
		value: "Valor",
		utility: "Utilidad",
		sample: "Muestra",
	},
	sections: {
		spacing: "Escala de espaciado",
		radius: "Radios",
		width: "Anchos",
		shadow: "Sombras",
		blur: "Desenfoques",
	},
	families: {
		text: "Texto",
		bg: "Fondos",
		border: "Bordes",
		fg: "Iconos",
		utility: "Utility",
		alpha: "Alfa",
		comp: "Componentes",
	},
	explorer: {
		name: "Token, valores y utilidad",
		usage: "Cuándo se usa",
		contrast: "Contraste:",
		light: "{ratio} en claro",
		dark: "{ratio} en oscuro",
		low: "(bajo)",
		filter: "Filtrar tokens",
		placeholder: "Nombre, valor o uso",
		family: "Familia",
		copy: "Pulsa la utilidad para copiarla.",
		/** What is announced when filtering: `{family}`, `{shown}`, `{total}` and `{term}`. */
		status: {
			one: "1 token de {family}",
			all: "{total} tokens de {family}",
			none: "Ningún token de {family} con «{term}»",
			some: "{shown} de {total} tokens de {family} con «{term}»",
			someOfOne: "{shown} de 1 token de {family} con «{term}»",
		},
		empty: {
			title: ["Nada con «", "»"],
			text: [
				"Ningún token de ",
				" coincide. Prueba con otro nombre, valor o uso, o mira en otra familia.",
			],
			clear: "Limpiar búsqueda",
		},
		measured: [
			"Contraste calculado sobre bg-primary de cada tema (los ",
			", sobre bg-brand-section), con los valores de @jotis-me/tokens.",
		],
	},
	exceptions: {
		label: "Tokens por debajo del contraste recomendado y cómo usarlos",
		light: "Claro",
		dark: "Oscuro",
		how: "Cómo se usa",
		white: "con texto blanco",
		over: "sobre {on}",
		/** One line of the reference as text. */
		line: "{light} en claro, {dark} en oscuro",
	},
	reference: {
		colors: "Los tokens de color están en `search_tokens`, categoría `color`.",
		section: "Los tokens de esta sección están en `search_tokens`, categoría `{category}`.",
	},
};
export type TokensTexts = typeof tokens;
export type TokenStatusTexts = TokensTexts["explorer"]["status"];
