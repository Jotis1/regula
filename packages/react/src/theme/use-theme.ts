"use client";

import { useSyncExternalStore } from "react";

/** `system` follows the system preference. */
export type ThemeChoice = "system" | "light" | "dark";

const EVENT = "regula:theme";
const root = () => document.documentElement;

const subscribe = (fn: () => void) => {
	window.addEventListener(EVENT, fn);
	return () => window.removeEventListener(EVENT, fn);
};
const read = () => (root().dataset.themeChoice as ThemeChoice | undefined) ?? "system";
const onServer = (): ThemeChoice => "system";

function setTheme(choice: ThemeChoice) {
	const key = root().dataset.themeKey ?? "theme";
	// Storage can be blocked: the theme still changes on this page
	try {
		if (choice === "system") localStorage.removeItem(key);
		else localStorage.setItem(key, choice);
	} catch {}
	root().dataset.themeChoice = choice;
	root().classList.toggle(
		"dark-mode",
		choice === "system" ? matchMedia("(prefers-color-scheme: dark)").matches : choice === "dark",
	);
	window.dispatchEvent(new Event(EVENT));
}

/**
 * The chosen theme and how to change it. It needs `ThemeScript` in the page. Until it hydrates it says `system`: the
 * server does not know the choice.
 */
export function useTheme(): [ThemeChoice, (choice: ThemeChoice) => void] {
	return [useSyncExternalStore(subscribe, read, onServer), setTheme];
}
