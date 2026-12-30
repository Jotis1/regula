import type { ShellTexts } from "../es/shell";

export const shell: ShellTexts = {
	description: "The design rules, tokens and components of the jotis.me suite.",
	ogAlt: "Regula: “Search before you build”, next to several components.",
	skip: "Skip to content",
	sections: "Sections",
	breadcrumbs: "Breadcrumbs",
	theme: { label: "Theme", system: "System", light: "Light", dark: "Dark" },
	search: {
		title: "Search Regula",
		placeholder: "Search pages, components, tokens or icons",
		nothing: "Nothing here. Try what it does (delete, date) instead of what it is called.",
		loading: "Loading the index…",
		groups: {
			pages: "Pages",
			components: "Components",
			tokens: "Tokens",
			icons: "Icons",
			standards: "Standards",
			text: "In the text",
		},
	},
	docnav: {
		label: "Documentation",
		filter: "Filter navigation",
		empty: [
			"Nothing has that name. Try the global search with ",
			", which also covers tokens and icons.",
		],
	},
	toc: "On this page",
	propose: "Suggest a change",
	pager: { label: "Previous and next", previous: "Previous", next: "Next" },
	footer: {
		description:
			"The rules of the jotis.me suite, with their code next to them. This site is built with them, so if something looks off here, it looks off everywhere. We count visits with Vercel, without cookies and without knowing who you are.",
		docs: "Documentation",
		suite: "The suite",
		changes: "What has changed",
	},
	notFound: {
		title: "Page not found",
		description: "This address does not lead to any page of Regula.",
		error: "Error 404",
		heading: "This page does not exist",
		text: "Either it moved with the redesign, or there is a typo in the address. Search for it or go back to the home page.",
		home: "Go to the home page",
	},
};
