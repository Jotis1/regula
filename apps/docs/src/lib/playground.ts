// Engine of the interactive example of the component page (design D3 of docs-site-with-own-components). The controls
// come from the table of props (`propsOf`): a select for each prop with a closed set of values, a toggle for each
// boolean, a number field for each number and an icon picker for each icon prop. The tweaks of each component (range of
// a number, prepared content, hidden props) and its start are written in its `Start`.

import { astroPage, crossesAstro, isLive } from "./client-code";
import { type Constant, constantOf } from "./constants";
import type { Lang } from "./i18n";
import type { PlaygroundTexts } from "./i18n/es/playground";
import type { PropRow } from "./props";

/** A prop value that crosses from Astro to the island. */
export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

/** A prepared value for a prop that receives content (a node, a list, an object) and the JSX that writes it. */
export interface ContentOption {
	label: string;
	/** What is passed to the component. */
	value: unknown;
	/** How it is written in the copyable code: `<Avatar initials="AD" />`, `[{ ... }]`. */
	code: string;
	/** What the code needs over the component: a component of its own, when it uses a hook. */
	setup?: string;
	/**
	 * What the code needs to import besides the component: names of @jotis-me/react or, by module,
	 * `{ "@jotis-me/assets/logos": ["SocialGoogleLogo"] }`.
	 */
	imports?: string[] | Record<string, string[]>;
}

export type Control =
	/** `optional`: without a value the component does something else, so it starts empty and can be emptied again. */
	| { kind: "choice"; prop: string; values: string[]; default?: string; coerce?: boolean; optional?: true }
	| { kind: "toggle"; prop: string; default: boolean }
	| { kind: "number"; prop: string; min?: number; max?: number; step?: number; default?: number }
	/** `required`: the component needs the prop, so the panel does not offer to remove it. */
	| { kind: "icon"; prop: string; required?: true }
	| { kind: "content"; prop: string; options: ContentOption[]; required?: true }
	/** A text field, for the props that are free text (`label`, `hint`) and for the text between the tags. */
	| { kind: "text"; prop: string };

/** Tweak of a prop of a component over the control that would come from its type. */
export type Tweak =
	| { kind: "hidden" }
	/** A native attribute that the table does not have (`disabled` in Button), or a prop that would not have this control. */
	| { kind: "toggle" }
	| { kind: "text" }
	| { kind: "number"; min?: number; max?: number; step?: number }
	/**
	 * A select with these values, for a prop whose type is an alias that the table does not expand
	 * (`ChartLegendPosition`).
	 */
	| { kind: "choice"; values: string[]; coerce?: boolean }
	| { kind: "icon" }
	| { kind: "content"; options: ContentOption[] };

/**
 * What each prop is worth: text (selects, icons, and content by its label), boolean or number in the controls; whatever
 * a shortcut sets in the others (an object, for example). `undefined`: no value.
 */
export type State = Record<string, unknown>;

/**
 * An incompatibility rule: when the current props meet `when`, the ones in `disable` do not apply. In `when`, `true` is
 * "has some value", `null` "has no value", a list is "is one of these" and any other value, "is equal to". A value of a
 * content control goes by the label of its option.
 */
export interface Rule {
	when: Record<string, unknown>;
	disable: string[];
	/**
	 * Props that are needed when the rule applies (the `label` of an icon-only button), unless they already have a
	 * value.
	 */
	set?: Record<string, unknown>;
	/** Why they do not apply: it is shown below the control that is off, and announced. */
	reason: string;
}

/** A collapsible group of controls of the inspector: its name and the props that it has, in order. */
export interface Group {
	name: string;
	props: string[];
}

/**
 * A shortcut: a real use of the component, with the props that define it. It is chosen in the dropdown of shortcuts.
 */
export interface Shortcut {
	label: string;
	props: Record<string, unknown>;
}

