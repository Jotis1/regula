// Installation snippets of the home page, taken from the README of @jotis-me/react (design §11): from each section
// (Next.js and Astro), the `sh` block with the installation and the `css` block with the style sheet, with its path,
// which the README writes between backticks right before the block. If the README changes, the home page changes with
// it, except for the tag of a prerelease: the site installs the latest stable version, and a beta is asked for by hand.

export interface InstallTab {
	label: string;
	code: string;
}

const SECTIONS = [
	{ heading: /^## Next\.js/m, label: "Next.js" },
	{ heading: /^## Astro/m, label: "Astro" },
];

/** The text of a `## …` section of the README, up to the next one. */
function section(readme: string, heading: RegExp): string {
	const start = readme.search(heading);
	if (start < 0) return "";
	const next = readme.slice(start + 3).search(/^## /m);
	return next < 0 ? readme.slice(start) : readme.slice(start, start + 3 + next);
}

/** The same commands, without the tag that the README of a prerelease carries. */
const stable = (sh: string) =>
	sh.replaceAll(" --exact @jotis-me/", " @jotis-me/").replace(/(@jotis-me\/[\w-]+)@[\w.-]+/g, "$1");

/** The installation tabs: commands, the path of the style sheet and its content. */
export function installTabs(readme: string): InstallTab[] {
	return SECTIONS.map(({ heading, label }) => {
		const text = section(readme, heading);
		const sh = text.match(/```sh\n([\s\S]*?)```/)?.[1]?.trim();
		const css = text.match(/`([^`\n]+\.css)`[^\n]*\n+```css\n([\s\S]*?)```/);
		if (!sh || !css) throw new Error(`El README de @jotis-me/react no trae la instalación de ${label}`);
		return { label, code: `${stable(sh)}\n\n/* ${css[1]} */\n${(css[2] as string).trim()}` };
	});
}
