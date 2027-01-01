import { readFileSync } from "node:fs";
import { join } from "node:path";
import { compile } from "@tailwindcss/node";
import { beforeAll, describe, expect, it } from "vitest";
import { type TokensFile, themeCss, tokensCss } from "../scripts/generate.ts";

const tokens: TokensFile = JSON.parse(readFileSync(join(import.meta.dirname, "../src/tokens.json"), "utf8"));

let build: (candidates: string[]) => string;

beforeAll(async () => {
	// Fixture: a project with Tailwind v4 that imports tokens and theme as an app would
	const input = `@import "tailwindcss";\n${tokensCss(tokens)}\n${themeCss(tokens)}`;
	const compiler = await compile(input, { base: import.meta.dirname, onDependency: () => {} });
	build = (candidates) => compiler.build(candidates);
});

/** Declarations of the rule of a class in the generated CSS. */
function rule(css: string, className: string): string {
	const selector = `.${className.replace(/[:/]/g, (c) => `\\${c}`)}`;
	const i = css.indexOf(`${selector} {`);
	if (i < 0) return "";
	return css.slice(i, css.indexOf("}", i) + 1);
}

describe("theme.css con Tailwind v4", () => {
	it("expone los colores con el nombre de la guía", () => {
		const css = build([
			"bg-brand-solid",
			"text-brand-secondary",
			"border-secondary",
			"text-fg-quaternary",
		]);
		expect(rule(css, "bg-brand-solid")).toContain("background-color: var(--bg-brand-solid)");
		expect(rule(css, "text-brand-secondary")).toContain("color: var(--text-brand-secondary)");
		expect(rule(css, "border-secondary")).toContain("border-color: var(--border-secondary)");
		expect(rule(css, "text-fg-quaternary")).toContain("color: var(--fg-quaternary)");
	});

	it("expone escalas utility y transparencias con modificador", () => {
		const css = build(["bg-utility-brand-50", "bg-alpha-white/10", "ring-focus-ring"]);
		expect(rule(css, "bg-utility-brand-50")).toContain("var(--utility-brand-50)");
		expect(rule(css, "bg-alpha-white/10")).toMatch(/var\(--alpha-white-100\)/);
		expect(rule(css, "ring-focus-ring")).toContain("var(--focus-ring)");
	});

	it("keeps Tailwind's palette within reach, and writes only the tones the app names", async () => {
		const sheet = async (own: string) => {
			const input = `@import "tailwindcss";\n${tokensCss(tokens)}\n${themeCss(tokens)}\n${own}`;
			const compiler = await compile(input, { base: import.meta.dirname, onDependency: () => {} });
			return compiler.build(["bg-brand-solid", "text-white"]);
		};
		expect(await sheet("")).not.toMatch(/--color-[a-z]+-\d+:/);
		const css = await sheet(
			":root { --brand-600: var(--color-blue-600); --gray-900: var(--color-slate-900); }",
		);
		expect([...css.matchAll(/--(color-[a-z]+-\d+):/g)].map((m) => m[1]).sort()).toEqual([
			"color-blue-600",
			"color-slate-900",
		]);
		expect(rule(css, "bg-brand-solid")).toContain("background-color: var(--bg-brand-solid)");
		expect(rule(css, "text-white")).toContain("color: var(--text-white)");
	});

	it("an app can change the three families with its own `@theme inline`", async () => {
		const own = `@theme inline { --font-body: "Cuerpo"; --font-display: "Titular"; --font-mono: "Codigo"; }`;
		const { build } = await compile(
			`@import "tailwindcss";\n${tokensCss(tokens)}\n${themeCss(tokens)}\n${own}`,
			{ base: import.meta.dirname, onDependency: () => {} },
		);
		const css = build(["font-body", "font-display", "font-mono"]);
		expect(rule(css, "font-body")).toContain('font-family: "Cuerpo"');
		expect(rule(css, "font-display")).toContain('font-family: "Titular"');
		expect(rule(css, "font-mono")).toContain('font-family: "Codigo"');
		// What has no class takes it from `html`, through the variable
		expect(css).toContain('--font-body: "Cuerpo"');
		expect(css).not.toMatch(/Geist|Bricolage/);
	});

	it("tiene la escala tipográfica de la guía", () => {
		const css = build(["text-display-sm", "text-display-md", "text-sm", "font-display"]);
		expect(rule(css, "text-display-sm")).toContain("font-size: var(--text-display-sm)");
		expect(rule(css, "text-display-sm")).toContain(
			"line-height: var(--tw-leading, var(--text-display-sm--line-height))",
		);
		expect(rule(css, "text-display-md")).toContain(
			"letter-spacing: var(--tw-tracking, var(--text-display-md--letter-spacing))",
		);
		expect(rule(css, "text-sm")).toContain("font-size: var(--text-sm)");
		expect(rule(css, "font-display")).toContain("var(--font-display)");
		expect(css).toContain("--text-display-sm: 1.875rem");
		expect(css).toContain("--text-display-sm--line-height: 2.375rem");
		expect(css).toContain("--text-display-md--letter-spacing: -0.02em");
		expect(css).toContain("--text-sm: 0.875rem");
		expect(css).toContain('--font-display: "Bricolage Grotesque"');
	});

	it("keeps the corners of nested pieces parallel: the outer radius is the inner one plus the padding", () => {
		const px = (name: string) =>
			Number.parseInt(tokens.radius.tokens.find((t) => t.name === `radius-${name}`)?.value ?? "", 10);
		expect(px("lg") + 4, "a button in a card").toBe(px("xl"));
		expect(px("md") + 6, "an item in a menu").toBe(px("xl"));
		expect(px("2xl") + 8, "the code in its box").toBe(px("3xl"));
	});

	it("tiene radios, espaciado, anchos y desenfoques de la guía", () => {
		const css = build(["rounded-lg", "p-6", "max-w-container", "max-w-paragraph", "backdrop-blur-lg"]);
		expect(rule(css, "rounded-lg")).toContain("border-radius: var(--radius-lg)");
		expect(rule(css, "p-6")).toContain("calc(var(--spacing) * 6)");
		expect(css).toContain("--spacing: 0.25rem");
		expect(rule(css, "max-w-container")).toContain("var(--container-max-width-desktop)");
		expect(rule(css, "max-w-paragraph")).toContain("var(--paragraph-max-width)");
		expect(rule(css, "backdrop-blur-lg")).toContain("blur(var(--blur-lg))");
		expect(css).toContain("--radius-lg: 10px");
		expect(css).toContain("--blur-lg: 16px");
	});

	it("tiene las sombras, incluida la esqueumórfica y la de foco", () => {
		const css = build(["shadow-xs-skeuomorphic", "shadow-focus-ring", "shadow-focus-ring-error"]);
		expect(rule(css, "shadow-xs-skeuomorphic")).toContain("var(--shadow-xs-skeuomorphic)");
		expect(rule(css, "shadow-focus-ring")).toContain("var(--focus-ring-shadow)");
		expect(rule(css, "shadow-focus-ring-error")).toContain("var(--focus-ring-error-shadow)");
	});

	it("activa dark: con la clase dark-mode y no con prefers-color-scheme", () => {
		const css = build(["dark:bg-primary"]);
		expect(css).toContain(".dark-mode");
		expect(css).not.toContain("prefers-color-scheme: dark");
	});

	it("no aplica dark: dentro de un light-mode, aunque un ancestro sea dark-mode", () => {
		const css = build(["dark:bg-primary"]);
		const selector = css.slice(
			css.indexOf(".dark\\:bg-primary"),
			css.indexOf("}", css.indexOf(".dark\\:bg-primary")),
		);
		expect(selector).toContain(":where(.dark-mode, .dark-mode *)");
		expect(selector).toContain(":not(:where(.light-mode, .light-mode *))");
	});

	it("gives the page its base styles, under any class of the app", () => {
		const css = build(["subpixel-antialiased", "accent-current"]);
		const before = css.slice(0, css.lastIndexOf("::selection"));
		const html = before.slice(before.lastIndexOf("html {"));
		expect(html).toContain("font-family: var(--font-body)");
		expect(html).toContain("accent-color: var(--bg-brand-solid)");
		expect(html).toContain("-webkit-font-smoothing: antialiased");
		expect(html).toContain("-moz-osx-font-smoothing: grayscale");
		expect(rule(css, "subpixel-antialiased")).toContain("-webkit-font-smoothing: auto");
	});
});
