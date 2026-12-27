import { colors } from "@jotis-me/tokens";
import { describe, expect, it } from "vitest";
import { brandOf } from "../src/lib/brand-style";
import { contrast } from "../src/lib/contrast";

describe("the brand of the home's sample", () => {
	it("each theme takes its own tokens", () => {
		const { light, dark } = brandOf("#0057b8");
		expect(Object.keys(light)).toEqual(Object.keys(dark));
		expect(light["--bg-brand-solid"]).toBe("#0057b8");
		expect(light["--focus-ring-shadow"]).toMatch(/^0 0 0 2px #/);
		expect(light["--bg-brand-primary"]).not.toBe(dark["--bg-brand-primary"]);
	});

	it("a color with no readable white text gets a darker one", () => {
		expect(contrast("#ffd500", "#ffffff")).toBeLessThan(4.5);
		expect(contrast(brandOf("#ffd500").solid, "#ffffff")).toBeGreaterThanOrEqual(4.5);
	});

	it("with Regula's own color, the buttons keep it", () => {
		const own = colors["bg-brand-solid"].light;
		expect(brandOf(own).solid).toBe(own);
	});
});
