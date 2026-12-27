import { compile } from "@tailwindcss/node";
import { expect, it } from "vitest";

const css = async (classes: string[]) =>
	(
		await compile('@import "tailwindcss";\n@import "../styles.css";', {
			base: import.meta.dirname,
			onDependency: () => {},
		})
	).build(classes);

it("is only in the CSS of an app that uses it", async () => {
	expect(await css(["mt-0"])).not.toContain("not-prose");
	expect(await css(["prose"])).toContain(".prose {");
});

it("styles every tag of a Markdown, with the tokens and with no weight of its own", async () => {
	const all = await css(["prose"]);
	const prose = all.slice(all.indexOf(".prose {")).split("\n}\n")[0] as string;
	for (const tag of "h1 h2 h3 h4 p ul ol li strong a code kbd pre blockquote table th td img figcaption hr".split(
		" ",
	))
		expect(prose, tag).toContain(`& ${tag}:not(.not-prose, .not-prose *)`);
	// Every nested selector starts with :where(), so a class on the tag wins
	const nested = prose.match(/^ {4}\S.*\{$/gm) ?? [];
	expect(nested.length).toBeGreaterThan(20);
	expect(nested.filter((s) => !/^ {4}(:where\(|&:hover|@)/.test(s))).toEqual([]);
	expect(prose).toContain("var(--text-primary)");
	// The classes that `rehype-github-alerts` and `remark-github-blockquote-alert` write
	for (const kind of ["tip", "important", "warning", "caution"])
		expect(prose, kind).toContain(`.markdown-alert-${kind} > .markdown-alert-title > svg`);
});
