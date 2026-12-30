import { describe, expect, it } from "bun:test";
import { repeat, sameCode, specsByProject } from "./repeat-specs";

describe("repeat-specs", () => {
	it("groups the specs by their Playwright project, without the deleted ones", () => {
		const here = new Set([
			"apps/docs/playwright.config.ts",
			"packages/tokens/playwright.config.ts",
			"apps/docs/e2e/home.spec.ts",
			"apps/docs/e2e/cross-browser/data.spec.ts",
			"packages/tokens/e2e/fonts.spec.ts",
		]);
		const files = [...here, "apps/docs/e2e/deleted.spec.ts", "apps/docs/e2e/fixtures.ts"];
		expect([...specsByProject(files, (f) => here.has(f))]).toEqual([
			["apps/docs", ["e2e/home.spec.ts", "e2e/cross-browser/data.spec.ts"]],
			["packages/tokens", ["e2e/fonts.spec.ts"]],
		]);
	});

	it("does not count a spec where only the comments or the format change", () => {
		const spec = `// Antes\ntest("abre", async () => { await page.goto("/a//b"); });`;
		expect(
			sameCode(spec, `// Before\ntest("abre", async () => {\n\tawait page.goto("/a//b"); // go\n});`),
		).toBe(true);
		expect(sameCode(spec, spec.replace("/a//b", "/a//c"))).toBe(false);
	});

	it("does ten rounds, stops at the first failure and does not start one that does not fit", () => {
		let time = 0;
		const round = (minutes: number, fails = 0) => {
			let n = 0;
			return () => {
				time += minutes * 60_000;
				return ++n !== fails;
			};
		};
		const now = () => time;
		expect(repeat(round(0.5), now)).toBe(10);
		expect(repeat(round(0.5, 3), now)).toBeNull();
		expect(repeat(round(4), now)).toBe(2);
		expect(repeat(round(30), now)).toBe(1);
	});
});
