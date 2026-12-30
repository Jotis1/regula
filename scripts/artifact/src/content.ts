// Cards, previews, tokens, fonts and assets of the artifact (design D6), all from the repo.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { apps } from "@jotis-me/react/app-icon";
import { CARD_HEIGHTS, DARK_PREVIEWS } from "../../../apps/docs/src/features/visual/cards";
import { COMPONENT_GROUPS, catalogComponents, slugOf } from "../../../apps/docs/src/lib/catalog";
import { ASSETS, DOCS, REACT, REPO, TOKENS } from "./paths";

export const catalog = (): string[] => catalogComponents();

/** Card of the artifact: the description of the page as the first sentence and its body as it is. */
export function componentReadme(name: string): string {
	const source = readFileSync(join(DOCS, "src/content/components", `${slugOf(name)}.md`), "utf8").replace(
		/\r\n/g,
		"\n",
	);
	const front = source.match(/^---\n([\s\S]*?)\n---\n/);
	if (!front) throw new Error(`${name}: la ficha no tiene frontmatter`);
	const raw = front[1]?.match(/^description:\s*(.+)$/m)?.[1]?.trim();
	if (!raw) throw new Error(`${name}: la ficha no tiene description`);
	const description = raw.startsWith('"') ? (JSON.parse(raw) as string) : raw;
	return `${description}\n\n${source.slice(front[0].length).trim()}\n`;
}

/** Group of the card: the one in the navigation of the site. */
export function groupLabel(name: string): string {
	const group = COMPONENT_GROUPS.find((g) => g.components.includes(name));
	if (!group) throw new Error(`${name} no está en ningún grupo del catálogo`);
	return group.label;
}

/**
 * Preview: mounts `Jotis.previews.<Nombre>`, the same example that the site compares with its approved screenshot, with
 * the same frame as the /visual/ page (16px of margin over bg-primary). The Stream ones are always dark.
 */
export function componentPreview(name: string): string {
	const height = CARD_HEIGHTS[name];
	if (!height) throw new Error(`${name} no tiene alto de tarjeta en el registro (CARD_HEIGHTS)`);
	const dark = DARK_PREVIEWS.has(name);
	return `<!-- @dsCard group="${groupLabel(name)}" height=${height} -->
<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>${name}</title>
<style>
html, body { margin: 0; }
body { padding: 16px; background: var(--bg-primary); color: var(--text-primary); font-family: var(--font-body); -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
</style>
</head>
<body>
<div id="root"></div>
<script>
${dark ? 'document.documentElement.setAttribute("data-theme", "dark");\n' : ""}ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(window.Jotis.previews[${JSON.stringify(name)}]));
</script>
</body>
</html>
`;
}

/** Source file of each component, for the provenance of `tokens.json`. */
function componentSources(): Record<string, string> {
	const dir = join(REACT, "src/components");
	const out: Record<string, string> = {};
	for (const name of catalog()) {
		const file = `${name}.tsx`;
		if (!existsSync(join(dir, file)))
			throw new Error(`${name}: no está packages/react/src/components/${file}`);
		out[name] = `packages/react/src/components/${file}`;
	}
	return out;
}

export interface FontFile {
	/** Path in the artifact (`fonts/…`). */
	path: string;
	source: string;
}

/**
 * `tokens.json` of the package with the provenance of the repo. For the fonts that the package splits by alphabet
 * (Bricolage: `-latin` and `-latin-ext`), tokens.json names the `-latin` file: `type.fonts` does not accept
 * `unicode-range`, and basic Latin and Latin-1 cover Spanish.
 */
export function tokensJson(ref: string, date: string): { json: string; fonts: FontFile[] } {
	const tokens = JSON.parse(readFileSync(join(TOKENS, "src/tokens.json"), "utf8"));
	const fontsDir = join(TOKENS, "dist/fonts");
	const fonts: FontFile[] = [];
	for (const font of tokens.type.fonts as { file: string }[]) {
		const source = join(fontsDir, font.file.replace(/^fonts\//, ""));
		if (!existsSync(source))
			throw new Error(`No está la fuente ${font.file} en packages/tokens/dist/fonts`);
		fonts.push({ path: font.file, source });
	}
	tokens.meta = {
		source: "github",
		repo: REPO,
		ref,
		package: "packages/react",
		paths: {
			tokens: ["packages/tokens/src/tokens.json"],
			fonts: ["packages/tokens/dist/fonts"],
			assets: ["packages/assets/assets", "packages/assets/dist/app-icons"],
			docs: ["apps/docs/src/content/standards", "apps/docs/src/content/components"],
		},
		components: componentSources(),
		synced: date,
	};
	return { json: `${JSON.stringify(tokens, null, "\t")}\n`, fonts };
}

export interface Asset {
	group: string;
	name: string;
	data: Buffer;
	type: "image/svg+xml";
}

const svg = (group: string, name: string, data: Buffer | string): Asset => ({
	group,
	name,
	data: Buffer.isBuffer(data) ? data : Buffer.from(data),
	type: "image/svg+xml",
});

/**
 * Asset groups that come from the repo. In the artifact the SVGs are shown with <img>, which does not inherit colour:
 * the strokes and patterns carry their ink from the guide (#18181b) and the logos, payments and cursors the one of
 * `fg-tertiary` (#52525c). The line icons, the file ones and the flags do not go as assets: they are Untitled UI's.
 * Logos does not come from the repo: the published one is kept.
 */
export function assets(): Asset[] {
	const out: Asset[] = [];
	const appIcons = join(ASSETS, "dist/app-icons");
	for (const app of Object.keys(apps))
		for (const variant of ["default", "solid", "light", "mono", "maskable"])
			out.push(
				svg(
					"App icons",
					`${app}-${variant}.svg`,
					readFileSync(join(appIcons, `${app}-${variant}.svg`)),
				),
			);
	// Third-party logos of @jotis-me/assets/logos, in a group apart from the published «Logos» (not from the repo)
	for (const set of ["app", "integration", "social"]) {
		const dir = join(ASSETS, "dist/logos", set);
		for (const f of readdirSync(dir)
			.filter((x) => x.endsWith(".svg"))
			.sort())
			out.push(
				svg(
					"Marcas",
					`${set}-${f}`,
					readFileSync(join(dir, f), "utf8").replace(/currentColor/g, "#52525c"),
				),
			);
	}
	// Payment icons and cursors, with the ink of the icons (the ones that have currentColor)
	for (const [group, folder] of [
		["Pagos", "payments"],
		["Cursores", "cursors"],
	] as const) {
		const dir = join(ASSETS, "dist", folder);
		for (const f of readdirSync(dir)
			.filter((x) => x.endsWith(".svg"))
			.sort())
			out.push(svg(group, f, readFileSync(join(dir, f), "utf8").replace(/currentColor/g, "#52525c")));
	}
	for (const [group, folder] of [
		["Hand-drawn", "hand-drawn"],
		["Patterns", "patterns"],
	] as const) {
		const dir = join(ASSETS, "assets", folder);
		for (const f of readdirSync(dir)
			.filter((x) => x.endsWith(".svg"))
			.sort())
			out.push(svg(group, f, readFileSync(join(dir, f), "utf8").replace(/currentColor/g, "#18181b")));
	}
	return out;
}

/** Asset groups in the order of the guide, and the size of their cards. */
export const ASSET_GROUPS = [
	["Logos", "l"],
	["App icons", "m"],
	["Marcas", "xs"],
	["Pagos", "xs"],
	["Cursores", "xs"],
	["Hand-drawn", "m"],
	["Patterns", "l"],
] as const;