export interface Start {
	/** Minimum props for the component to be painted in a way that makes sense. */
	props?: Record<string, unknown>;
	/** Props that only the page in English gives: a catalogue that does not come with `RegulaMessages`. */
	english?: Record<string, unknown>;
	/** Text between the tags. */
	children?: string;
	/**
	 * Height of the frame, in px, for the components that fill their parent (`absolute inset-0`, like
	 * BackgroundPattern): without it, their parent has no size and they are not seen. With a frame, the playground does
	 * not add its background grid.
	 */
	fill?: number;
	/**
	 * The real width on a desktop, in px, of a component that takes the whole page (HeaderNav, Footer): its canvas has the
	 * width of the example, with the controls below, and shows it at that width or at the width of a phone.
	 */
	wide?: number;
	/** Over the whole window it stays at the top, as in a page, and not in the middle: its menus open below. */
	atTop?: true;
	/** Taller than half of a phone: there, its canvas shows it whole and goes away with the scroll. */
	tall?: true;
	/** Tweaks by prop: range of a number, prepared content, props that do not move. */
	tweaks?: Record<string, Tweak>;
	/** Props that are incompatible with each other. */
	rules?: Rule[];
	/**
	 * The collapsible groups of the inspector (design D3 of redesign-docs-site-v2), in order: the first one starts
	 * open. Without `groups`, a single group «Propiedades» with all the controls (`groupsOf`, in
	 * `./playground-inspector`).
	 */
	groups?: Group[];
	/** The shortcuts of the list: real uses that take two or more props. One prop is already a control. */
	shortcuts?: Shortcut[];
	/**
	 * «Esto sí, esto no» pairs of «Cuándo usarlo» and «Evita» (design D3 of redesign-docs-site-v2): the start gives the
	 * specimens and the card of the component, the text. They do not cross to the island of the interactive example.
	 */
	examples?: ExamplePair[];
}

/**
 * A component painted in an example card, as data: its name (by default, the one of the start), its props (icons by
 * their name, as in `props`) and its text. A prop that receives a node (`actions`) is written the same way: a specimen
 * or a list of them.
 */
export interface Specimen {
	component?: string;
	props?: Record<string, unknown>;
	children?: string;
}

/** One side of a pair: what is painted and the sentence of the card that explains it. */
export interface ExampleSide {
	/**
	 * A sentence of the component's guide card, letter by letter (with its Markdown marks): it is the caption of the
	 * example card.
	 */
	caption: string;
	specimens: Specimen[];
	/** Maximum width of the specimens, in px (fields, empty states). */
	width?: number;
	/** Height of the frame, in px, for what fills its parent (a `Modal` with `contained`). */
	frame?: number;
}

export interface ExamplePair {
	/**
	 * The section of the page where it goes.
	 * @default "uso"
	 */
	section?: "uso" | "evita";
	do: ExampleSide;
	dont: ExampleSide;
}

export interface Playground {
	name: string;
	start: Start;
	controls: Control[];
	interactive: boolean;
	/** On a dark background, like its examples (Stream). */
	dark: boolean;
	/** How a constant with the value of each prop is typed (`constantTypes`): the long ones go out of the component. */
	types?: Record<string, string> | undefined;
}

/**
 * Props that are not moved from the playground: the controlled and state ones (open, value, focus, enter and exit
 * animations) and `contained`, which only serves to paint a layer inside a box.
 */
export const EXCLUDED = new Set([
	"open",
	"defaultOpen",
	"checked",
	"defaultChecked",
	"defaultValue",
	"autoFocus",
	"contained",
	"state",
	"motion",
]);

/**
 * Props that change nothing of what is seen: names for screen readers, the text of an image, the level of a heading and
 * when an image loads. They stay in the table of props, and in the code when the start gives them.
 */
const UNSEEN = /^(aria-.+|alt|imageAlt|headingLevel)$/;

/**
 * Text props that are not typed by hand in the example: classes, identifiers, form names, addresses and values. Neither
 * they nor the ones that start with `default` or `selected` have a text field.
 */
const NOT_TEXT = new Set([
	"className",
	"id",
	"name",
	"form",
	"autoComplete",
	"href",
	"target",
	"src",
	"poster",
	"cover",
	"value",
	"accept",
	"source",
	"color",
	"aria-labelledby",
	"copyAttribute",
	"account",
	"segment",
]);

