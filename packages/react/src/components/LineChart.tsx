"use client";

import { useControllable } from "../internal/use-controllable.js";
import { XYChart, type XYChartBaseProps } from "../internal/xy-chart.js";
import { useMessages } from "./RegulaMessages.js";

/** El principio y el final de un tramo, como posiciones del eje horizontal. */
export type LineChartRange = [from: number, to: number];

export interface LineChartProps extends XYChartBaseProps {
	/**
	 * Relleno suave bajo la primera serie.
	 * @default true
	 */
	area?: boolean;
	/** Tramo medido, si lo lleva el padre; `null`, ninguno. */
	selected?: LineChartRange | null;
	/** Tramo medido al empezar. */
	defaultSelected?: LineChartRange | null;
	/** Al medir un tramo o quitarlo, con su principio y su final, o `null`. */
	onSelect?: (selected: LineChartRange | null) => void;
}

/** Gráfica de líneas para la evolución de una o varias series en el tiempo. Se recorre, se mide un tramo y se amplía. */
export function LineChart({
	area = true,
	selected,
	defaultSelected = null,
	onSelect,
	"aria-label": label,
	...props
}: LineChartProps) {
	const m = useMessages();
	const [selection, setSelection] = useControllable(selected, defaultSelected, onSelect);
	return (
		<XYChart
			{...props}
			kind="line"
			area={area}
			name={label ?? m.chart.lines}
			selection={selection ?? []}
			onSelection={([from, to]) =>
				setSelection(from === undefined || to === undefined ? null : [from, to])
			}
		/>
	);
}
