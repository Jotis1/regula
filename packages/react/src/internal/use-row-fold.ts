"use client";

import { type RefObject, useEffect, useLayoutEffect, useRef } from "react";
import type { Key } from "react-aria-components";

const DURATION = 260;

interface Fold {
	folder: HTMLElement;
	/** How tall the rows are together, with their gaps. */
	height: number;
	/** What of that height is seen, from 0 to 1: now, and where it began. */
	shown: number;
	from: number;
	start: number;
	/** The rows that arrive, when it opens. */
	rows?: HTMLElement[];
	/** A copy of the rows that leave, when it closes: React Aria takes the real ones away at once. */
	ghost?: HTMLElement;
	/** What comes after the rows and moves with them. Without it, what comes after the tree. */
	next: HTMLElement;
	side: "marginTop" | "marginBottom";
}

const level = (row: HTMLElement) => Number(row.getAttribute("aria-level"));
const bottom = (el: HTMLElement) => el.offsetTop + el.offsetHeight;

/** The row of a folder, the rows inside it and what comes after them. */
function group(box: HTMLElement, key: Key) {
	const all = [...box.querySelectorAll<HTMLElement>("[role=row]")];
	const at = all.findIndex((row) => row.dataset.key === String(key));
	const folder = all[at];
	const tree = folder?.parentElement;
	if (!folder || !tree) return;
	const after = all.slice(at + 1);
	const end = after.findIndex((row) => level(row) <= level(folder));
	const rows = end < 0 ? after : after.slice(0, end);
	const last = rows.at(-1);
	if (!last) return;
	const next = after[rows.length];
	return {
		folder,
		rows,
		height: bottom(last) - bottom(folder),
		next: next ?? tree,
		side: next ? ("marginTop" as const) : ("marginBottom" as const),
	};
}

/**
 * Unfolds and folds the rows of a folder of `TreeView`, whose rows are all siblings (STA-003, STA-006). The tree itself
 * changes at once, so the keyboard and screen readers never wait: only the picture moves. Call the function it returns
 * just before the open folders change.
 */
export function useRowFold(box: RefObject<HTMLElement | null>, expanded: Set<Key>) {
	const folds = useRef(new Map<Key, Fold>());
	const frame = useRef(0);
	const before = useRef(expanded);

	const drop = (key: Key) => {
		const fold = folds.current.get(key);
		if (!fold) return;
		for (const row of fold.rows ?? []) row.style.clipPath = "";
		fold.next.style[fold.side] = "";
		fold.ghost?.remove();
		folds.current.delete(key);
	};

	const draw = (now: number) => {
		cancelAnimationFrame(frame.current);
		for (const [key, fold] of [...folds.current]) {
			const p = Math.min(1, Math.max(0, (now - fold.start) / DURATION));
			const to = fold.rows ? 1 : 0;
			fold.shown = fold.from + (to - fold.from) * (1 - (1 - p) ** 3);
			// Also when its folder went away with the one that holds it
			if (p === 1 || !fold.folder.isConnected) drop(key);
		}
		// Two folders that end at the same row push it together
		const margins = new Map<HTMLElement, { side: Fold["side"]; px: number }>();
		for (const { height, shown, rows, ghost, next, side, folder } of folds.current.values()) {
			const seen = height * shown;
			margins.set(next, { side, px: (margins.get(next)?.px ?? 0) + (rows ? seen - height : seen) });
			for (const row of rows ?? []) {
				const hidden = bottom(row) - bottom(folder) - seen;
				row.style.clipPath = hidden > 0 ? `inset(-2px -4px ${hidden}px -4px)` : "";
			}
			if (ghost) ghost.style.height = `${seen}px`;
		}
		for (const [el, { side, px }] of margins) el.style[side] = `${px}px`;
		// After the margins: they move the folders below
		for (const { ghost, folder } of folds.current.values())
			if (ghost) ghost.style.top = `${bottom(folder)}px`;
		if (folds.current.size) frame.current = requestAnimationFrame(draw);
	};

	const start = (key: Key, fold: Omit<Fold, "shown" | "from" | "start">) => {
		const from = folds.current.get(key)?.shown ?? (fold.rows ? 0 : 1);
		drop(key);
		folds.current.set(key, { ...fold, from, shown: from, start: performance.now() });
	};
	const still = () => !box.current || !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

	const leaving = useRef(new Map<Key, HTMLElement>());
	// Every render: what opened or closed is found by comparing, and most renders find nothing
	useLayoutEffect(() => {
		const was = before.current;
		before.current = expanded;
		if (was === expanded || !box.current || still()) return leaving.current.clear();
		for (const key of expanded) {
			const found = was.has(key) ? undefined : group(box.current, key);
			if (found && found.height > 0) start(key, found);
		}
		for (const [key, ghost] of leaving.current) {
			// The app kept it open
			if (expanded.has(key)) continue;
			const rows = [...box.current.querySelectorAll<HTMLElement>("[role=row]")];
			const at = rows.findIndex((row) => row.dataset.key === String(key));
			const folder = rows[at];
			const tree = folder?.parentElement;
			if (!folder || !tree) continue;
			const next = rows[at + 1];
			box.current.append(ghost);
			start(key, {
				folder,
				ghost,
				height: Number(ghost.dataset.height),
				next: next ?? tree,
				side: next ? "marginTop" : "marginBottom",
			});
		}
		leaving.current.clear();
		draw(performance.now());
	});
	useEffect(
		() => () => {
			cancelAnimationFrame(frame.current);
			for (const { ghost } of folds.current.values()) ghost?.remove();
			folds.current.clear();
		},
		[],
	);

	return (next: Set<Key>) => {
		if (still()) return;
		for (const key of expanded) {
			const found = next.has(key) || !box.current ? undefined : group(box.current, key);
			if (!found || found.height <= 0) continue;
			const ghost = document.createElement("div");
			ghost.inert = true;
			ghost.setAttribute("aria-hidden", "true");
			ghost.dataset.height = String(found.height);
			ghost.className = "absolute inset-x-0 flex flex-col gap-0.5 overflow-hidden pt-0.5 font-body";
			for (const row of found.rows) {
				const copy = row.cloneNode(true) as HTMLElement;
				copy.style.clipPath = "";
				copy.style.flex = "none";
				for (const el of [copy, ...copy.querySelectorAll("*")])
					for (const name of ["id", "role", "data-key", "name"]) el.removeAttribute(name);
				ghost.append(copy);
			}
			leaving.current.set(key, ghost);
		}
	};
}