/**
 * The `ReactNode` props that are usually a text: they have a text field. The others (`actions`, `media`) expect nodes.
 */
const TEXT_NODE =
	/^(label|hint|title|subtitle|description|caption|prefix|note|text|quote|supporting|tagline|eyebrow)$/;

/** A free text prop: `string` (except the technical ones) or a `ReactNode` that is usually a text. */
function isText(row: PropRow, given: unknown): boolean {
	if (given !== undefined && typeof given !== "string") return false;
	if (row.type === "string")
		return !NOT_TEXT.has(row.name) && !/^(default|selected)[A-Z]|Href$/.test(row.name);
	if (row.type !== "ReactNode" && row.type !== "string | ReactNode") return false;
	return TEXT_NODE.test(row.name) || (typeof given === "string" && row.name !== "children");
}

/** The icon props. In the example they are written with the name of the component (`"Plus"`), which crosses as text. */
const ICON_PROP = /^icon(Leading|Trailing|Only)?$/;

/** The keys that carry an icon, also inside objects and lists (`{ icon: "Plus" }`). */
export const ICON_KEY = /^(icon|iconLeading|iconTrailing|iconOnly|trailing)$/;
const ICON_IN_JSON = /"(icon|iconLeading|iconTrailing|iconOnly|trailing)":"([A-Z][A-Za-z0-9]*)"/g;

/** The icon components that a value names (in an icon prop, or inside an object or list). */
export function iconNamesIn(prop: string, value: unknown): string[] {
	if (typeof value === "string") return ICON_KEY.test(prop) && /^[A-Z]/.test(value) ? [value] : [];
	if (value === null || typeof value !== "object") return [];
	return [...JSON.stringify(value).matchAll(ICON_IN_JSON)].map((m) => m[2] as string);
}

const unquote = (v: string) => v.replace(/^"|"$/g, "");

// A function has no JSON: without the check, any of them would be the same as no value
const same = (a: unknown, b: unknown) =>
	a === b || (JSON.stringify(a) !== undefined && JSON.stringify(a) === JSON.stringify(b));

/** A value as JS for the copyable code: keys without quotes and the icons as identifiers. */
export function codeOfValue(value: unknown, key = "", indent = 0): string {
	const pad = "\t".repeat(indent + 1);
	const end = "\t".repeat(indent);
	const k = (name: string) => (/^[A-Za-z_$][\w$]*$/.test(name) ? name : JSON.stringify(name));
	if (typeof value === "string")
		return ICON_KEY.test(key) && /^[A-Z]/.test(value) ? value : JSON.stringify(value);
	if (value === null || typeof value !== "object") return JSON.stringify(value);
	const one = Array.isArray(value)
		? `[${value.map((x) => codeOfValue(x, key)).join(", ")}]`
		: `{ ${Object.entries(value)
				.map(([n, x]) => `${k(n)}: ${codeOfValue(x, n)}`)
				.join(", ")} }`;
	if (one.length <= 64) return one;
	if (Array.isArray(value))
		return `[\n${value.map((x) => `${pad}${codeOfValue(x, key, indent + 1)},`).join("\n")}\n${end}]`;
	return `{\n${Object.entries(value)
		.map(([n, x]) => `${pad}${k(n)}: ${codeOfValue(x, n, indent + 1)},`)
		.join("\n")}\n${end}}`;
}

/** A prepared value that is only data: its code is written from it. */
export const prepared = (label: string, value: unknown): ContentOption => ({
	label,
	value,
	code: codeOfValue(value),
});

/**
 * The controls of a component from its table of props and its tweaks. A union only gives a select if all its values are
 * strings; a `number`, a number field; an icon prop, an icon picker; the other types (functions, nodes, lists) only
 * have a control if the tweak gives them prepared content.
 */
