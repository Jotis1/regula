// Records what is seen on every frame of an animation and finds jumps: a last step bigger than the curve allows, or
// something that disappears while it can still be seen.
import type { Locator, Page } from "@playwright/test";

type Sample = { t: number; x: number; y: number; w: number; h: number; o: number } | null;
export interface Recording {
	name: string;
	samples: Sample[];
	/** When it was no longer there, if it left. */
	gone?: number;
	/** The transitions that ran on it, on what holds it or on what it holds: property and where it came from. */
	ran: string[];
}

declare global {
	interface Window {
		__frames?: Promise<Recording[]>;
		__acted?: boolean;
		__held: Set<Animation>;
		__letGo: () => void;
	}
}

/** Runs `action` and records every element that matches `selector`, also those that arrive later, until `ms` after it. */
export async function record(page: Page, selector: string, action: () => Promise<unknown>, ms = 600) {
	await page.evaluate(
		([sel, time]) => {
			window.__acted = false;
			window.__frames = new Promise((done) => {
				const seen = new Map<Element, Recording>();
				const opacity = (el: Element | null): number =>
					el ? Number(getComputedStyle(el).opacity) * opacity(el.parentElement) : 1;
				// On the page and not on the window: Playwright scrolls to what it clicks
				const fixed = (el: Element | null): boolean =>
					!!el && (getComputedStyle(el).position === "fixed" || fixed(el.parentElement));
				const runs: { el: Element; text: string }[] = [];
				const note = (e: TransitionEvent) => {
					const el = e.target as Element;
					const run = el
						.getAnimations()
						.find((a) => (a as CSSTransition).transitionProperty === e.propertyName);
					const from = (run?.effect as KeyframeEffect | undefined)?.getKeyframes()[0]?.[
						e.propertyName
					];
					runs.push({ el, text: `${e.propertyName} ${from ?? ""}` });
				};
				document.addEventListener("transitionrun", note, true);
				let frame = 0;
				let start = 0;
				const look = () => {
					for (const el of document.querySelectorAll(sel))
						if (!seen.has(el))
							seen.set(el, {
								name: `${el.tagName} ${el.getAttribute("aria-label") ?? el.textContent?.slice(0, 24)}`,
								samples: Array(frame).fill(null),
								ran: [],
							});
				};
				// Now and not on the first frame: on a slow machine, what closes can be gone by then
				look();
				const step = (now: number) => {
					// From the end of the action: on a slow machine a click alone can take longer than the recording
					if (window.__acted) start ||= now;
					look();
					for (const [el, rec] of seen) {
						const r = el.getBoundingClientRect();
						if (!el.isConnected && rec.samples.at(-1)) rec.gone = now;
						const [left, top] = fixed(el) ? [0, 0] : [scrollX, scrollY];
						rec.samples.push(
							el.isConnected
								? {
										t: now,
										x: r.x + left,
										y: r.y + top,
										w: r.width,
										h: r.height,
										o: opacity(el),
									}
								: null,
						);
					}
					frame++;
					if (!start || now - start < time) requestAnimationFrame(step);
					else {
						document.removeEventListener("transitionrun", note, true);
						for (const [el, rec] of seen)
							rec.ran = runs
								.filter((r) => r.el.contains(el) || el.contains(r.el))
								.map((r) => r.text);
						done([...seen.values()]);
					}
				};
				requestAnimationFrame(step);
			});
		},
		[selector, ms] as const,
	);
	await action();
	return page.evaluate(() => {
		window.__acted = true;
		return window.__frames as Promise<Recording[]>;
	});
}

/** What is left to move `dt` before the end, with the curve of the system. */
const allowed = (range: number, dt: number, floor: number, duration: number) =>
	floor + range * Math.min(1, 2 * (dt / duration) ** 2);

/**
 * The jumps of a recording, in words. Empty when everything ends where its curve takes it. `duration` is that of the
 * shortest animation of what is recorded: with a longer one, a slow machine sees jumps that are not there.
 */
