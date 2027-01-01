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
	level: { must: "Mandatory", should: "Recommendation", may: "Optional" },
	levels: {
		title: "Mandatory or a recommendation",
		must: "It always applies. If it allows an exception, the standard itself says so.",
		should: "It is what we would do, and why. You can do something else if you have a reason and take care of what the standard says.",
		may: "Doing it is fine, and so is not doing it.",
	},
	writing: {
		title: "How a standard is written",
		items: [
			{
				term: "Mandatory, only if needed",
				text: "A design standard is mandatory only if skipping it leaves somebody out, opens a security hole, loses data or makes an app of the suite hard to recognise. If the worst that can happen is that it looks bad, it is a recommendation.",
			},
			{
				term: "A recommendation says",
				text: "What we recommend, why, and what to take care of if you do something else. If it only says no, the alternative is missing.",
			},
			{
				term: "If it mixes both",
				text: 'What always applies goes apart, after "Always:".',
			},
		],
	},
	appliesTo: { all: "All projects", app: "Apps", package: "Published packages" },
	verify: { biome: "Biome", ci: "CI", test: "Test", review: "Review" },
	do: "Do",
	dont: "Don't",
};
