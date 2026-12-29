// The `test` every e2e spec imports. It adds three things to Playwright's.
//
// When an island is ready to use. Astro drops `ssr` as soon as it hands the island to React, but React hydrates later
// (inside `startTransition`), may commit lazy content later still, and runs `useEffect` after each commit: a click
// before that is lost or undone. React calls the DevTools hook on every commit and again right after it runs the
// effects of a root, and the root's container is the island. A test-only hook uses that to know, per element, that
// React has committed it and that its island has no effects left to run.
//
// One way of pressing (TST-004). Every action of a locator (`click`, `focus`, `fill`...) waits first until React answers
// there, so no test has to remember it. `page.mouse` and `page.keyboard` do not know what they touch: before them, act on
// a locator (`focus`, `hover`) or wait with `answers`.
//
// One more try for a navigation the runner refused (TST-004). On a slow Windows runner, opening a connection to the
// local preview fails now and then (1 pass in 18, measured 2026-11-18, with ports and memory to spare). That says
// nothing about the test, so `page.goto` tries once more and leaves a note in the report. Any other failure counts.
import { test as base, expect, type Locator, type Page } from "@playwright/test";

/** Connection errors seen on the runner when asking the local preview for something. Add one only after seeing it there. */
export const RUNNER_CONNECTION_ERRORS = /net::ERR_(CONNECTION_REFUSED|NO_BUFFER_SPACE)\b/;

declare global {
	interface Window {
		/** True once React has committed `el` and its island has run its effects. */
		islandReady(el: Element | null): boolean;
	}
}

/** Waits until React answers in `el`. The box of an island, what is out of one, or in a page without the hook, is ready already. */
export async function answers(el: Locator, timeout?: number) {
	const ready = (e: Element) =>
		!window.islandReady || !e.parentElement?.closest("astro-island") || window.islandReady(e);
	if (await el.evaluate(ready, undefined, { timeout })) return;
	// Some islands wait to be in view. The others stay where they are: a scroll closes what is open
	await el.evaluate((e) => {
		if (e.closest("astro-island[ssr]")) e.scrollIntoView({ block: "center" });
	});
	await expect
		.poll(() => el.evaluate(ready), { message: `React answers in ${el}`, timeout: timeout || 15_000 })
		.toBe(true);
}

const ACTIONS = [
	"click",
	"dblclick",
	"tap",
	"hover",
	"focus",
	"fill",
	"press",
	"pressSequentially",
	"check",
	"uncheck",
	"setChecked",
	"selectOption",
	"setInputFiles",
	"dragTo",
	// It comes before measuring, and what React does on mounting can move things
	"scrollIntoViewIfNeeded",
] as const;

/** Makes every action of a locator wait with `answers`. All the locators of the process share their methods: once is enough. */
function waitBeforeActing(page: Page) {
	const locator = Object.getPrototypeOf(page.locator("html"));
	if (locator.waitsForReact) return;
	locator.waitsForReact = true;
	for (const name of ACTIONS) {
		const act = locator[name];
		locator[name] = async function (this: Locator, ...args: unknown[]) {
			const options = args.at(-1) as { timeout?: number } | undefined;
			await answers(this, options?.timeout);
			return act.apply(this, args);
		};
	}
}

