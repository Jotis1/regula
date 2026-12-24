"use client";

import { useState } from "react";
import type { ChartSeries } from "./chart.js";

/**
 * Las series que se ocultan desde la leyenda. Se recuerdan por su nombre, para que al llegar otras series no se oculte
 * la que ahora ocupa ese sitio; sin nombre, o con uno repetido, por su posición.
 */
export function useHiddenSeries(series: ChartSeries[]) {
	const [off, setOff] = useState<(string | number)[]>([]);
	const keys = series.map((s, i) =>
		s.name !== undefined && series.findIndex((o) => o.name === s.name) === i ? s.name : i,
	);
	const all = keys.map((_, i) => i);
	const found = all.filter((i) => off.includes(keys[i] as string | number));
	// Siempre queda una serie a la vista
	const hidden = found.length < all.length ? found : [];
	const visible = all.filter((i) => !hidden.includes(i));
	const toggle = (i: number) => {
		// Las que ahora no están se siguen recordando
		const kept = hidden.length ? off : off.filter((k) => !keys.includes(k));
		const key = keys[i] as string | number;
		if (hidden.includes(i)) setOff(off.filter((k) => k !== key));
		else if (visible.length > 1) setOff([...kept, key]);
	};
	return { hidden, visible, toggle };
}
