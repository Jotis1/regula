// The cards both layouts of the home hero share. Each one is a real component of the package driven by the demo
// state; `noop` because nobody but the demo changes them (the cards are inert).
import { Checkbox, ProgressBar, Slider, StreamGoal, Toggle } from "@jotis-me/react";
import type { ReactNode } from "react";
import { type DemoState, GOAL, type StepId } from "./demo";

const noop = () => {};

export const CARD = "rounded-xl bg-primary p-5 shadow-[inset_0_0_0_1px_var(--border-secondary)]";

/** The stream pieces bring their own dark box (CMP-010): no card around them. */
export const BARE: readonly string[] = ["alert", "goal"];

export const TILES: Partial<Record<StepId, (s: DemoState) => ReactNode>> = {
	toggle: (s) => (
		<Toggle
			label="Avisos por correo"
			hint="Uno al vencer cada pago."
			checked={s.toggle}
			onChange={noop}
		/>
	),
	slider: (s) => <Slider aria-label="Presupuesto" label="bottom" value={s.slider} onChange={noop} />,
	progress: (s) => (
		<div className="flex flex-col gap-3">
			<span className="text-sm font-medium text-secondary">Importando gastos</span>
			<ProgressBar label="right" aria-label="Importando gastos" value={s.progress} />
		</div>
	),
	check: (s) => (
		<div className="flex flex-col gap-3">
			<Checkbox label="Recordarme" checked onChange={noop} />
			<span data-hit>
				<Checkbox label="Factura en PDF" checked={s.check} onChange={noop} />
			</span>
		</div>
	),
	goal: (s) => <StreamGoal label="Meta de seguidores" current={s.goal} goal={GOAL} width={280} />,
};