export const test = base.extend<{ effectsHook: undefined }>({
	page: async ({ page }, use, testInfo) => {
		waitBeforeActing(page);
		const goto = page.goto.bind(page);
		page.goto = async (url, options) => {
			try {
				return await goto(url, options);
			} catch (error) {
				const message = error instanceof Error ? error.message : "";
				if (!RUNNER_CONNECTION_ERRORS.test(message)) throw error;
				testInfo.annotations.push({ type: "navigation-retry", description: message.split("\n")[0] });
				// Chromium (the only one that reports `net::ERR_`) loads its error page after the failure: a navigation
				// started before that one ends is interrupted by it
				await page.waitForURL(/^chrome-error:\/\//);
				return goto(url, options);
			}
		};
		await use(page);
	},
	effectsHook: [
		async ({ page }, use) => {
			await page.addInitScript(() => {
				type Fiber = { flags: number; subtreeFlags: number };
				type Root = { containerInfo?: Node; current: Fiber };
				// React's PassiveMask (react-dom 19): the committed tree has effects still to run. React only calls
				// `onPostCommitFiberRoot` when it does; a tree without them is ready at the commit.
				const PASSIVE_MASK = 10256;
				const committed = new WeakSet<Element>();
				// The key React hangs its props from on every element it owns (`__reactProps$…`, one per React copy)
				let propsKey: string | undefined;
				const island = (root: Root) =>
					root.containerInfo instanceof Element ? root.containerInfo : null;
				/** Records the elements of the island that React owns after this commit, without entering nested islands. */
				const record = (container: Element) => {
					const walker = document.createTreeWalker(container, NodeFilter.SHOW_ELEMENT, (node) =>
						(node as Element).localName === "astro-island"
							? NodeFilter.FILTER_REJECT
							: NodeFilter.FILTER_ACCEPT,
					);
					for (
						let el = walker.nextNode() as Element | null;
						el;
						el = walker.nextNode() as Element | null
					) {
						propsKey ??= Object.keys(el).find((k) => k.startsWith("__reactProps$"));
						if (propsKey && propsKey in el) committed.add(el);
					}
				};
				let id = 0;
				Object.defineProperty(window, "__REACT_DEVTOOLS_GLOBAL_HOOK__", {
					configurable: true,
					value: {
						supportsFiber: true,
						isDisabled: false,
						inject: () => ++id,
						onCommitFiberRoot(_id: number, root: Root) {
							const container = island(root);
							if (!container) return;
							record(container);
							const pending =
								((root.current.flags | root.current.subtreeFlags) & PASSIVE_MASK) !== 0;
							container.toggleAttribute("data-effects", !pending);
						},
						onCommitFiberUnmount() {},
						setStrictMode() {},
						onPostCommitFiberRoot(_id: number, root: Root) {
							island(root)?.setAttribute("data-effects", "");
						},
					},
				});
				window.islandReady = (el) =>
					!!el && committed.has(el) && !!el.closest("astro-island")?.hasAttribute("data-effects");
			});
			await use(undefined);
		},
		{ auto: true },
	],
});

export { expect };

/** Waits until React has hydrated the island and run the effects of its last commit. */
export async function hydrated(island: Locator) {
	await expect(island).not.toHaveAttribute("ssr", /.*/);
	await expect(island).toHaveAttribute("data-effects", "");
}

/** The header of the site that shows: the one for wide screens is static, and the one for narrow ones is a whole island. */
export const siteHeader = (page: Page) =>
	page.locator("body > header, body > astro-island > header").filter({ visible: true });

/** Waits until the theme button of the header answers. */
export const themeReady = (page: Page) =>
	hydrated(islandOf(siteHeader(page).getByRole("button", { name: /^Tema/ })));

/** Waits until the search answers. */
export const searchReady = (page: Page) =>
	hydrated(islandOf(siteHeader(page).getByRole("button", { name: /Buscar en Regula/ })));

/** The nearest island that holds `inside` (its first match). */
export const islandOf = (inside: Locator) => inside.first().locator("xpath=ancestor::astro-island[1]");

/**
 * Waits until what has just opened stops moving. Playwright scrolls the page on each retry of a click over something
 * that moves, and a scroll closes an open list: a person does not do that.
 */
export async function settled(el: Locator) {
	await el.waitFor();
	await el.evaluate(async (node) => {
		for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame);
		const moving = document.getAnimations().filter((a) => {
			const target = (a.effect as KeyframeEffect | null)?.target;
			return (
				target?.contains(node) && a.effect?.getComputedTiming().endTime !== Number.POSITIVE_INFINITY
			);
		});
		await Promise.allSettled(moving.map((a) => a.finished));
	});
}

/** The text in the clipboard, for `expect.poll`: the click returns before the browser has written it. Windows gives CRLF. */
export const clipboard = (page: Page) =>
	page.evaluate(async () => (await navigator.clipboard.readText()).replace(/\r\n/g, "\n"));
