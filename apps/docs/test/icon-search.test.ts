// biome-ignore lint/performance/noNamespaceImport: it checks every export of the module
import * as logos from "@jotis-me/assets/logos";
import { describe, expect, it } from "vitest";
import { searchIcons } from "../src/lib/icon-search";
import { importsOf, LOGO_NAME } from "../src/lib/playground";
import { ALL_ICONS } from "../src/lib/playground-all-icons";
import { loadAllIcons, PLAYGROUND_ICON_NAMES, PLAYGROUND_ICONS } from "../src/lib/playground-icons";

const names = Object.keys(ALL_ICONS);

describe("icons of the interactive example", () => {
	it("offers every icon and the logos, the ones it starts with among them", () => {
		expect(names.length).toBeGreaterThan(1400);
		expect(names).toEqual(
			expect.arrayContaining([...PLAYGROUND_ICON_NAMES, "Rocket01", "SocialYoutubeLogo"]),
		);
	});

	it("draws them once they are loaded", async () => {
		await loadAllIcons();
		expect(PLAYGROUND_ICONS.SocialYoutubeLogo).toBeDefined();
	});

	it("finds by words in any order and says how many there are", () => {
		expect(searchIcons(names, "up arrow", 5).found.every((n) => /arrow/i.test(n) && /up/i.test(n))).toBe(
			true,
		);
		expect(searchIcons(names, "youtube", 50).found).toContain("SocialYoutubeLogo");
		const many = searchIcons(names, "a", 3);
		expect(many.found).toHaveLength(3);
		expect(many.total).toBeGreaterThan(100);
		expect(searchIcons(names, "xyzzy", 3)).toEqual({ found: [], total: 0 });
	});

	it("imports each one from its package", () => {
		const pg = { name: "Button", start: {}, controls: [{ kind: "icon" as const, prop: "iconLeading" }] };
		expect(importsOf(pg, { iconLeading: "Rocket01" })).toHaveProperty(
			["@untitledui/icons"],
			["Rocket01"],
		);
		expect(importsOf(pg, { iconLeading: "SocialYoutubeLogo" })).toHaveProperty(
			["@jotis-me/assets/logos"],
			["SocialYoutubeLogo"],
		);
		// The logos are named after their files: each one has to exist in the package with that name
		const logoNames = names.filter((n) => LOGO_NAME.test(n));
		expect(logoNames.length).toBeGreaterThan(300);
		expect(logoNames.filter((n) => !(n in logos))).toEqual([]);
	});

	it("the imports leave out what a rule disables", () => {
		const imports = { "@untitledui/file-icons": ["FileIcon"] };
		const pg = {
			name: "InlineCTA",
			start: {
				props: { type: "receipt" },
				rules: [{ when: { type: "email" }, disable: ["file"], reason: "Solo con type receipt." }],
			},
			controls: [
				{
					kind: "content" as const,
					prop: "file",
					options: [{ label: "Recibo", value: {}, code: "{}", imports }],
				},
				{ kind: "text" as const, prop: "type" },
			],
		};
		expect(importsOf(pg, { file: "Recibo" })).toMatchObject(imports);
		expect(importsOf(pg, { type: "email", file: "Recibo" })).not.toHaveProperty("@untitledui/file-icons");
	});
});
