// The demo of the home hero: what each step of the loop changes. Pure, so the order and the result of every step are
// tested without a browser; the islands (`HomeStage`, `HomeColumn`) only run it on a timer and paint the state.

export interface DemoState {
	toggle: boolean;
	typed: string;
	slider: number;
	check: boolean;
	tab: string;
	progress: number;
	saving: boolean;
	paid: boolean;
	goal: number;
	follower: number;
}

export const INITIAL: DemoState = {
	toggle: true,
	typed: "",
	slider: 40,
	check: false,
	tab: "resumen",
	progress: 20,
	saving: false,
	paid: false,
	goal: 320,
	follower: 0,
};

export const TABS = [
	{ id: "resumen", label: "Resumen" },
	{ id: "movimientos", label: "Movimientos" },
	{ id: "ajustes", label: "Ajustes" },
];
export const WORDS = ["fecha", "aviso", "tabla"];
export const FOLLOWERS = ["Ada", "Linus", "Grace"];
export const GOAL = 500;

export type StepId =
	"toggle" | "input" | "slider" | "check" | "tabs" | "progress" | "button" | "badge" | "goal" | "alert";

/** The order the pointer visits the cards on a wide screen. */
export const STEPS: readonly StepId[] = [
	"toggle",
	"input",
	"slider",
	"alert",
	"check",
	"tabs",
	"button",
	"progress",
	"goal",
	"badge",
];
/** The cards of the narrow layout, which has no pointer. */
export const COLUMN_STEPS: readonly StepId[] = ["toggle", "slider", "progress", "goal", "check"];

/** The tab the pointer goes to next. */
export const nextTab = (tab: string): string =>
	TABS[(TABS.findIndex((t) => t.id === tab) + 1) % TABS.length]?.id ?? "resumen";

/** The state after a step. `round` counts full loops, so the typed word changes from one to the next. */
export function act(state: DemoState, step: StepId, round = 0): DemoState {
	switch (step) {
		case "toggle":
			return { ...state, toggle: !state.toggle };
		case "input":
			return { ...state, typed: WORDS[round % WORDS.length] ?? "" };
		case "slider":
			return { ...state, slider: state.slider === 40 ? 75 : 40 };
		case "check":
			return { ...state, check: !state.check };
		case "tabs":
			return { ...state, tab: nextTab(state.tab) };
		case "progress":
			return { ...state, progress: state.progress >= 95 ? 20 : state.progress + 25 };
		case "button":
			return { ...state, saving: true };
		case "badge":
			return { ...state, paid: !state.paid };
		case "goal":
			return { ...state, goal: state.goal >= GOAL ? 320 : Math.min(GOAL, state.goal + 60) };
		case "alert":
			return { ...state, follower: (state.follower + 1) % FOLLOWERS.length };
	}
}
