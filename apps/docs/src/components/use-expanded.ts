// The interactive example over the whole window. Not the full screen of the browser nor a <dialog>: menus and notices are
// painted at the end of <body>, and from there they would be behind or could not be used.
import { type RefObject, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

/** It is uncovered from its place to the window and back (STA-003). Not a view transition: those close the page in WebKit. */
const MOTION = { duration: 250, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" };
const WHOLE = "inset(0px 0px 0px 0px round 0px)";

export function useExpanded(root: RefObject<HTMLElement | null>) {
	const [expanded, setExpanded] = useState(false);
	const closing = useRef(false);

	const change = (next: boolean) => {
		const el = root.current;
		const place = el?.parentElement;
		if (!el || !place || closing.current) return;
		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
		const box = place.getBoundingClientRect();
		// Its place in the page, as a cut of the window
		const there = `inset(${box.top}px ${innerWidth - box.right}px ${innerHeight - box.bottom}px ${box.left}px round 12px)`;
		if (next) {
			// The place keeps its height, so nothing moves below
			place.style.height = `${box.height}px`;
			flushSync(() => setExpanded(true));
			if (!still) el.animate({ clipPath: [there, WHOLE] }, MOTION);
			return;
		}
		const close = () => {
			closing.current = false;
			place.style.height = "";
			flushSync(() => setExpanded(false));
			// The focus may have moved to a control or to the component
			el.querySelector<HTMLElement>("[data-playground-expand]")?.focus();
		};
		if (still) return close();
		closing.current = true;
		// Closed before it has finished opening, it goes back from where it is
		const now = getComputedStyle(el).clipPath;
		const back = el.animate(
			{ clipPath: [now === "none" ? WHOLE : now, there] },
			{ ...MOTION, fill: "forwards" },
		);
		back.onfinish = () => {
			close();
			back.cancel();
		};
	};

	// biome-ignore lint/correctness/useExhaustiveDependencies: `change` only uses the ref and the setter
	useLayoutEffect(() => {
		if (!expanded || !root.current) return;
		const inert: HTMLElement[] = [];
		for (
			let el: HTMLElement = root.current;
			el !== document.body && el.parentElement;
			el = el.parentElement
		)
			for (const other of el.parentElement.children)
				if (other !== el && other instanceof HTMLElement && !other.inert) {
					other.inert = true;
					inert.push(other);
				}
		document.documentElement.style.overflow = "hidden";
		// What is open in the example (a menu, a list) takes its own Escape first
		const close = (e: KeyboardEvent) => {
			if (e.key === "Escape" && !e.defaultPrevented) change(false);
		};
		document.addEventListener("keydown", close);
		return () => {
			for (const el of inert) el.inert = false;
			document.documentElement.style.overflow = "";
			document.removeEventListener("keydown", close);
		};
	}, [expanded]);

	return [expanded, change] as const;
}
