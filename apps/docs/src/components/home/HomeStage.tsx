// The home hero on a wide screen (option A of the canvas «Regula: opciones de portada»): real components around the
// headline, out of focus, and a sample pointer that goes from one to the next and uses it. The card in use comes
// into focus, and so does the one under the visitor's mouse. Allowed by STA-003 where the product is presented: the
// cards do not travel, nothing plays with Reduce Motion, and the whole stage is out of the tab order and of the
// accessibility tree.

import { CursorMacosDefault } from "@jotis-me/assets/cursors";
import { AppIcon, Badge, Button, Input, Kbd, StreamAlert, Tabs } from "@jotis-me/react";
import { SearchLg } from "@untitledui/icons";
import { type ReactNode, useCallback, useRef, useState } from "react";
import { type DemoState, FOLLOWERS, nextTab, STEPS, type StepId, TABS } from "./demo";
import { BARE, CARD, TILES } from "./tiles";
import { useDemo } from "./use-demo";

const noop = () => {};

type TileId = StepId | "apps" | "keys";

// Where each card sits, in rem from the centre of the stage: the places of a composition, not spacing between
// elements. Nothing goes past 40rem to the sides, so it fits from `xl`.
const PLACES: Record<TileId, { x: number; y: number; w: number }> = {
	toggle: { x: -39.5, y: -21.5, w: 17.5 },
	tabs: { x: -19, y: -23.5, w: 23 },
	alert: { x: 6.5, y: -23, w: 16 },
	check: { x: 25.5, y: -21, w: 14 },
	input: { x: -39.5, y: -4, w: 15 },
	badge: { x: -38.5, y: 3.5, w: 13 },
	button: { x: 23.25, y: -3.5, w: 16.25 },
	keys: { x: 26, y: 3.5, w: 12.5 },
	slider: { x: -39, y: 11.5, w: 18 },
	goal: { x: -18.5, y: 13, w: 17.5 },
	apps: { x: 3, y: 15.5, w: 17 },
	progress: { x: 21.5, y: 12, w: 18 },
};

const APPS = ["ornatus", "vinculum", "pecunia", "emptor", "scaena"] as const;

const OWN: Partial<Record<TileId, (s: DemoState) => ReactNode>> = {
	input: (s) => (
		<Input size="sm" aria-label="Buscar" icon={SearchLg} value={s.typed} onChange={noop} readOnly />
	),
	tabs: (s) => <Tabs aria-label="Vista" size="sm" items={TABS} value={s.tab} onChange={noop} />,
	button: (s) => (
		<div className="flex gap-3">
			<Button hierarchy="secondary">Cancelar</Button>
			<span data-hit>
				<Button loading={s.saving}>Guardar</Button>
			</span>
		</div>
	),
	badge: (s) => (
		<div className="flex items-center justify-between gap-3">
			<span className="text-sm font-medium text-secondary">Alquiler</span>
			<span data-hit>
				<Badge color={s.paid ? "success" : "warning"} dot>
					{s.paid ? "Pagado" : "Pendiente"}
				</Badge>
			</span>
		</div>
	),
	// A new key mounts the alert again, which is what plays its entrance (CMP-012)
	alert: (s) => <StreamAlert key={s.follower} type="follow" user={FOLLOWERS[s.follower] ?? "Ada"} />,
	keys: () => (
		<div className="flex items-center justify-between gap-3">
			<span className="text-sm font-medium text-secondary">Buscar</span>
			<Kbd variant="field">Ctrl K</Kbd>
		</div>
	),
	apps: () => (
		<div className="flex items-center justify-between">
			{APPS.map((app) => (
				<AppIcon key={app} app={app} size={32} />
			))}
		</div>
	),
};

// The cards rest at half the smallest blur of the scale: the whole of it hides what each component is
const ORDER = Object.keys(PLACES) as TileId[];
const paint = (id: TileId, s: DemoState) => OWN[id]?.(s) ?? TILES[id as StepId]?.(s);

/** What the pointer aims at inside a card. */
function target(tile: HTMLElement, step: StepId, state: DemoState): Element {
	if (step === "tabs") {
		const tabs = [...tile.querySelectorAll('[role="tab"]')];
		return tabs[TABS.findIndex((t) => t.id === nextTab(state.tab))] ?? tile;
	}
	return (
		tile.querySelector(
			'[data-hit], [role="switch"], [role="slider"], input[type="range"], input, button',
		) ?? tile
	);
}

export function HomeStage() {
	const root = useRef<HTMLDivElement>(null);
	const [pointer, setPointer] = useState({ x: 0, y: 0 });
	const place = useCallback((step: StepId, state: DemoState) => {
		const stage = root.current;
		const tile = stage?.querySelector<HTMLElement>(`[data-tile="${step}"]`);
		if (!stage || !tile) return;
		const hit = target(tile, step, state);
		// A visually hidden input (switch, checkbox) is a dot in a corner: aim at the control drawn around it
		const el = hit.getBoundingClientRect().width < 8 ? (hit.parentElement ?? hit) : hit;
		const box = el.getBoundingClientRect();
		const origin = stage.getBoundingClientRect();
		// A native range is as wide as its track: aim at where its handle is
		const along = el.matches('input[type="range"]') ? state.slider / 100 : 0.5;
		setPointer({
			x: box.left - origin.left + box.width * along,
			y: box.top - origin.top + box.height / 2,
		});
	}, []);
	const { state, active } = useDemo(STEPS, root, place);

	return (
		<div ref={root} aria-hidden="true" className="absolute inset-0" data-home-stage>
			{ORDER.map((id) => {
				const { x, y, w } = PLACES[id];
				return (
					// The hover lives on this box and `inert` on its child: an inert element is skipped by the mouse too
					<div
						key={id}
						data-tile={id}
						data-active={active === id ? "" : undefined}
						className={`absolute ${BARE.includes(id) ? "" : CARD} opacity-50 blur-[calc(var(--blur-sm)/2)] transition-[filter,opacity] duration-150 hover:opacity-100 hover:blur-none data-active:opacity-100 data-active:blur-none motion-reduce:transition-none`}
						style={{ left: `calc(50% + ${x}rem)`, top: `calc(50% + ${y}rem)`, width: `${w}rem` }}
					>
						<div inert>{paint(id, state)}</div>
					</div>
				);
			})}
			<span
				data-pointer
				className={`pointer-events-none absolute top-0 left-0 z-10 flex text-primary transition-[translate,opacity] duration-700 ease-in-out ${active ? "opacity-100" : "opacity-0"}`}
				style={{ translate: `${pointer.x}px ${pointer.y}px` }}
			>
				<CursorMacosDefault size={24} />
			</span>
		</div>
	);
}
