// The home hero on a wide screen: real components in one row above the headline and two below, like the picture of the
// README, out of focus, and a sample pointer that goes from one to the next and uses it. The card in use comes
// into focus, and so do the one that changes because of it and the one under the visitor's mouse. Allowed by STA-007 where the product is presented: the
// cards do not travel, a button stops it, nothing plays with Reduce Motion, and the whole stage is out of the tab order
// and of the accessibility tree.

import { CursorMacosDefault } from "@jotis-me/assets/cursors";
import { Badge, Button, ButtonUtility, Input, Kbd, StreamAlert, Tabs } from "@jotis-me/react";
import {
	Bell01,
	Calendar,
	Heart,
	HomeLine,
	PauseCircle,
	PlayCircle,
	Save01,
	SearchLg,
	Settings01,
} from "@untitledui/icons";
import { type ReactNode, useCallback, useRef, useState } from "react";
import type { Lang } from "../../lib/i18n";
import type { HomeTexts } from "../../lib/i18n/es/home";
import { InLang } from "../InLang";
import { type DemoState, FOLLOWERS, nextBar, nextTab, type ResultId, STEPS, type StepId, TABS } from "./demo";
import { CARD, TILES } from "./tiles";
import { useDemo } from "./use-demo";

const noop = () => {};

type StageTexts = HomeTexts["stage"];

type TileId = StepId | ResultId | "icons";

// The rows are 79rem wide, so they fit from `xl`. The alert is as wide as its content.
const ROW = "absolute left-1/2 flex w-316 -translate-x-1/2 justify-between";
const ABOVE: readonly [id: TileId, width: string][] = [
	["toggle", "w-70"],
	["tabs", "w-90"],
	["alert", ""],
	["check", "w-55"],
];
// Four columns that make the two rows below; the chart takes both.
const BELOW: readonly { width: string; tiles: readonly TileId[] }[] = [
	{ width: "w-70", tiles: ["slider", "badge"] },
	{ width: "w-78", tiles: ["chart"] },
	// As wide as its buttons, which keep their width while saving
	{ width: "w-max", tiles: ["icons", "button"] },
	{ width: "w-60", tiles: ["number", "input"] },
];

const ICONS = [HomeLine, Calendar, Bell01, Heart, Settings01];

const OWN: Partial<Record<TileId, (s: DemoState, t: StageTexts) => ReactNode>> = {
	input: (s, t) => (
		<Input
			size="sm"
			aria-label={t.search}
			iconLeading={SearchLg}
			iconTrailing={<Kbd variant="field">Ctrl K</Kbd>}
			value={s.typed}
			onChange={noop}
			readOnly
		/>
	),
	tabs: (s, t) => (
		<Tabs
			aria-label={t.view}
			size="sm"
			items={TABS.map((id) => ({ id, label: t.tabs[id] }))}
			value={s.tab}
			onChange={noop}
		/>
	),
	button: (s, t) => (
		<div className="flex gap-3">
			<Button hierarchy="secondary">{t.cancel}</Button>
			<span data-hit>
				{/* The spinner takes the place of the icon, so the button keeps its width */}
				<Button iconLeading={Save01} loading={s.saving}>
					{t.save}
				</Button>
			</span>
		</div>
	),
	badge: (s, t) => (
		<div className="flex items-center justify-between gap-3">
			<span className="text-sm font-medium text-secondary">{t.rent}</span>
			<Badge color={s.paid ? "success" : "warning"} dot>
				{s.paid ? t.paid : t.pending}
			</Badge>
		</div>
	),
	// A new key mounts the alert again, which is what plays its entrance (CMP-012)
	// The stream piece brings its own dark box (CMP-010): no card around it.
	alert: (s, t) => (
		<StreamAlert
			key={s.follower}
			type="follow"
			user={FOLLOWERS[s.follower] ?? "Ada"}
			labels={{ follow: { name: t.follower } }}
		/>
	),
	icons: () => (
		<div className="flex items-center justify-between">
			{ICONS.map((Icon, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: the icons are always the same
				<Icon key={i} size={28} className="text-fg-secondary" />
			))}
		</div>
	),
};

const paint = (id: TileId, s: DemoState, t: StageTexts) => OWN[id]?.(s, t) ?? TILES[id as StepId]?.(s, t);