export function controlsOf(
	rows: PropRow[],
	texts: Pick<PlaygroundTexts, "error" | "default">,
	tweaks: Record<string, Tweak> = {},
	startProps: Record<string, unknown> = {},
	/** The text between the tags of the start: with it, there is a `children` text field. */
	children?: string,
): Control[] {
	const controls: Control[] = [];
	// The text between the tags, unless a tweak gives it prepared content or hides it
	if (children !== undefined && !tweaks.children) controls.push({ kind: "text", prop: "children" });
	// `value` is state when the component reports its changes; in one that only displays (ProgressBar), it is a piece
	// of data
	const controlled = rows.some((r) => r.name === "onChange");
	for (const row of rows) {
		const tweak = tweaks[row.name];
		if (tweak?.kind === "text") {
			controls.push({ kind: "text", prop: row.name });
			continue;
		}
		const required = row.required ? { required: true as const } : {};
		const optional =
			!row.required && row.defaultValue === undefined && startProps[row.name] === undefined
				? { optional: true as const }
				: {};
		// A content or select tweak wins over the exclusion: a controlled prop of a component can offer prepared
		// values, and a prop excluded by its name can be something else (`state` in StreamPoll is the one of the poll)
		const declared = tweak?.kind === "content" || tweak?.kind === "choice";
		if (
			!declared &&
			(EXCLUDED.has(row.name) ||
				UNSEEN.test(row.name) ||
				(row.name === "loading" && /lazy/.test(row.type)) ||
				(controlled && (row.name === "value" || row.name === "selected")))
		)
			continue;
		if (tweak?.kind === "hidden") continue;
		// `error` (`string | boolean`) is handled as prepared content: without error or with a message
		if (!tweak && row.name === "error" && /boolean/.test(row.type)) {
			const { label, value } = texts.error;
			controls.push({ kind: "content", prop: "error", options: [prepared(label, value)] });
			continue;
		}
		if (tweak?.kind === "content") {
			// The start value is the first option: without it, a content control with nothing chosen would remove the
			// prop
			const given = startProps[row.name];
			const options =
				given === undefined || tweak.options.some((o) => same(o.value, given) || o.label === given)
					? tweak.options
					: [prepared(texts.default, given), ...tweak.options];
			controls.push({ kind: "content", prop: row.name, options, ...required });
			continue;
		}
		if (tweak?.kind === "choice") {
			const d = row.defaultValue === undefined ? undefined : unquote(row.defaultValue);
			controls.push({
				kind: "choice",
				prop: row.name,
				values: tweak.values,
				...(tweak.coerce ? { coerce: true } : {}),
				...(d === undefined ? {} : { default: d }),
				...optional,
			});
			continue;
		}
		if (
			tweak?.kind === "icon" ||
			(!tweak &&
				ICON_PROP.test(row.name) &&
				!/^"[^"]*"( - "[^"]*")*$/.test(row.type) &&
				row.type !== "boolean")
		) {
			controls.push({ kind: "icon", prop: row.name, ...required });
			continue;
		}
		const def = row.defaultValue === undefined ? undefined : unquote(row.defaultValue);
		if (row.type === "boolean") {
			controls.push({ kind: "toggle", prop: row.name, default: def === "true" });
			continue;
		}
		if (row.type === "number" || row.type === "string | number") {
			const range = tweak?.kind === "number" ? tweak : {};
			const num = def === undefined || Number.isNaN(Number(def)) ? undefined : Number(def);
			// The field rounds to its step: a start value of 4.5 needs steps of 0.1
			const decimals = String(startProps[row.name] ?? "").match(/^-?\d+\.(\d+)$/)?.[1]?.length;
			controls.push({
				kind: "number",
				prop: row.name,
				...(decimals ? { step: Number((10 ** -decimals).toFixed(decimals)) } : {}),
				...range,
				...(num === undefined ? {} : { default: num }),
			});
			continue;
		}
		// Unions of literals: texts, `false`, `true` or numbers (`false | "right" | "bottom"`, `4 - 6`)
		const parts = row.type.split(/ [|-] /);
		const literal = (p: string) => /^"[^"]*"$/.test(p) || /^(false|true|\d+(\.\d+)?)$/.test(p);
		if (!tweak && isText(row, startProps[row.name])) {
			if (!controls.some((c) => c.prop === row.name)) controls.push({ kind: "text", prop: row.name });
			continue;
		}
		if (parts.length > 1 && parts.every(literal)) {
			const values = parts.map(unquote);
			// A default worked out from other props is an expression, not a value to choose
			const computed = def !== undefined && !values.includes(def);
			controls.push({
				kind: "choice",
				prop: row.name,
				values,
				default: computed ? undefined : def,
				...(computed ? { optional: true as const } : optional),
				...(parts.some((p) => !p.startsWith('"')) ? { coerce: true } : {}),
			});
		}
	}
	// The native attributes, after the props of the component
	for (const [prop, tweak] of Object.entries(tweaks)) {
		if (rows.some((r) => r.name === prop)) continue;
		if (tweak.kind === "toggle") controls.push({ kind: "toggle", prop, default: false });
		else if (tweak.kind === "text" || tweak.kind === "number") controls.push({ ...tweak, prop });
	}
	return controls;
}

