import type { StandardsTexts } from "../es/standards";

export const standards: StandardsTexts = {
	title: "Standards",
	description:
		"The standards of the jotis.me suite, for code and design, with their reasons, their examples and how they are checked.",
	intro: (total) =>
		`How things are designed and built in the jotis.me suite, for people and for agents. ${total} standards, each with its reason, an example that follows it, one that does not, and how it is checked.`,
	areaTitle: (area) => `${area} - Standards`,
	retired: {
		title: "Retired standards",
		description: "What they said is now in another standard.",
		since: (id, version) => `${id}, retired in ${version}:`,
		see: (id) => `see ${id}`,
	},
	why: "Why.",
	exceptions: "Exceptions.",
	checked: "How it is checked.",
	level: { must: "Must", should: "Should", may: "May" },
	appliesTo: { all: "All projects", app: "Apps", package: "Published packages" },
	verify: { biome: "Biome", ci: "CI", test: "Test", review: "Review" },
	do: "Do",
	dont: "Don't",
};
