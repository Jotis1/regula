import { type RefObject, useEffect, useLayoutEffect, useState } from "react";
import type { Line } from "./terminal-lines.js";

/** Between one letter and the next, and between one line of output and the next, in ms. */
const LETTER = 26;
const LINE = 140;

/** Commands and requests are typed; what a program answers comes line by line. */
export const isTyped = (line: Line | undefined) => line?.kind === "command" || line?.kind === "ask";

/**
 * How far a `Terminal` that writes itself has got: the line and, in a typed one, the letter. `null`: all is there. It
 * starts when it is seen, and with reduced motion there is nothing to wait for (STA-003).
 */
export function useTyping({
	box,
	all,
	skip,
	typing,
	paused,
	step,
}: {
	box: RefObject<HTMLElement | null>;
	all: Line[];
	/** Lines that are folded: they take no time. */
	skip: (index: number) => boolean;
	typing: boolean;
	paused: boolean;
	step: number | undefined;
}) {
	const [at, setAt] = useState<{ line: number; letter: number } | null>(null);
	const [seen, setSeen] = useState(false);
	const [calm, setCalm] = useState(false);
	const first = step === undefined ? 0 : all.findIndex((l) => l.part === step);
	const next = step === undefined ? -1 : all.findIndex((l) => l.part > step);
	const end = next < 0 ? all.length : next;

	// Before it is painted, so that the whole text is not seen for an instant.
	// biome-ignore lint/correctness/useExhaustiveDependencies: it starts again with another part, not with other lines
	useLayoutEffect(() => {
		const still = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
		setCalm(still);
		setAt(typing && !still ? { line: Math.max(0, first), letter: 0 } : null);
	}, [typing, step]);

	useEffect(() => {
		const el = box.current;
		if (!typing || !el) return;
		if (typeof IntersectionObserver === "undefined") return setSeen(true);
		const view = new IntersectionObserver(([entry]) => {
			if (!entry?.isIntersecting) return;
			setSeen(true);
			view.disconnect();
		});
		view.observe(el);
		return () => view.disconnect();
	}, [typing, box]);

	const line = at ? all[at.line] : undefined;
	const writing = at !== null && at.line < end;
	const folded = at !== null && skip(at.line);
	// Not the line itself, which is another object in every render: the wait would start again and never end
	const more = at !== null && isTyped(line) && at.letter < (line?.text.length ?? 0);
	useEffect(() => {
		if (!at || !writing || !seen || paused) return;
		const timer = setTimeout(
			() => setAt(more ? { ...at, letter: at.letter + 1 } : { line: at.line + 1, letter: 0 }),
			folded ? 0 : more ? LETTER : LINE,
		);
		return () => clearTimeout(timer);
	}, [at, writing, seen, paused, more, folded]);

	return {
		/** The letter being written in this line; `undefined`, it is whole. */
		letter: (i: number) => (writing && at.line === i && isTyped(line) ? at.letter : undefined),
		hidden: (i: number) =>
			!calm && (i >= end || (writing && (i > at.line || (i === at.line && !isTyped(line))))),
		writing,
	};
}