/**
 * The value that each control starts with: the one of the start, its default value, none if it can, or the first one.
 */
export function initialState(pg: Pick<Playground, "start" | "controls">): State {
	const state: State = {};
	for (const c of pg.controls) {
		const given = pg.start.props?.[c.prop];
		switch (c.kind) {
			case "toggle":
				state[c.prop] = typeof given === "boolean" ? given : c.default;
				break;
			case "choice":
				state[c.prop] =
					typeof given === "string" ? given : (c.default ?? (c.optional ? undefined : c.values[0]));
				break;
			case "number":
				state[c.prop] = typeof given === "number" ? given : c.default;
				break;
			case "icon":
				state[c.prop] = typeof given === "string" ? given : undefined;
				break;
			case "content":
				// Starts at the option whose value is the one of the start, if there is one
				state[c.prop] =
					given === undefined
						? undefined
						: c.options.find((o) => same(o.value, given) || o.label === given)?.label;
				break;
			case "text":
				state[c.prop] = isChildrenText(pg, c)
					? pg.start.children
					: typeof given === "string"
						? given
						: undefined;
				break;
		}
	}
	return state;
}

/** The text field of the text between the tags: it is not a prop, `childrenOf` gives it. */
const isChildrenText = (pg: Pick<Playground, "start">, c: Control | undefined) =>
	c?.kind === "text" && c.prop === "children" && pg.start.children !== undefined;

/**
 * The value of a prop according to its control: the one of the content option, the number or the text; `undefined` if
 * it has none.
 */
function resolveValue(c: Control | undefined, value: State[string]): unknown {
	if (value === undefined || value === "") return undefined;
	if (c?.kind === "content") return c.options.find((o) => o.label === value)?.value;
	if (c?.kind === "choice" && c.coerce && typeof value === "string") {
		if (value === "false") return false;
		if (value === "true") return true;
		if (/^\d+(\.\d+)?$/.test(value)) return Number(value);
	}
	return value;
}

const has = (v: unknown) => v !== undefined && v !== null && v !== false && v !== "";
const matches = (when: unknown, value: unknown) =>
	when === null
		? !has(value)
		: when === true
			? has(value)
			: Array.isArray(when)
				? when.includes(value)
				: when === value;

/** The rules that apply with what the props are worth now. */
function activeRules(pg: Pick<Playground, "start" | "controls">, state: State): Rule[] {
	const rules = pg.start.rules;
	if (!rules?.length) return [];
	const current = rawProps(pg, state);
	const content = new Set(pg.controls.filter((c) => c.kind === "content").map((c) => c.prop));
	return rules.filter((rule) =>
		Object.entries(rule.when).every(
			([prop, when]) =>
				matches(when, current[prop]) || (content.has(prop) && matches(when, state[prop])),
		),
	);
}

