// Site theme in three states (design §8): `localStorage` holds "light", "dark" or nothing, which means following the
// system. The <head> script (ThemeScript.astro) applies the same rule before the first paint; this is the browser side
// afterwards: choosing, telling whoever shows it (`regula:theme` event) and following the system while nothing is chosen.

export type ThemeChoice = "system" | "light" | "dark";

/** The three options with their visible names, shared by the header selector and the mobile menu. */
export const THEME_OPTIONS: { value: ThemeChoice; label: string }[] = [
	{ value: "system", label: "Sistema" },
	{ value: "light", label: "Claro" },
	{ value: "dark", label: "Oscuro" },
];

const KEY = "regula-theme";
const EVENT = "regula:theme";
const darkQuery = () => matchMedia("(prefers-color-scheme: dark)");

/** The stored choice, or "system" when nothing is stored. */
export function themeChoice(): ThemeChoice {
	let stored: string | null = null;
	try {
		stored = localStorage.getItem(KEY);
	} catch {}
	return stored === "light" || stored === "dark" ? stored : "system";
}

/** Whether the page is dark right now. */
export const isDark = () => document.documentElement.classList.contains("dark-mode");

function paint(dark: boolean) {
	document.documentElement.classList.toggle("dark-mode", dark);
	window.dispatchEvent(new CustomEvent(EVENT));
}

/** Applies a choice and remembers it; "system" clears the stored one and follows the system preference. */
export function setTheme(choice: ThemeChoice) {
	try {
		if (choice === "system") localStorage.removeItem(KEY);
		else localStorage.setItem(KEY, choice);
	} catch {}
	// The header selector's CSS reads `data-theme-choice` (the <head> script sets it before the first paint)
	document.documentElement.dataset.themeChoice = choice;
	paint(choice === "system" ? darkQuery().matches : choice === "dark");
}

/** Calls `fn` whenever the theme changes, by choice or by the system. Returns how to stop listening. */
export function onThemeChange(fn: () => void): () => void {
	window.addEventListener(EVENT, fn);
	return () => window.removeEventListener(EVENT, fn);
}

let watching = false;
/** Follows system preference changes while the choice is "system". Calling it once is enough. */
export function followSystem() {
	if (watching) return;
	watching = true;
	darkQuery().addEventListener("change", (e) => {
		if (themeChoice() === "system") paint(e.matches);
	});
}
