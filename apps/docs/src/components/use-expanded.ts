// The interactive example over the whole window. Not the full screen of the browser nor a <dialog>: menus and notices are
// painted at the end of <body>, and from there they would be behind or could not be used.
import { type RefObject, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

/** It is uncovered from its place to the window and back (STA-003). Not a view transition: those close the page in WebKit. */
const EASING = "cubic-bezier(0.2, 0.7, 0.2, 1)";
const OPEN = { duration: 250, easing: EASING };
/** What is around the component comes back when it has closed: 300 ms with both. */
const CLOSE = { duration: 200, easing: EASING, fill: "forwards" } as const;
const COME_BACK = { duration: 100 };
const WHOLE = "inset(0px 0px 0px 0px round 0px)";

const canvasOf = (root: HTMLElement) => root.querySelector<HTMLElement>("[data-playground-preview]");

/** Where the component is seen; one of a whole page is shrunk inside its box. */
function seen(root: HTMLElement) {
	const shrunk = root.querySelector("[data-playground-stage]");
	const box = (shrunk ?? canvasOf(root)?.firstElementChild)?.getBoundingClientRect();
	if (!box) return null;
	const { width } = box;
	return { x: box.x + width / 2, y: box.y + box.height / 2, width, scaled: shrunk !== null };
}
type Seen = ReturnType<typeof seen>;

/** The component goes from one place to another, seen from where it is now. */
function move(root: HTMLElement, from: Seen, to: Seen, options: KeyframeAnimationOptions) {
	const canvas = canvasOf(root);
	const box = canvas?.firstElementChild;
	const now = seen(root);
	if (!canvas || !box || !from || !to || !now) return;
	const { x, y } = box.getBoundingClientRect();
	const at = (p: NonNullable<Seen>) => {
		const place = `translate(${p.x - now.x}px, ${p.y - now.y}px)`;
		return now.scaled
			? {
					transformOrigin: `${now.x - x}px ${now.y - y}px`,
					transform: `${place} scale(${p.width / now.width})`,
				}
			: // Its width, not its scale: the text of a field does not grow
				{ width: `${p.width}px`, maxWidth: "none", transform: place };
	};
	const motion = box.animate([at(from), at(to)], options);
	// On its way it can be out of the canvas, which would show its scroll bars
	canvas.style.overflow = "clip";
	const end = () => {
		canvas.style.overflow = "";
	};
	motion.onfinish = end;
	motion.oncancel = end;
	return motion;
}

/** All that is around the component: the buttons, the controls, the code. */
const fade = (root: HTMLElement, frames: Keyframe[], options: KeyframeAnimationOptions) =>
	[...root.children].flatMap((el) => (el === canvasOf(root) ? [] : [el.animate(frames, options)]));

export function useExpanded(root: RefObject<HTMLElement | null>) {
	const [expanded, setExpanded] = useState(false);
	const closing = useRef(false);
	const moving = useRef<Animation>(undefined);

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
			const from = seen(el);
			flushSync(() => setExpanded(true));
			if (still) return;
			el.animate({ clipPath: [there, WHOLE] }, OPEN);
			fade(el, [{ opacity: 0 }, {}], OPEN);
			moving.current = move(el, from, seen(el), OPEN);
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
		const from = seen(el);
		moving.current?.cancel();
		// Where it goes is only known there: it goes and comes back before anything is painted
		place.style.height = "";
		flushSync(() => setExpanded(false));
		const to = seen(el);
		place.style.height = `${box.height}px`;
		flushSync(() => setExpanded(true));
		// The column of the controls starts from its place, not from the one that it has just had
		for (const change of el.getAnimations()) if (change instanceof CSSTransition) change.finish();
		const parts = fade(el, [{}, { opacity: 0 }], CLOSE);
		const component = move(el, from, to, CLOSE);
		const back = el.animate({ clipPath: [now === "none" ? WHOLE : now, there] }, CLOSE);
		back.onfinish = () => {
			close();
			for (const motion of [back, component, ...parts]) motion?.cancel();
			fade(el, [{ opacity: 0 }, {}], COME_BACK);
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
