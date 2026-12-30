"use client";

import { useControllable } from "../internal/use-controllable.js";
import { XYChart, type XYChartBaseProps } from "../internal/xy-chart.js";
import { useMessages } from "./RegulaMessages.js";

export interface BarChartProps extends XYChartBaseProps {
	/**
	 * Stacked bars; `false` for grouped ones.
	 * @default true
	 */
	stacked?: boolean;
	/**
	 * `"horizontal"` puts the names on the left and the bars to the right: for categories, above all with long names. Its
	 * height comes from the number of bars, unless `height` says so.
	 * @default "vertical"
	 */
	orientation?: "vertical" | "horizontal";
	/** Positions of the selected bars, if the parent holds them. */
	selected?: number[];
	/** Positions selected at the start. */
	defaultSelected?: number[];
	/** Called when the selection changes, with the selected positions in order. */
	onSelect?: (selected: number[]) => void;
}

const NONE: number[] = [];

/** Gráfica de barras, apiladas por defecto, para comparar cantidades por periodo o categoría. Se recorre y se selecciona. */
export function BarChart({
	stacked = true,
	selected,
	defaultSelected = NONE,
	onSelect,
	"aria-label": label,
	...props
}: BarChartProps) {
	const m = useMessages();
	const [selection, setSelection] = useControllable(selected, defaultSelected, onSelect);
	return (
		<XYChart
			{...props}
			kind="bar"
			stacked={stacked}
			name={label ?? m.chart.bars}
			selection={selection}
			onSelection={setSelection}
		/>
	);
}
