// The contract of the MCP server and of the public JSON files (spec mcp-server, «Versión del contrato»): its own
// SemVer, apart from the version of the packages, because agents and programs depend on it. While Regula is in 0.x so is
// the contract, and every change is a minor, even one that removes something. From 1.0.0, adding is a minor, and removing,
// renaming or changing a meaning is a major. From the first beta, what goes away is marked as deprecated in a minor before
// (VER-012). The server announces the version, every JSON carries it in
// `apiVersion`, and `/start/mcp/` shows its history.

import type { Lang } from "../../lib/i18n";
import english from "../../lib/i18n/en/mcp.json" with { type: "json" };
import { said } from "../../lib/i18n/said";

/** The texts of the MCP page in a language. */
export const guideIn = said(english, "src/lib/i18n/en/mcp.json");

export const API_VERSION = "0.17.0";

/**
 * The tools of this version, in the order of `tools/list`. A test compares them with `TOOLS`: a PR that adds or
 * removes a tool has to edit this list too, and whoever reviews it sees whether the version moves as SemVer asks.
 */
export const CONTRACT_TOOLS = [
	"list_standards",
	"get_standard",
	"list_components",
	"get_component",
	"search_tokens",
	"search_icons",
	"search",
	"list_changes",
	"get_guide",
] as const;

/** The public JSON files of this version. */
export const CONTRACT_FILES = [
	"/standards.json",
	"/components.json",
	"/tokens.json",
	"/icons.json",
	"/changes.json",
	"/guides.json",
] as const;

