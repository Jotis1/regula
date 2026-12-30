// The examples name people and apps that make sense to anybody (change own-names-in-examples).
import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

const src = join(import.meta.dirname, "../src");
/** They explain the icons of the suite, which keep the color of the apps still to be built. */
const ABOUT_ICONS = [
	"content/standards-reference/brand.mdx",
	"content/en/standards-reference/brand.mdx",
	"content/en/components/app-icon.md",
	"content/components/app-icon.md",
	"features/visual/examples/brand.tsx",
];

it("no page names an app of the suite that is not built", () => {
	const found = globSync("**/*.{ts,tsx,astro,md,mdx,yaml}", { cwd: src })
		.map((file) => file.replaceAll("\\", "/"))
		.filter((file) => !ABOUT_ICONS.includes(file))
		.filter((file) => /\b(vinculum|pecunia|emptor)\b/i.test(readFileSync(join(src, file), "utf8")));
	expect(found).toEqual([]);
});
