// Cards of the home hero. Each one is a real component of the package driven by the demo
// state; `noop` because nobody but the demo changes them (the cards are inert).
import { BarChart, Checkbox, NumberInput, Slider, Toggle } from "@jotis-me/react";
import type { ReactNode } from "react";
import type { HomeTexts } from "../../lib/i18n/es/home";
import { type DemoState, type StepId, WEEK } from "./demo";

const noop = () => {};

export const CARD = "rounded-xl bg-primary p-5 shadow-[inset_0_0_0_1px_var(--border-secondary)]";

export const TILES: Partial<Record<StepId, (s: DemoState, t: HomeTexts["stage"]) => ReactNode>> = {
	toggle: (s, t) => (
		<Toggle label={t.notifications} hint={t.notificationsHint} checked={s.toggle} onChange={noop} />
	),
	// The handle sticks 8px out of the track: this leaves the same margin above and below. The demo pulls it with its
	// pointer, so it stays under it instead of sliding.
	slider: (s, t) => (
		<Slider
			aria-label={t.budget}
			valuePosition="bottom"
			value={s.slider}
			onChange={noop}
			className="block pt-2 **:transition-none!"
		/>
	),
	number: (s, t) => <NumberInput label={t.people} value={s.guests} onChange={noop} />,
	check: (s, t) => (
		<div className="flex flex-col gap-3">
			<Checkbox label={t.remember} checked onChange={noop} />
			<span data-hit>
				<Checkbox label={t.invoice} checked={s.check} onChange={noop} />
			</span>
		</div>
	),
	chart: (s, t) => (
		<BarChart
			aria-label={t.spendingByDay}
			categories={t.days}
			series={[{ name: t.spending, data: WEEK }]}
			selected={s.bar === null ? [] : [s.bar]}
			interactive={false}
			width={240}
			height={120}
		/>
	),
};