/** Newest first: what each version added, deprecated or removed, in Spanish (`/start/mcp/` shows it). */
export const API_HISTORY: readonly { version: string; date: string; changes: string[] }[] = [
	{
		version: "0.17.0",
		date: "2027-01-01",
		changes: [
			"`list_standards` y `get_standard` dicen en `levels` qué es obligatorio y que de una recomendación uno se puede apartar con un motivo. En el índice sin `area`, el nivel sale como `(recommendation)` u `(optional)`. Los valores de `level` no cambian.",
			"Dejan de estar las recetas por tipo de página, porque todas las páginas salían iguales. `get_guide` con el nombre de una dice dónde está ahora su código. En `/guides.json`, `kind` es siempre `guide`.",
			"Las instrucciones del servidor piden leer las normas de composición antes de componer una página.",
		],
	},
	{
		version: "0.16.0",
		date: "2026-12-31",
		changes: [
			"Las instrucciones del servidor piden leer la guía `update`, con `get_guide`, antes de actualizar Regula en una app. Hay otra guía nueva, `brand`, para poner la marca.",
		],
	},
	{
		version: "0.15.0",
		date: "2026-12-31",
		changes: [
			"Todas las herramientas admiten `lang`: con `en`, los textos y las direcciones salen en inglés, y las búsquedas miran en inglés. Sin él siguen en español.",
			"Los seis JSON están también en inglés, en `/en/standards.json` y compañía.",
		],
	},
	{
		version: "0.14.0",
		date: "2026-12-30",
		changes: [
			"`search` prueba en singular lo que no encuentra tal como se ha escrito: «cards» da `Card`.",
			"`search` pone los otros nombres de un componente por delante de su descripción: con «side panel», el primero es `Slideout`.",
		],
	},
	{
		version: "0.13.0",
		date: "2026-12-30",
		changes: [
			"Una petición lleva como mucho 3 mensajes, no 10. Con más, se rechaza entera y el error dice el límite.",
		],
	},
	{
		version: "0.12.0",
		date: "2026-12-29",
		changes: [
			"`get_standard` con el ID de una norma retirada da la que recoge lo que decía, y lo avisa en `retired`. En `/standards.json`, cada área trae en `retired` sus normas retiradas.",
		],
	},
	{
		version: "0.11.0",
		date: "2026-12-29",
		changes: [
			"`get_guide` y `/guides.json` traen también las recetas por tipo de página, y `kind` dice cuáles lo son. Con cada receta, `get_guide` da las normas de composición.",
			"`search` encuentra las recetas, en el grupo `guides`.",
			"`list_standards` sin `area` es un índice corto: cada norma es una línea, con su ID y su título, y el nivel solo si no es «debe». Dejan de salir ahí la descripción de cada área y la dirección de cada norma, que se saca de la de su área y del ID. Con `area` no cambia.",
			"Las instrucciones del servidor dicen que antes de componer una página se lea su receta o, si no la hay, las normas de composición.",
		],
	},
	{
		version: "0.10.0",
		date: "2026-12-29",
		changes: [
			"Añade `get_guide`: las guías de Empezar, como la de instalación, en Markdown y con su código.",
			"Añade `/guides.json`, con esas mismas guías.",
			"`search` busca también en las guías, en un grupo nuevo, `guides`.",
			"`list_standards` con `detail` trae las excepciones de cada norma, en `exceptions`.",
			"Las instrucciones del servidor dicen que una app nueva empieza por `get_guide` con `install`.",
		],
	},
	{
		version: "0.9.0",
		date: "2026-12-28",
		changes: [
			"`get_component` y `/components.json` traen `types`: los tipos que usan las props, con sus campos y lo que es cada uno.",
		],
	},
	{
		version: "0.8.0",
		date: "2026-12-27",
		changes: [
			"Las búsquedas entienden frases: si nada tiene todas las palabras, sale lo que tiene más. Las de menos de cuatro letras no cuentan.",
			"Entre lo que coincide por su texto, sale antes lo que empieza por lo buscado: «botón» da primero `Button`.",
		],
	},
	{
		version: "0.7.0",
		date: "2026-12-26",
		changes: [
			"Añade `list_changes`: lo que ha cambiado en Regula desde la versión que usa una app, y qué versiones rompen algo.",
			"Añade `/changes.json`, con el historial de versiones de los paquetes.",
			"Las instrucciones del servidor piden mirar los cambios antes de actualizar Regula en una app.",
		],
	},
	{
		version: "0.6.0",
		date: "2026-12-26",
		changes: [
			"Las piezas del directo forman un solo grupo de componentes, `stream`. Desaparecen `stream-alertas`, `stream-escenas`, `stream-overlay` y `stream-canal`. Quedan 13 grupos.",
		],
	},
	{
		version: "0.5.0",
		date: "2026-12-23",
		changes: [
			"Los textos que recibe una herramienta (`query`, `id`, `name`, `area` y `group`) admiten como mucho 200 caracteres.",
			"El área `stream` desaparece: sus cinco normas pasan a `components` como `CMP-010` a `CMP-014` (antes `STM-001` a `STM-005`). Quedan 27 áreas.",
		],
	},
	{
		version: "0.4.0",
		date: "2026-12-22",
		changes: [
			"Las normas de diseño están con las demás, en `list_standards`, `get_standard` y `/standards.json`.",
			"`list_standards` admite `detail`: con un área, añade el enunciado de cada norma y la referencia. En `/standards.json`, la referencia va en `reference`.",
			"Quita `list_foundations`, `get_foundation`, `/foundations.json` y el grupo `foundations` de `search`: su contenido está en las normas.",
			"La versión del contrato pasa a 0.x, como Regula. Las que se anunciaron como 1.0.0, 1.1.0 y 1.2.0 son ahora la 0.1.0, la 0.2.0 y la 0.3.0.",
		],
	},
	{
		version: "0.3.0",
		date: "2026-12-21",
		changes: [
			"El servidor manda `instructions` al conectarse: antes de crear un componente, buscar en Regula con `search` o `list_components`.",
			"La descripción de `list_standards` nombra todas las áreas de normas, sacadas de la misma lista que la guía.",
		],
	},
	{
		version: "0.2.0",
		date: "2026-11-20",
		changes: [
			"Añade `list_foundations` y `get_foundation`, y `/foundations.json` con los fundamentos de diseño.",
			"`search` busca también en los fundamentos, en un grupo nuevo, `foundations`.",
			"Cada JSON lleva la versión del contrato en `apiVersion`, y el servidor se anuncia con ella.",
		],
	},
	{
		version: "0.1.0",
		date: "2026-11-16",
		changes: [
			"Siete herramientas: `list_standards`, `get_standard`, `list_components`, `get_component`, `search_tokens`, `search_icons` y `search`.",
			"Cuatro JSON: `/standards.json`, `/components.json`, `/tokens.json` y `/icons.json`.",
		],
	},
];

/** A public JSON as it is published: the version of the contract next to the version of Regula it documents. */
export function published<T extends { version: string }>({ version, ...rest }: T) {
	return { version, apiVersion: API_VERSION, ...rest };
}

const DATE: Intl.DateTimeFormatOptions = {
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone: "UTC",
};

/** The history as the page lists it: one entry per version, with its date and its changes in one text. */
export function historyTerms(lang: Lang = "es"): { term: string; text: string }[] {
	const date = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "es-ES", DATE);
	return API_HISTORY.map((entry) => ({
		term: entry.version,
		text: `${date.format(new Date(entry.date))}. ${entry.changes.map((c) => guideIn(lang, c)).join(" ")}`,
	}));
}
