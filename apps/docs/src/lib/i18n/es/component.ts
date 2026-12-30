// The page of a component: what the site says around its card, its props and its examples. Only the server paints it.
// A pair of texts goes around a piece with its own style; `code` goes between backticks.
export const component = {
	dark: "Siempre en oscuro",
	importLine: "Importación",
	copy: "Copiar",
	inAstro: "En Astro.",
	island: ["Isla con ", "."],
	noIsland: "Sin isla: se pinta en el servidor.",
	sections: {
		example: "Ejemplo interactivo",
		usage: "Cuándo usarlo",
		avoid: "Evita",
		compositions: "Composiciones",
		props: "Props",
		types: "Tipos",
		code: "Código",
		details: "Detalles y accesibilidad",
		related: "Relacionados",
	},
	/** The section of the interactive example, in the index. */
	exampleShort: "Ejemplo",
	card: {
		uso: "Úsalo así",
		evita: "Evita",
		accesibilidad: "Accesibilidad",
		amplia: "Amplía o difiere de la guía",
	},
	verdict: { do: "Esto sí", dont: "Esto no" },
	compositions: {
		few: "Montadas con componentes de Regula, con su código para copiar. No se exportan del paquete.",
		many: "Los {n} tipos del Figma de {label} ({some}…), hechos con componentes de Regula y con su código para copiar.",
		all: "Ver las {n} composiciones",
		region: "Composición {title}",
		title: "Composiciones de {label}",
		description:
			"Los {n} tipos del Figma de {label}, hechos con componentes de Regula y listos para copiar.",
		intro: "Los {n} tipos del Figma de {label}, hechos solo con componentes de `@jotis-me/react`. No se exportan del paquete: copia el código y cámbialo a tu gusto. Aquí se pintan dentro de su caja; en tu app, ábrelos con `open` y ciérralos con `onClose`.",
		figma: "Tipo del Figma:",
	},
	props: {
		prop: { name: "Prop", required: "obligatoria", of: "Props de {label}" },
		field: { name: "Campo", required: "obligatorio", of: "Campos de {label}" },
		type: "Tipo",
		default: "Por defecto",
		noDefault: "sin valor",
		description: "Descripción",
	},
	table: "Tabla: {head}",
	native: {
		element:
			"Reenvía al `<{element}>` sus atributos: {attributes}, además de los globales de HTML, `aria-*` y los eventos.",
		global: "Reenvía los atributos globales de HTML, `aria-*` y los eventos.",
	},
	types: {
		description: "Lo que va dentro de las props. Se importan de @jotis-me/react.",
		sameProps: ["Las mismas props que ", "."],
		accepts: "Admite",
		or: " o ",
		object: "un objeto con estos campos",
	},
	/** The texts of `CodeSnippet`, whose island does not know the language of the page. */
	snippet: { copy: "Copiar código", copied: "Copiado", code: "código" },
	islandNote: "Isla en Astro.",
	stream: {
		note: [
			"Los componentes de Stream llevan ",
			" en su raíz: en esta web clara se ven igual que en OBS.",
		],
		full: "Ver a tamaño real",
		obs: "En OBS.",
		obsNote:
			"Móntalo en una página de tu app (Astro o Next) y añádela como fuente de navegador con el fondo transparente.",
		standards: "Normas del directo",
		standardsDescription: "Tamaños de Twitch, movimiento, color y texto de lo que sale en un directo.",
	},
	wide: {
		title: "En 21:9",
		text: [
			"Para un monitor ultrapanorámico, ",
			" ensancha el lienzo y el alto sigue en 1080: la rejilla y el pie llegan a los bordes, y el bloque central queda centrado y al mismo tamaño.",
		],
		comment: "3440×1440: lienzo de 2580×1080 a 4/3",
		next: "Próximo directo: jueves, 20:00",
	},
	fullSize: {
		title: "{name} a tamaño real",
		back: "Volver a {name}",
		text: "{name} a tamaño real: {width} × {height} px, sin escalar. Desplázate para verlo entero.",
	},
};
export type ComponentTexts = typeof component;
