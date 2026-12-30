// What the inspector of the interactive example gets from the engine (design D3 of redesign-docs-site-v2): the groups
// of controls, which props are changed and how they are written, the shortcuts and the lines of the code to highlight.
// No React and no components: the island (`components/Playground.tsx`) and the tests use it.
import {
	type Control,
	codeOfValue,
	disabledProps,
	ICON_KEY,
	initialState,
	type Playground,
	type Shortcut,
	type State,
} from "./playground";

type Pg = Pick<Playground, "start" | "controls">;

/** From how many controls on the inspector shows the filter and a start has to bring its groups. */
export const MANY_CONTROLS = 12;

/** The only group of a component without `groups`. */
export const DEFAULT_GROUP = "Propiedades";

/** The group of the controls that the `groups` of the start do not name: the last one. */
export const REST_GROUP = "Más props";

export interface ControlGroup {
	name: string;
	controls: Control[];
}

/**
 * The controls distributed into the groups of the start, in their order. A group without controls does not appear; the
 * controls that no group names go to «Más props», at the end. Without `groups`, a single group «Propiedades».
 */
export function groupsOf(pg: Pg): ControlGroup[] {
	const groups = pg.start.groups;
	if (!groups?.length) return pg.controls.length ? [{ name: DEFAULT_GROUP, controls: pg.controls }] : [];
	const byProp = new Map(pg.controls.map((c) => [c.prop, c]));
	const used = new Set<string>();
	const out: ControlGroup[] = [];
	for (const group of groups) {
		const controls: Control[] = [];
		for (const prop of group.props) {
			const control = byProp.get(prop);
			if (!control || used.has(prop)) continue;
			used.add(prop);
			controls.push(control);
		}
		if (controls.length) out.push({ name: group.name, controls });
	}
	const rest = pg.controls.filter((c) => !used.has(c.prop));
	if (rest.length) out.push({ name: REST_GROUP, controls: rest });
	return out;
}

/** The groups with only the controls whose name contains what was typed in the filter, case-insensitive. */
export function filterGroups(groups: ControlGroup[], query: string): ControlGroup[] {
	const q = query.trim().toLowerCase();
	if (!q) return groups;
	return groups
		.map((g) => ({ ...g, controls: g.controls.filter((c) => c.prop.toLowerCase().includes(q)) }))
		.filter((g) => g.controls.length > 0);
}

const empty = (v: unknown) => v === undefined || v === null || v === "";
const same = (a: unknown, b: unknown) =>
	(empty(a) && empty(b)) || a === b || JSON.stringify(a) === JSON.stringify(b);

/**
 * The starting value of a prop: the one of its control or, without a control (a shortcut sets it), the one of the
 * start.
 */
function initialOf(pg: Pg, initial: State, prop: string): unknown {
	return prop in initial ? initial[prop] : pg.start.props?.[prop];
}

/**
 * The props with a value different from the starting one, in the order of the controls and, after them, the ones
 * without a control. A prop turned off by a rule does not count: it is not passed to the component and does not appear
 * in the code.
 */
export function changedProps(pg: Pg, state: State): string[] {
	const initial = initialState(pg);
	const off = disabledProps(pg, state);
	const props = [
		...pg.controls.map((c) => c.prop),
		...Object.keys(state).filter((p) => !pg.controls.some((c) => c.prop === p)),
	];
	return props.filter((prop) => !(prop in off) && !same(state[prop], initialOf(pg, initial, prop)));
}

/** The state with one prop back at its starting value. */
export function resetProp(pg: Pg, state: State, prop: string): State {
	const initial = initialState(pg);
	const next = { ...state };
	if (prop in initial) next[prop] = initial[prop];
	else delete next[prop];
	return next;
}

/** The longest that a changed prop is written in its label; anything beyond is cut with an ellipsis. */
const CHANGE_MAX = 34;
const cut = (text: string) => {
	const flat = text.replace(/\s+/g, " ");
	return flat.length > CHANGE_MAX ? `${flat.slice(0, CHANGE_MAX - 1).trimEnd()}…` : flat;
};

/**
 * How a changed prop is written in the code, in short, for its label: `size="lg"`, `icon={Mail01}`, `loading`,
 * `striped={false}`. A prop that was left without a value, `sin label`.
 */
export function changeLabel(pg: Pg, state: State, prop: string): string {
	const control = pg.controls.find((c) => c.prop === prop);
	const value = state[prop];
	if (empty(value)) return `sin ${prop}`;
	if (control?.kind === "text" && prop === "children" && pg.start.children !== undefined)
		return cut(`children: ${String(value)}`);
	if (value === true) return prop;
	if (control?.kind === "content") {
		const code = control.options.find((o) => o.label === value)?.code;
		return cut(`${prop}={${code ?? String(value)}}`);
	}
	if (control?.kind === "choice" && control.coerce && /^(true|false|\d+(\.\d+)?)$/.test(String(value)))
		return `${prop}={${String(value)}}`;
	if (typeof value === "string")
		return cut(ICON_KEY.test(prop) && /^[A-Z]/.test(value) ? `${prop}={${value}}` : `${prop}="${value}"`);
	return cut(`${prop}={${codeOfValue(value, prop)}}`);
}

/** The state when a shortcut is chosen: its props over the starting values, not over the current ones. */
export function shortcutState(pg: Pg, shortcut: Shortcut): State {
	const state: State = { ...initialState(pg) };
	for (const [prop, value] of Object.entries(shortcut.props)) {
		const control = pg.controls.find((c) => c.prop === prop);
		if (control?.kind === "content") {
			// A content value is stored by the label of its option
			const json = JSON.stringify(value);
			state[prop] = control.options.find(
				(o) => o.label === value || JSON.stringify(o.value) === json,
			)?.label;
		} else if (control?.kind === "choice" && control.coerce) state[prop] = String(value);
		else state[prop] = value;
	}
	return state;
}

/** A shortcut stays chosen while the props that it set do not change. */
export function shortcutHolds(pg: Pg, state: State, shortcut: Shortcut): boolean {
	const target = shortcutState(pg, shortcut);
	return Object.keys(shortcut.props).every((prop) => same(state[prop], target[prop]));
}

/** The lines of the code (from 1) where the changed props are written, without repeats and in order. */
export function highlightOf(lines: Record<string, number[]>, changed: string[]): number[] {
	return [...new Set(changed.flatMap((prop) => lines[prop] ?? []))].sort((a, b) => a - b);
}

/** «Sin cambios», «1 cambio», «3 cambios». */
export const changesText = (n: number) => (n === 0 ? "Sin cambios" : n === 1 ? "1 cambio" : `${n} cambios`);

/** «1 cambiada», «2 cambiadas»: el recuento de un grupo. */
export const groupChangesText = (n: number) => (n === 1 ? "1 cambiada" : `${n} cambiadas`);

/** «1 prop», «4 props». */
export const propsText = (n: number) => (n === 1 ? "1 prop" : `${n} props`);

/** The reason for a control that is off, as shown in its `hint`: «No aplica: » and the reason of the rule. */
export const reasonText = (reason: string) =>
	`No aplica: ${reason.charAt(0).toLowerCase()}${reason.slice(1)}`;
