"use client";

import { useControllable } from "../internal/use-controllable.js";
import { XYChart, type XYChartBaseProps } from "../internal/xy-chart.js";
import { useMessages } from "./RegulaMessages.js";

/** The start and the end of a range, as positions on the horizontal axis. */
export type LineChartRange = [from: number, to: number];

export interface LineChartProps extends XYChartBaseProps {
	/**
	 * Soft fill under the first series.
	 * @default true
	 */
	area?: boolean;
	/** Measured range, if the parent holds it; `null`, none. */
	selected?: LineChartRange | null;
	/** Range measured at the start. */
	defaultSelected?: LineChartRange | null;
	/** Called when a range is measured or removed, with its start and its end, or `null`. */
	onSelect?: (selected: LineChartRange | null) => void;
}

/**
 * Line chart for the evolution of one or several series over time. You can move through it, measure a stretch and zoom
 * in.
 */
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
