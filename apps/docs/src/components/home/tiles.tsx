// The cards both layouts of the home hero share. Each one is a real component of the package driven by the demo
// state; `noop` because nobody but the demo changes them (the cards are inert).
import { BarChart, Checkbox, NumberInput, Slider, Toggle } from "@jotis-me/react";
import type { ReactNode } from "react";
import { type DemoState, type StepId, WEEK } from "./demo";

const noop = () => {};

export const CARD = "rounded-xl bg-primary p-5 shadow-[inset_0_0_0_1px_var(--border-secondary)]";

const DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie"];
const SPENDING = [{ name: "Gasto", data: WEEK }];

export const TILES: Partial<Record<StepId, (s: DemoState) => ReactNode>> = {
	toggle: (s) => (
		<Toggle
			label="Avisos por correo"
			hint="Uno al vencer cada pago."
			checked={s.toggle}
			onChange={noop}
		/>
	),
	// The handle sticks 8px out of the track: this leaves the same margin above and below. The demo pulls it with its
	// pointer, so it stays under it instead of sliding.
	slider: (s) => (
		<Slider
			aria-label="Presupuesto"
			label="bottom"
			value={s.slider}
			onChange={noop}
			className="block pt-2 **:transition-none!"
		/>
	),
	number: (s) => <NumberInput label="Personas" value={s.guests} onChange={noop} />,
	check: (s) => (
		<div className="flex flex-col gap-3">
			<Checkbox label="Recordarme" checked onChange={noop} />
			<span data-hit>
				<Checkbox label="Factura en PDF" checked={s.check} onChange={noop} />
			</span>
		</div>
	),
	chart: (s) => (
		<BarChart
			aria-label="Gasto por día"
			labels={DAYS}
			series={SPENDING}
			selected={s.bar === null ? [] : [s.bar]}
			interactive={false}
			width={240}
			height={120}
		/>
	),
};
