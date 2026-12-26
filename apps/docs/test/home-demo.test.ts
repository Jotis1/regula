import { describe, expect, it } from "vitest";
import {
	act,
	COLUMN_STEPS,
	type DemoState,
	INITIAL,
	nextBar,
	nextTab,
	STEPS,
	saved,
	TABS,
	WEEK,
	WORDS,
} from "../src/components/home/demo";

describe("demo de la portada", () => {
	const changed = (before: DemoState, after: DemoState) =>
		(Object.keys(INITIAL) as (keyof DemoState)[]).filter((k) => after[k] !== before[k]);

	it("each step changes its own component; only turning the notifications on brings something else", () => {
		for (const step of STEPS) {
			const expected = step === "toggle" ? ["toggle", "follower", "result"] : [expect.any(String)];
			expect(changed(INITIAL, act(INITIAL, step)), step).toEqual(expect.arrayContaining(expected));
			expect(changed(INITIAL, act(INITIAL, step)), step).toHaveLength(expected.length);
		}
		const on = { ...act(INITIAL, "toggle"), result: null };
		expect(changed(on, act(on, "toggle"))).toEqual(["toggle"]);
	});

	it("saving ends with the rent paid, and saving again starts from pending", () => {
		const done = saved(act(INITIAL, "button"));
		expect(done).toMatchObject({ saving: false, paid: true, result: "badge" });
		expect(act(done, "button")).toMatchObject({ saving: true, paid: false });
	});

	it("a loop goes through its steps without repeating one, and the phone uses some of them", () => {
		expect(new Set(STEPS).size).toBe(STEPS.length);
		expect(COLUMN_STEPS.every((s) => STEPS.includes(s))).toBe(true);
	});

	it("las pestañas dan la vuelta, el slider va y vuelve y la palabra cambia en cada vuelta", () => {
		expect(TABS.map(() => "").reduce((tab) => nextTab(tab), "resumen")).toBe("resumen");
		expect(act(act(INITIAL, "slider"), "slider").slider).toBe(INITIAL.slider);
		expect([0, 1, 2, 3].map((round) => act(INITIAL, "input", round).typed)).toEqual([...WORDS, WORDS[0]]);
	});

	it("the number starts again at its maximum, and the chart goes through every bar", () => {
		let s = INITIAL;
		const bars = new Set<number | null>();
		for (let n = 0; n < WEEK.length; n++) {
			expect(act(s, "chart").bar).toBe(nextBar(s.bar));
			s = act(act(s, "chart"), "number");
			bars.add(s.bar);
			expect(s.guests).toBeLessThanOrEqual(6);
		}
		expect(bars.size).toBe(WEEK.length);
	});
});
