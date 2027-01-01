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
	level: { must: "Obligatoria", should: "Recomendación", may: "Opcional" },
	levels: {
		title: "Obligatoria o recomendación",
		must: "Se cumple siempre. Si admite una excepción, lo dice la propia norma.",
		should: "Es lo que haríamos nosotros, y por qué. Puedes hacer otra cosa si tienes un motivo y cuidas lo que dice la norma.",
		may: "Hacerlo está bien, y no hacerlo también.",
	},
	writing: {
		title: "Cómo se escribe una norma",
		items: [
			{
				term: "Obligatoria, lo justo",
				text: "Una norma de diseño es obligatoria solo si saltársela deja a alguien fuera, abre un agujero de seguridad, pierde datos o hace que no se reconozca una app de la suite. Si lo peor que puede pasar es que quede mal, es una recomendación.",
			},
			{
				term: "Una recomendación dice",
				text: "Qué recomendamos, por qué, y qué cuidar si haces otra cosa. Si solo dice que no, le falta la alternativa.",
			},
			{
				term: "Si mezcla las dos",
				text: "Lo que se cumple siempre va aparte, detrás de «Siempre:».",
			},
		],
	},
	appliesTo: { all: "Todos los proyectos", app: "Apps", package: "Paquetes publicados" },
	verify: { biome: "Biome", ci: "CI", test: "Test", review: "Revisión" },
	do: "Esto sí",
	dont: "Esto no",
};
export type StandardsTexts = typeof standards;
