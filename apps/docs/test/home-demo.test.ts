import { describe, expect, it } from "vitest";
import {
	act,
	type DemoState,
	INITIAL,
	nextBar,
	nextTab,
	STEPS,
	saved,
	TABS,
	WEEK,
	wordOf,
} from "../src/components/home/demo";

describe("demo de la portada", () => {
	const changed = (before: DemoState, after: DemoState) =>
		(Object.keys(INITIAL) as (keyof DemoState)[]).filter((k) => after[k] !== before[k]);

	it("each step changes its own component; only turning the notifications on brings something else", () => {
		for (const step of STEPS) {
			const expected = step === "toggle" ? ["toggle", "follower", "result"] : [expect.any(String)];
			const after = act(INITIAL, step, "fecha");
			expect(changed(INITIAL, after), step).toEqual(expect.arrayContaining(expected));
			expect(changed(INITIAL, after), step).toHaveLength(expected.length);
		}
		const on = { ...act(INITIAL, "toggle"), result: null };
		expect(changed(on, act(on, "toggle"))).toEqual(["toggle"]);
	});

	it("saving ends with the rent paid, and saving again starts from pending", () => {
		const done = saved(act(INITIAL, "button"));
		expect(done).toMatchObject({ saving: false, paid: true, result: "badge" });
		expect(act(done, "button")).toMatchObject({ saving: true, paid: false });
	});

	it("a loop goes through its steps without repeating one", () => {
		expect(new Set(STEPS).size).toBe(STEPS.length);
	});

	it("las pestañas dan la vuelta, el slider va y vuelve y la palabra cambia en cada vuelta", () => {
		expect(TABS.reduce((tab) => nextTab(tab), INITIAL.tab)).toBe("resumen");
		expect(act(act(INITIAL, "slider"), "slider").slider).toBe(INITIAL.slider);
		expect([0, 1, 2].map((round) => wordOf(["fecha", "aviso"], round))).toEqual([
			"fecha",
			"aviso",
			"fecha",
		]);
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