/** The props turned off by the rules with what they are worth now, and the reason for each one. */
export function disabledProps(
	pg: Pick<Playground, "start" | "controls">,
	state: State,
): Record<string, string> {
	const out: Record<string, string> = {};
	for (const rule of activeRules(pg, state))
		for (const prop of rule.disable) out[prop] = out[prop] ? `${out[prop]} ${rule.reason}` : rule.reason;
	return out;
}

/** The start with the state on top, without removing anything: it is what the rules look at. */
function rawProps(pg: Pick<Playground, "start" | "controls">, state: State): Record<string, unknown> {
	const byProp = new Map(pg.controls.map((c) => [c.prop, c]));
	const props: Record<string, unknown> = { ...pg.start.props };
	for (const [prop, value] of Object.entries(state)) {
		const control = byProp.get(prop);
		if (isChildrenText(pg, control)) continue;
		// A shortcut can empty a prop without a control (the `placeholder` of the start)
		if (!control && value === "") {
			delete props[prop];
			continue;
		}
		const v = resolveValue(control, value);
		if (v !== undefined) props[prop] = v;
		// An icon, number or content control without a value removes the prop of the start
		else if (control && control.kind !== "toggle" && control.kind !== "choice") delete props[prop];
	}
	return props;
}

/**
 * The props it is painted with: the start with the controls on top (the ones without a value are not passed), without
 * the ones that some rule turns off and with the ones that those rules ask for.
 */
export function propsFor(pg: Pick<Playground, "start" | "controls">, state: State): Record<string, unknown> {
	const props = rawProps(pg, state);
	for (const prop of Object.keys(disabledProps(pg, state))) delete props[prop];
	for (const rule of activeRules(pg, state))
		for (const [prop, value] of Object.entries(rule.set ?? {}))
			if (!has(props[prop])) props[prop] = value;
	return props;
}

/** The example with what its module of the client prepares (nodes, dates), which does not cross from Astro. */
export const withTweaks = (
	pg: Playground,
	rows: PropRow[],
	texts: PlaygroundTexts,
	tweaks?: Record<string, Tweak>,
): Playground =>
	tweaks
		? {
				...pg,
				controls: controlsOf(
					rows,
					texts,
					{ ...pg.start.tweaks, ...tweaks },
					pg.start.props,
					pg.start.children,
				),
			}
		: pg;

/** The text between the tags, unless a rule turns it off (`children` in its `disable`). */
export function childrenOf(pg: Pick<Playground, "start" | "controls">, state: State): string | undefined {
	if ("children" in disabledProps(pg, state) || pg.start.children === undefined) return undefined;
	// With a text field, whatever was typed in it
	const typed = pg.controls.some((c) => isChildrenText(pg, c));
	return typed ? (typeof state.children === "string" ? state.children : "") : pg.start.children;
}

/** How a prop is written: `prop`, `prop="text"` or `prop={expression}`. If there is prepared code, it is that one. */
/** A text of several lines, as it is written in the code. */
const template = (text: string) => `\`${text.replace(/[\\`]|\$\{/g, "\\$&")}\``;

