import { colors } from "@jotis-me/tokens";
import { describe, expect, it } from "vitest";
import { brandOf } from "../src/lib/brand-style";
import { contrast } from "../src/lib/contrast";

describe("the brand of the home's sample", () => {
	it("gives the eleven variables of the scale, with the color on the buttons", () => {
		const { style } = brandOf("#0057b8");
		expect(Object.keys(style)).toHaveLength(11);
		expect(style["--brand-600"]).toBe("#0057b8");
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
