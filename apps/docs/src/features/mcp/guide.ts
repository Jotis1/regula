// What `/start/mcp/` says about each tool, in Spanish (the tool descriptions the server sends are in English, for the
// agent). The page builds its list from `TOOLS`, so a tool without text here stops the build instead of going missing
// from the guide.
import type { Lang } from "../../lib/i18n";
import { guideIn } from "./contract";
import { areaIds, TOOLS } from "./tools";

const list = (lang: Lang, ids: string[]) =>
	new Intl.ListFormat(lang === "en" ? "en-GB" : "es", { type: "disjunction" }).format(
		ids.map((id) => `\`${id}\``),
	);

export const listStandardsGuide = (ids = areaIds()) =>
	`Las áreas de normas con el ID, el título y si es obligatoria o una recomendación. Sin área es un índice corto. Se puede filtrar por área (${list("es", ids)}). Con un área, \`detail: true\` añade el enunciado y las excepciones de cada norma, y la referencia: tablas, tokens y código.`;

const listStandardsEnglish = () =>
	`The areas of standards with the ID, the title and whether each one is mandatory or a recommendation. Without an area it is a short index. You can filter by area (${list("en", areaIds())}). With an area, \`detail: true\` adds the statement and the exceptions of each standard, and the reference: tables, tokens and code.`;

export const TOOL_GUIDE: Record<string, string> = {
	list_standards: listStandardsGuide(),
	get_standard:
		"Una norma completa por su ID (`GIT-001`): nivel, a qué se aplica, enunciado, porqué, ejemplos y cómo se verifica.",
	list_components:
		"Los componentes agrupados como en la guía, con su descripción. Se puede filtrar por grupo (`acciones`, `formularios`…).",
	get_component:
		"La ficha de un componente por su nombre (`Button`): guía de uso, props con su tipo y su valor por defecto, y los fragmentos de Next.js y Astro. Si el nombre no existe, propone los más parecidos.",
	search_tokens:
		"Busca tokens por nombre o por uso (`text-secondary`). Cada uno trae su valor en claro y oscuro cuando cambia entre temas. Filtra por categoría.",
	search_icons:
		"Busca en las galerías de iconos, banderas, tipos de archivo, pagos y cursores, por nombre (`SearchLg` o `search-lg`) o por título (`España`). Cada resultado trae su `import`.",
	search: "Busca a la vez en normas, componentes, tokens, iconos y guías. Cada resultado dice qué herramienta da su detalle.",
	list_changes:
		'Lo que ha cambiado desde la versión que usa una app (`from: "0.16.2"`), de la más nueva a la más antigua, y qué versiones rompen algo. Con `component`, solo las entradas que lo nombran, y dice cuántas deja fuera.',
	get_guide:
		"Una guía de Empezar en Markdown, con su código. `install` dice cómo se instala Regula en una app nueva de Next.js o de Astro. También las recetas por tipo de página, como `product-home`, cada una con las normas de composición. Sin nombre, la lista de guías y recetas.",
};

/** The list the page shows: one entry per tool, in the order of `tools/list`. */
export function toolTerms(lang: Lang = "es"): { term: string; text: string }[] {
	return TOOLS.map((tool) => {
		const text = TOOL_GUIDE[tool.name];
		if (!text) throw new Error(`Falta el texto de ${tool.name} en src/features/mcp/guide.ts`);
		// The list of areas is written from its data, so it is not in the dictionary
		if (lang === "en" && tool.name === "list_standards")
			return { term: tool.name, text: listStandardsEnglish() };
		return { term: tool.name, text: guideIn(lang, text) };
	});
}
