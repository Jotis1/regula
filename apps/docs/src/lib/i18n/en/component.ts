import type { ComponentTexts } from "../es/component";

export const component: ComponentTexts = {
	dark: "Always dark",
	importLine: "Import",
	copy: "Copy",
	inAstro: "In Astro.",
	island: ["An island with ", "."],
	noIsland: "No island: it is painted on the server.",
	sections: {
		example: "Interactive example",
		usage: "When to use it",
		avoid: "Avoid",
		compositions: "Compositions",
		props: "Props",
		types: "Types",
		code: "Code",
		details: "Details and accessibility",
		related: "Related",
	},
	exampleShort: "Example",
	card: {
		uso: "Use it like this",
		evita: "Avoid",
		accesibilidad: "Accessibility",
		amplia: "Extends or differs from the guide",
	},
	verdict: { do: "Do", dont: "Don't" },
	compositions: {
		few: "Put together with Regula components, with their code to copy. The package does not export them.",
		many: "The {n} types of {label} in the Figma ({some}…), built with Regula components and with their code to copy.",
		all: "See the {n} compositions",
		region: "Composition: {title}",
		title: "{label} compositions",
		description: "The {n} types of {label} in the Figma, built with Regula components and ready to copy.",
		intro: "The {n} types of {label} in the Figma, built only with components from `@jotis-me/react`. The package does not export them: copy the code and change it as you like. Here they are painted inside their box; in your app, open them with `open` and close them with `onClose`.",
		figma: "Type in the Figma:",
	},
	props: {
		prop: { name: "Prop", required: "required", of: "Props of {label}" },
		field: { name: "Field", required: "required", of: "Fields of {label}" },
		type: "Type",
		default: "Default",
		noDefault: "no value",
		description: "Description",
	},
	table: "Table: {head}",
	native: {
		element:
			"It passes on to the `<{element}>` its attributes: {attributes}, as well as the global HTML ones, `aria-*` and the events.",
		global: "It passes on the global HTML attributes, `aria-*` and the events.",
	},
	types: {
		description: "What goes inside the props. Import them from @jotis-me/react.",
		sameProps: ["The same props as ", "."],
		accepts: "It takes",
		or: " or ",
		object: "an object with these fields",
	},
	snippet: { copy: "Copy code", copied: "Copied", code: "code" },
	islandNote: "Island in Astro.",
	stream: {
		note: [
			"Stream components carry ",
			" on their root: on this light site they look the same as in OBS.",
		],
		full: "See it at full size",
		obs: "In OBS.",
		obsNote:
			"Put it on a page of your app (Astro or Next) and add that page as a browser source with a transparent background.",
		standards: "Live stream standards",
		standardsDescription:
			"Twitch sizes, motion, colour and text for everything that appears on a live stream.",
	},
	wide: {
		title: "In 21:9",
		text: [
			"For an ultrawide monitor, ",
			" widens the canvas and the height stays at 1080: the grid and the footer reach the edges, and the central block stays centred and the same size.",
		],
		comment: "3440×1440: a 2580×1080 canvas at 4/3",
		next: "Next stream: Thursday, 20:00",
	},
	fullSize: {
		title: "{name} at full size",
		back: "Back to {name}",
		text: "{name} at full size: {width} × {height} px, not scaled. Scroll to see all of it.",
	},
};
