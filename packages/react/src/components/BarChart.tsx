"use client";

import { useControllable } from "../internal/use-controllable.js";
import { XYChart, type XYChartBaseProps } from "../internal/xy-chart.js";
import { useMessages } from "./RegulaMessages.js";

export interface BarChartProps extends XYChartBaseProps {
	/**
	 * Barras apiladas; `false` para agrupadas.
	 * @default true
	 */
	stacked?: boolean;
	/** Posiciones de las barras seleccionadas, si las lleva el padre. */
	selected?: number[];
	/** Posiciones seleccionadas al empezar. */
	defaultSelected?: number[];
	/** Al cambiar la selección, con las posiciones seleccionadas en orden. */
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