export function jumps(recordings: Recording[], duration = 160): string[] {
	const out: string[] = [];
	for (const { name, samples, gone: left } of recordings) {
		// What a slow machine did not paint before it left also counts: the last step seen may not be the last one
		const until = (i: number, seen: Sample[]) =>
			(i >= seen.length - 1 ? left : undefined) ?? seen[i]?.t ?? 0;
		for (const key of ["x", "y", "w", "h", "o"] as const) {
			const floor = key === "o" ? 0.06 : 1.5;
			const seen = samples.filter((s) => s !== null);
			const values = seen.map((s) => s[key]);
			const change = (i: number) => Math.abs((values[i] ?? 0) - (values[i - 1] ?? 0));
			// The tail of the curve moves too little to judge a step, but its time counts
			let end = values.length - 1;
			while (end > 0 && change(end) === 0) end--;
			let last = end;
			while (last > 0 && change(last) < 0.01) last--;
			if (last < 1) continue;
			const step = change(last);
			const dt = until(end, seen) - (seen[last - 1]?.t ?? 0);
			const max = allowed(Math.max(...values) - Math.min(...values), dt, floor, duration);
			if (step > max)
				out.push(
					`${name}: ${key} ends with a step of ${step.toFixed(2)} (at most ${max.toFixed(2)})`,
				);
		}
		const gone = samples.findIndex((s, i) => s === null && samples[i - 1]);
		const before = samples[gone - 1];
		if (
			gone > 0 &&
			before &&
			before.h > 1 &&
			before.o > allowed(1, (left ?? before.t + 17) - before.t, 0.12, duration)
		)
			out.push(`${name}: disappears with opacity ${before.o.toFixed(2)}`);
	}
	return out;
}

/** If a transition of that property ran. It does not depend on how many frames the machine paints. */
export const ran = (recordings: Recording[], property: string) =>
	recordings.some((r) => r.ran.some((text) => text.startsWith(`${property} `)));

/** How many different positions, sizes or opacities were seen. What changes at once is one of the `jumps`. */
export const steps = (recordings: Recording[], key: "x" | "y" | "w" | "h" | "o") =>
	Math.max(
		0,
		...recordings.map(
			(r) => new Set(r.samples.filter((s) => s !== null).map((s) => s[key].toFixed(1))).size,
		),
	);

export const centre = async (el: Locator) => {
	const b = await el.boundingBox();
	if (!b) throw new Error("not visible");
	return { x: b.x + b.width / 2, y: b.y + b.height / 2, box: b };
};

/** Waits until nothing on the page is moving, except what repeats without end. */
export const still = (page: Page) =>
	page.evaluate(async () => {
		for (;;) {
			for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame);
			const moving = document
				.getAnimations()
				.filter(
					(a) =>
						a.playState === "running" &&
						a.effect?.getComputedTiming().endTime !== Number.POSITIVE_INFINITY,
				);
			if (!moving.length) return;
			await Promise.allSettled(moving.map((a) => a.finished));
		}
	});

/**
 * Does `start` and, with what it moves part of the way there, `interrupt`. The animations are held as soon as the page
 * changes, before a frame is painted: watched from here, a slow machine would end them first.
 */
export async function interrupted(
	page: Page,
	start: () => Promise<unknown>,
	interrupt: () => Promise<unknown>,
) {
	await page.evaluate(() => {
		const held = new Set<Animation>();
		window.__held = held;
		const observer = new MutationObserver(() => {
			for (const a of document.getAnimations()) {
				if (held.has(a) || a.effect?.getComputedTiming().endTime === Number.POSITIVE_INFINITY)
					continue;
				a.pause();
				a.currentTime = 60;
				held.add(a);
			}
		});
		observer.observe(document, { subtree: true, childList: true, attributes: true });
		window.__letGo = () => observer.disconnect();
	});
	await start();
	await page.waitForFunction(() => window.__held.size > 0);
	await page.evaluate(() => window.__letGo());
	await interrupt();
	await page.evaluate(() => {
		for (const a of window.__held) if (a.playState === "paused") a.play();
	});
}