/** What the pointer aims at inside a card: the control that is about to change. */
function target(tile: HTMLElement, step: StepId, state: DemoState): Element {
	const all = (selector: string) => [...tile.querySelectorAll(selector)];
	switch (step) {
		case "tabs":
			return all('[role="tab"]')[TABS.indexOf(nextTab(state.tab))] ?? tile;
		case "chart":
			return all(`[data-bar="${nextBar(state.bar)}"]`)[0] ?? tile;
		// The switch drawn next to its hidden input
		case "toggle":
			return all('[aria-hidden="true"]')[0] ?? tile;
		// The input is hidden inside the handle that React Aria draws
		case "slider":
			return all("input")[0]?.closest("[data-rac]") ?? tile;
		// Subtract, then add
		case "number":
			return all("button").at(-1) ?? tile;
		// The first control of the card, unless another one is marked
		default:
			return all("[data-hit]")[0] ?? all("input, button")[0] ?? tile;
	}
}

interface HomeStageProps {
	texts: StageTexts;
	lang: Lang;
}

/** `InLang` goes outside: it can wait for its texts, and the effects of the stage need the stage in the page. */
export const HomeStage = ({ texts, lang }: HomeStageProps) => (
	<InLang lang={lang}>
		<Stage texts={texts} />
	</InLang>
);

function Stage({ texts }: { texts: StageTexts }) {
	const root = useRef<HTMLDivElement>(null);
	const [pointer, setPointer] = useState({ x: 0, y: 0, dragging: false });
	const place = useCallback((step: StepId, state: DemoState, dragging: boolean) => {
		const stage = root.current;
		const tile = stage?.querySelector<HTMLElement>(`[data-tile="${step}"]`);
		if (!stage || !tile) return;
		const hit = target(tile, step, state);
		// A visually hidden input (switch, checkbox) is a dot in a corner: aim at the control drawn around it
		const el = hit.getBoundingClientRect().width < 8 ? (hit.parentElement ?? hit) : hit;
		const box = el.getBoundingClientRect();
		const origin = stage.getBoundingClientRect();
		setPointer({
			x: box.left - origin.left + box.width / 2,
			y: box.top - origin.top + box.height / 2,
			dragging,
		});
	}, []);
	const [paused, setPaused] = useState(false);
	const { state, active } = useDemo(STEPS, texts.words, root, paused, place);
	// The cards rest at half the smallest blur of the scale: the whole of it hides what each component is.
	// The hover lives on this box and `inert` on its child: an inert element is skipped by the mouse too.
	const card = (id: TileId, className: string) => (
		<div
			key={id}
			data-tile={id}
			data-active={active && (active === id || state.result === id) ? "" : undefined}
			className={`${id === "alert" ? "" : CARD} ${className} opacity-50 blur-[calc(var(--blur-sm)/2)] transition-[filter,opacity] duration-150 hover:opacity-100 hover:blur-none data-active:opacity-100 data-active:blur-none motion-reduce:transition-none`}
		>
			<div inert>{paint(id, state, texts)}</div>
		</div>
	);

	return (
		<>
			<div ref={root} aria-hidden="true" className="absolute inset-0" data-home-stage>
				<div className={`${ROW} top-8 items-center`}>
					{ABOVE.map(([id, width]) => card(id, width))}
				</div>
				<div className={`${ROW} bottom-8`}>
					{BELOW.map(({ width, tiles }) => (
						<div key={tiles[0]} className={`flex flex-col justify-between gap-5 ${width}`}>
							{tiles.map((id) =>
								card(id, tiles.length === 1 ? "flex grow flex-col justify-center" : ""),
							)}
						</div>
					))}
				</div>
				<span
					data-pointer
					className={`pointer-events-none absolute top-0 left-0 z-10 flex text-primary ease-in-out ${pointer.dragging ? "" : "transition-[translate,opacity] duration-700"} ${active ? "opacity-100" : "opacity-0"}`}
					style={{ translate: `${pointer.x}px ${pointer.y}px` }}
				>
					{/* The drawing has a margin: this puts its tip, and not its corner, on the point */}
					<CursorMacosDefault size={24} className="-mt-1.75 -ml-2" />
				</span>
			</div>
			{/* In the free side of the headline, above the last column: no card is under it at any width */}
			<div className="absolute right-6 bottom-66 z-10 motion-reduce:hidden">
				<ButtonUtility
					icon={paused ? PlayCircle : PauseCircle}
					label={paused ? texts.resume : texts.pause}
					onClick={() => setPaused(!paused)}
				/>
			</div>
		</>
	);
}
