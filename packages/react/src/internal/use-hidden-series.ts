"use client";

import { useState } from "react";
import type { ChartSeries } from "./chart.js";

/**
 * The series hidden from the legend. They are remembered by their name, so that when other series arrive the one that
 * now takes that place is not hidden; without a name, or with a repeated one, by their position.
 */
export function useHiddenSeries(series: ChartSeries[]) {
	const [off, setOff] = useState<(string | number)[]>([]);
	const keys = series.map((s, i) =>
		s.name !== undefined && series.findIndex((o) => o.name === s.name) === i ? s.name : i,
	);
	const all = keys.map((_, i) => i);
	const found = all.filter((i) => off.includes(keys[i] as string | number));
	// One series always stays in view
	const hidden = found.length < all.length ? found : [];
	const visible = all.filter((i) => !hidden.includes(i));
	const toggle = (i: number) => {
		// The ones that are not there now are still remembered
		const kept = hidden.length ? off : off.filter((k) => !keys.includes(k));
		const key = keys[i] as string | number;
		if (hidden.includes(i)) setOff(off.filter((k) => k !== key));
		else if (visible.length > 1) setOff([...kept, key]);
	};
	return { hidden, visible, toggle };
}
