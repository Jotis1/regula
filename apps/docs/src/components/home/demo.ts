// The demo of the home hero: what each step of the loop changes. Pure, so the order and the result of every step are
// tested without a browser; the islands (`HomeStage`, `HomeColumn`) only run it on a timer and paint the state.

export interface DemoState {
	toggle: boolean;
	typed: string;
	slider: number;
	check: boolean;
	tab: string;
	saving: boolean;
	paid: boolean;
	follower: number;
	guests: number;
	/** The bar picked in the chart, if any. */
	bar: number | null;
	/** The card that changed because of the last action: it comes into focus along with the one in use. */
	result: ResultId | null;
}

/** Cards nobody clicks: they change as the result of using another one. */
export type ResultId = "alert" | "badge";

export const INITIAL: DemoState = {
	toggle: false,
	typed: "",
	slider: 40,
	check: false,
	tab: "resumen",
	saving: false,
	paid: false,
	follower: 0,
	guests: 2,
	bar: null,
	result: null,
};

export const TABS = [
	{ id: "resumen", label: "Resumen" },
	{ id: "movimientos", label: "Movimientos" },
	{ id: "ajustes", label: "Ajustes" },
];
export const WORDS = ["fecha", "aviso", "tabla"];
export const FOLLOWERS = ["Ada", "Linus", "Grace"];
export const WEEK = [18, 32, 24, 41, 29];
const MAX_GUESTS = 6;

export type StepId = "toggle" | "input" | "slider" | "check" | "tabs" | "button" | "number" | "chart";

/** The order the pointer visits the cards on a wide screen. */
export const STEPS: readonly StepId[] = [
	"toggle",
	"input",
	"slider",
	"check",
	"tabs",
	"button",
	"number",
	"chart",
];
/** The cards of the narrow layout, which has no pointer. */
export const COLUMN_STEPS: readonly StepId[] = ["toggle", "slider", "number", "chart", "check"];

/** The tab the pointer goes to next. */
export const nextTab = (tab: string): string =>
	TABS[(TABS.findIndex((t) => t.id === tab) + 1) % TABS.length]?.id ?? "resumen";

/** The bar the pointer goes to next. */
export const nextBar = (bar: number | null): number => (bar === null ? 3 : (bar + 3) % WEEK.length);

/** The state after a step. `round` counts full loops, so the typed word changes from one to the next. */
export function act(state: DemoState, step: StepId, round = 0): DemoState {
	switch (step) {
		case "toggle":
			// Turning the notifications on brings one
			return state.toggle
				? { ...state, toggle: false }
				: {
						...state,
						toggle: true,
						follower: (state.follower + 1) % FOLLOWERS.length,
						result: "alert",
					};
		case "input":
			return { ...state, typed: WORDS[round % WORDS.length] ?? "" };
		case "slider":
			return { ...state, slider: state.slider === 40 ? 75 : 40 };
		case "check":
			return { ...state, check: !state.check };
		case "tabs":
			return { ...state, tab: nextTab(state.tab) };
		case "button":
			return { ...state, saving: true, paid: false };
		case "number":
			return { ...state, guests: state.guests >= MAX_GUESTS ? INITIAL.guests : state.guests + 1 };
		case "chart":
			return { ...state, bar: nextBar(state.bar) };
	}
}

/** What saving leaves behind once the button stops loading. */
export const saved = (state: DemoState): DemoState => ({
	...state,
	saving: false,
	paid: true,
	result: "badge",
});