const attr = (prop: string, value: unknown, code?: string) => {
	if (code !== undefined) return `${prop}={${code.replaceAll("\n", "\n\t")}}`;
	if (value === true) return prop;
	if (typeof value === "string" && ICON_KEY.test(prop) && /^[A-Z]/.test(value)) return `${prop}={${value}}`;
	if (typeof value === "string" && !/["\n{}]/.test(value)) return `${prop}="${value}"`;
	return `${prop}={${codeOfValue(value, prop).replaceAll("\n", "\n\t")}}`;
};

const REACT = "@jotis-me/react";
const UNTITLED = "@untitledui/icons";
const LOGOS = "@jotis-me/assets/logos";
/** The component of a logo: `SocialYoutubeLogo`, `IntegrationFigmaLogoGray`. */
export const LOGO_NAME = /^(App|Integration|Social|Store)[A-Z0-9]\w*Logo(Gray)?$/;

/** The imports of the code: the component, the icons and what the chosen content options ask for, by module. */
export function importsOf(
	pg: Pick<Playground, "name" | "start" | "controls">,
	state: State,
): Record<string, string[]> {
	const out: Record<string, Set<string>> = { [REACT]: new Set([pg.name]) };
	// The icons that are painted, in an icon prop or inside an object or a list
	for (const [prop, value] of Object.entries(propsFor(pg, state)))
		for (const name of iconNamesIn(prop, value)) {
			const module = LOGO_NAME.test(name) ? LOGOS : UNTITLED;
			const set = out[module] ?? new Set<string>();
			out[module] = set;
			set.add(name);
		}
	const off = disabledProps(pg, state);
	for (const c of pg.controls) {
		if (c.kind !== "content" || c.prop in off) continue;
		const imports = c.options.find((o) => o.label === state[c.prop])?.imports;
		const byModule = Array.isArray(imports) ? { [REACT]: imports } : (imports ?? {});
		for (const [module, names] of Object.entries(byModule)) {
			const set = out[module] ?? new Set<string>();
			out[module] = set;
			for (const name of names) set.add(name);
		}
	}
	const sorted = (module: string, names: Set<string>) =>
		[...names].sort((x, y) =>
			module === REACT && x === pg.name
				? -1
				: module === REACT && y === pg.name
					? 1
					: x.localeCompare(y),
		);
	return Object.fromEntries(Object.entries(out).map(([m, names]) => [m, sorted(m, names)]));
}

/**
 * The JSX of what is seen: the props of the start and the ones of the controls that are not at their default value. A
 * boolean at `false` without a default value of `true` is not written.
 */
export function jsxOf(pg: Pick<Playground, "name" | "start" | "controls">, state: State, extra = ""): string {
	return jsxLines(pg, state, extra).code;
}

/**
 * The JSX and on which of its lines (from 1) each prop is written, to highlight the ones of the changed props. The text
 * between the tags goes as `children`.
 */
export function jsxLines(
	pg: Pick<Playground, "name" | "start" | "controls" | "types">,
	state: State,
	extra = "",
): { code: string; lines: Record<string, number[]>; constants: Constant[] } {
	const constants: Constant[] = [];
	const byProp = new Map(pg.controls.map((c) => [c.prop, c]));
	const attrs: string[] = extra ? [extra] : [];
	const owners: (string | undefined)[] = extra ? [undefined] : [];
	// A content control over `children` writes its code between the tags, not as an attribute
	const childrenControl = byProp.get("children");
	const childCode =
		childrenControl?.kind === "content"
			? childrenControl.options.find((o) => o.label === state.children)?.code
			: undefined;
	for (const c of pg.controls) {
		const setup = c.kind === "content" && c.options.find((o) => o.label === state[c.prop])?.setup;
		if (setup) constants.push({ name: c.prop, code: setup, types: [] });
	}
	for (const [prop, value] of Object.entries(propsFor(pg, state))) {
		const c = byProp.get(prop);
		if (prop === "children" && c?.kind === "content") continue;
		if ((c?.kind === "toggle" || c?.kind === "number") && value === c.default) continue;
		if (
			c?.kind === "choice" &&
			(c.coerce ? String(value) === c.default : value === (c.default ?? undefined))
		)
			continue;
		if (value === undefined) continue;
		// A `false` is only written if it removes a default value of `true` or if it was chosen in a select
		if (value === false && c?.kind !== "choice" && !(c?.kind === "toggle" && c.default)) continue;
		const code = c?.kind === "content" ? c.options.find((o) => o.label === state[prop])?.code : undefined;
		// A long list with a type of the package goes over the component, in a constant
		const text = code ?? (value !== null && typeof value === "object" ? codeOfValue(value, prop) : "");
		const constant =
			typeof value === "string" && value.includes("\n") && (!code || code === JSON.stringify(value))
				? { name: prop, code: `const ${prop} = ${template(value)};`, types: [] }
				: constantOf(prop, text, pg.types ?? {});
		if (constant) constants.push(constant);
		attrs.push(attr(prop, value, constant?.name ?? code));
		owners.push(prop);
	}
	const { name } = pg;
	const children = childCode ?? childrenOf(pg, state);
	const oneLine = `<${[name, ...attrs].join(" ")}`;
	const lines: Record<string, number[]> = {};
	if (oneLine.length + (children?.length ?? 0) <= 72 && !oneLine.includes("\n")) {
		// On one line: all the props go on the first one
		for (const prop of owners) if (prop) lines[prop] = [1];
		if (children !== undefined) lines.children = [1];
		return {
			code: children === undefined ? `${oneLine} />` : `${oneLine}>${children}</${name}>`,
			lines,
			constants,
		};
	}
	// One prop per line (or on several, if its value takes more than one)
	let at = 2;
	attrs.forEach((a, i) => {
		const count = a.split("\n").length;
		const prop = owners[i];
		if (prop) lines[prop] = Array.from({ length: count }, (_, k) => at + k);
		at += count;
	});
	// Without props, the tag closes on its line: `<ToastProvider>` and not `<ToastProvider` with an empty line
	const open = attrs.length ? `<${name}\n${attrs.map((a) => `\t${a}`).join("\n")}\n` : `<${name}`;
	if (children === undefined) return { code: `${open}/>`, lines, constants };
	lines.children = Array.from({ length: children.split("\n").length }, (_, k) => at + 1 + k);
	return { code: `${open}>\n\t${children.replaceAll("\n", "\n\t")}\n</${name}>`, lines, constants };
}

/**
 * Copyable code for Next.js and Astro: the import of @jotis-me/react and the JSX of what is seen. `lines` says on which
 * lines of each version (from 1) each prop goes.
 */
export function codeOf(
	pg: Playground,
	state: State,
	lang: Lang = "es",
): {
	next: string;
	astro: string;
	lines: { next: Record<string, number[]>; astro: Record<string, number[]> };
} {
	const next = jsxLines(pg, state);
	const types = [...new Set(next.constants.flatMap((c) => c.types))].sort().map((t) => `type ${t}`);
	const imp = Object.entries(importsOf(pg, state))
		.map(
			([module, names]) =>
				`import { ${[...names, ...(module === REACT ? types : [])].join(", ")} } from "${module}";`,
		)
		.join("\n");
	const code = [...next.constants.map((c) => c.code), next.code].join("\n");
	const live = isLive(code, pg.interactive && UNTITLED in importsOf(pg, state));
	// What does not go from an .astro file to React is a component of its own, in both
	const page = !crossesAstro(code, live);
	const astro = jsxLines(pg, state, pg.interactive || live ? "client:load" : "");
	const client = live ? '"use client";\n\n' : "";
	const top = [imp, ...next.constants.map((c) => c.code)].join("\n\n");
	// The lines of each constant, which are of its prop too, from the first of the imports
	const own: Record<string, number[]> = {};
	let at = imp.split("\n").length + 1;
	for (const c of next.constants) {
		const count = c.code.split("\n").length;
		own[c.name] = Array.from({ length: count }, (_, k) => at + k + 1);
		at += count + 1;
	}
	const head = top.split("\n").length;
	const shift = (lines: Record<string, number[]>, by: number, above: number) =>
		Object.fromEntries(
			Object.entries(lines).map(([prop, ns]) => [
				prop,
				[...(own[prop] ?? []).map((n) => n + above), ...ns.map((n) => n + by)],
			]),
		);
	const jsx = page
		? `export default function Page() {\n\treturn (\n\t\t${next.code.replaceAll("\n", "\n\t\t")}\n\t);\n}`
		: next.code;
	const above = client ? 2 : 0;
	return {
		next: `${client}${top}\n\n${jsx}`,
		astro: page
			? astroPage(pg.interactive || live ? " client:load" : "", lang)
			: `---\n${top}\n---\n\n${astro.code}`,
		// Before the JSX go the imports and a blank line; in Astro, also the two fences of the frontmatter
		lines: {
			next: shift(next.lines, head + 1 + above + (page ? 2 : 0), above),
			astro: page ? {} : shift(astro.lines, head + 3, 1),
		},
	};
}
