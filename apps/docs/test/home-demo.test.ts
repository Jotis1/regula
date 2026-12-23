import { describe, expect, it } from "vitest";
import { act, COLUMN_STEPS, INITIAL, nextTab, STEPS, TABS, WORDS } from "../src/components/home/demo";

describe("demo de la portada", () => {
	it("cada paso cambia su componente y deja lo demás como estaba", () => {
		for (const step of STEPS) {
			const next = act(INITIAL, step);
			const changed = Object.keys(INITIAL).filter(
				(k) => next[k as keyof typeof next] !== INITIAL[k as keyof typeof INITIAL],
			);
			expect(changed, step).toHaveLength(1);
		}
	});

	it("una vuelta entera pasa por los diez pasos sin repetir, y el móvil usa cinco de ellos", () => {
		expect(new Set(STEPS).size).toBe(10);
		expect(COLUMN_STEPS.every((s) => STEPS.includes(s))).toBe(true);
	});

	it("las pestañas dan la vuelta, el slider va y vuelve y la palabra cambia en cada vuelta", () => {
		expect(TABS.map(() => "").reduce((tab) => nextTab(tab), "resumen")).toBe("resumen");
		expect(act(act(INITIAL, "slider"), "slider").slider).toBe(INITIAL.slider);
		expect([0, 1, 2, 3].map((round) => act(INITIAL, "input", round).typed)).toEqual([...WORDS, WORDS[0]]);
	});

	it("la barra y la meta vuelven a empezar al llenarse, sin pasarse", () => {
		let s = INITIAL;
		for (let i = 0; i < 12; i++) {
			s = act(act(s, "progress"), "goal");
			expect(s.progress).toBeLessThanOrEqual(100);
			expect(s.goal).toBeLessThanOrEqual(500);
		}
	});
});
