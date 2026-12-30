// The pages of the standards: their index, an area, a rule and the tables of tokens.
export const standards = {
	title: "Normas",
	description:
		"Las normas de la suite jotis.me, de código y de diseño, con su porqué, sus ejemplos y cómo se comprueban.",
	intro: (total: number) =>
		`Cómo se diseña y se construye en la suite jotis.me, para personas y para agentes. ${total} normas, cada una con su porqué, un ejemplo que la cumple, otro que no, y cómo se comprueba.`,
	/** Title of the tab of an area. */
	areaTitle: (area: string) => `${area} - Normas`,
	retired: {
		title: "Normas retiradas",
		description: "Lo que decían está ahora en otra norma.",
		since: (id: string, version: string) => `${id}, retirada en la ${version}:`,
		see: (id: string) => `ver ${id}`,
	},
	why: "Por qué.",
	exceptions: "Excepciones.",
	checked: "Cómo se verifica.",
	level: { must: "Debe", should: "Debería", may: "Puede" },
	appliesTo: { all: "Todos los proyectos", app: "Apps", package: "Paquetes publicados" },
	verify: { biome: "Biome", ci: "CI", test: "Test", review: "Revisión" },
	do: "Esto sí",
	dont: "Esto no",
};
export type StandardsTexts = typeof standards;
