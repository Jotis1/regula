import { isValidElement, type ReactNode } from "react";
import { Said } from "./said.js";

/** The X of a label is 16px: this is what a finger can press, 24px or more. */
export const TOUCH = "relative after:absolute after:-inset-1 after:content-['']";

/** Only text, that can be cut. With other things inside, wrapping them would change the gap between them. */
export const isText = (node: ReactNode): boolean =>
	typeof node === "string" ||
	typeof node === "number" ||
	(isValidElement(node) && node.type === Said) ||
	(Array.isArray(node) && node.length > 0 && node.every(isText));

/** The X of the next label, or of the one before: among its siblings or, in a list, one or two levels up. */
function neighbour(button: HTMLElement): HTMLElement | undefined {
	let around = button.parentElement?.parentElement;
	for (let level = 0; around && level < 3; level++, around = around.parentElement) {
		const all = [...around.querySelectorAll<HTMLElement>("[data-remove]")];
		if (all.length < 2) continue;
		const i = all.indexOf(button);
		return all[i + 1] ?? all[i - 1];
	}
	return undefined;
}

/**
 * Calls `remove` and, when the label is gone, now or when the server answers, takes the focus to the one at its side or,
 * with none left, to what `last` finds then. If the app or the person have taken it to another place, it stays there.
 */
export function removeAndFocus(
	button: HTMLElement,
	remove: () => void,
	last?: () => HTMLElement | null | undefined,
) {
	const focused = document.activeElement === button;
	const next = focused ? neighbour(button) : undefined;
	if (focused && (next || last)) {
		const observer = new MutationObserver(() => {
			const focused = document.activeElement;
			if (button.isConnected && focused === button) return;
			observer.disconnect();
			if (!button.isConnected && (!focused || focused === document.body)) (next ?? last?.())?.focus();
		});
		observer.observe(document.body, { childList: true, subtree: true });
	}
	remove();
}
