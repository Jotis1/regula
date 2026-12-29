// What `playground-canvas.spec.ts` looks for in every component, and what is allowed on purpose.
import type { Page } from "@playwright/test";
import { expect, settled } from "./fixtures";
import { still } from "./frames";

export type Kind = "out" | "cut" | "over" | "icon" | "panel" | "focus" | "jump";

/** One thing that is wrong: in which case of the page, what kind of thing and which element. */
export interface Problem {
	kind: Kind;
	what: string;
}

export interface Exception {
	/** Page of `/visual/`: the component or the test page. */
	page: string;
	kind: Kind;
	/** Found in the text of the problem. */
	what: RegExp;
	why: string;
}

/** What is cut, covered or moved on purpose. */
const OVER_THE_SLIDE = "The arrows and the pages of a Carousel float over its slide";
const TO_THE_TEXT = "On closing a menu of the bar, the editor goes back to the text and its selection";

export const EXCEPTIONS: Exception[] = [
	{
		page: "code-snippet",
		kind: "over",
		what: /button «Ver más»$/,
		why: "The button is over the last lines, which fade to say that there is more",
	},
	{
		page: "terminal",
		kind: "over",
		what: /^div «Pregunta antes de escribir código/,
		why: "The note of a line is over the ones that come after it",
	},
	{
		page: "testimonial",
		kind: "over",
		what: /button «(Diapositiva|Ir a la página)/,
		why: OVER_THE_SLIDE,
	},
	{ page: "carousel", kind: "over", what: /button «Ir a la página/, why: OVER_THE_SLIDE },
	{
		page: "text-editor",
		kind: "focus",
		what: /«(Tipo de letra|Tamaño de letra|Color del texto|Enlace|Insertar imagen)[^»]*»: the focus does not come back/,
		why: TO_THE_TEXT,
	},
	{
		page: "date-color-editor-test",
		kind: "focus",
		what: /«(Tipo de letra|Tamaño de letra|Color del texto|Enlace|Insertar imagen)[^»]*»: the focus does not come back/,
		why: TO_THE_TEXT,
	},
	{
		page: "stream-test",
		kind: "jump",
		what: /on hydrating/,
		why: "Its pictures do not exist, to see what takes their place when they fail",
	},
];

/** Text and controls that go out of their box, are cut or covered, and icons that lost their shape. Runs in the page. */
function look(scope?: string) {
	const problems: { kind: Kind; what: string }[] = [];
	const wide = document.documentElement.clientWidth;
	const root = (scope && document.querySelector(scope)) || document.body;
	const PANEL =
		"[role=dialog],[role=menu],[role=listbox],[role=tooltip],[role=alertdialog],[data-chart-tip]";
	const CONTROL =
		"button,a[href],input,select,textarea,[role=button],[role=tab],[role=switch],[role=slider],[contenteditable=true]";
	type Box = { left: number; right: number; top: number; bottom: number };
	const css = new Map<Element, CSSStyleDeclaration>();
	const style = (e: Element) => {
		const known = css.get(e);
		if (known) return known;
		const s = getComputedStyle(e);
		css.set(e, s);
		return s;
	};
	const caseOf = (e: Element) => e.closest<HTMLElement>("[data-case]");
	const name = (e: Element) => {
		const said = (e.getAttribute("aria-label") || e.textContent || "")
			.trim()
			.replace(/\s+/g, " ")
			.slice(0, 40);
		const at = caseOf(e)?.dataset.case;
		return `${at ? `[${at}] ` : ""}${e.localName} «${said}»`;
	};
	const px = (n: number) => `${Math.round(n * 10) / 10} px`;
	/** Its ancestors, from the nearest one to the body. */
	const up = (e: Element) => {
		const all: Element[] = [];
		for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) all.push(p);
		return all;
	};
	const seen = (e: Element) =>
		e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
		!e.closest("[aria-hidden=true]");
	/** For screen readers only: a box of one pixel, or cut to nothing. */
	const spoken = (e: Element) =>
		[e, ...up(e)].some((p) => {
			const r = p.getBoundingClientRect();
			return (
				(r.width <= 1.5 || r.height <= 1.5) &&
				/hidden|clip/.test(style(p).overflowX) &&
				style(p).position === "absolute"
			);
		});
	const scrolls = (e: Element) => /auto|scroll/.test(style(e).overflowX);
	const clips = (e: Element) => /hidden|clip/.test(style(e).overflowX);
	const dots = (e: Element) => style(e).textOverflow === "ellipsis" || style(e).webkitLineClamp !== "none";
	/** Something that can be seen where it ends: a background, a border or a shadow. */
	const painted = (e: Element) => {
		const s = style(e);
		return (
			!/^(rgba\(0, 0, 0, 0\)|transparent)$/.test(s.backgroundColor) ||
			s.backgroundImage !== "none" ||
			(s.boxShadow !== "none" && s.boxShadow !== "") ||
			Number.parseFloat(s.borderLeftWidth) > 0
		);
	};

	/** Out of its case of a test page, unless something before cuts it or scrolls. */
	const outside = (el: Element, own: Element[], left: number, right: number) => {
		const at = own.findIndex((p) => p.hasAttribute("data-case"));
		if (at < 0 || own.slice(0, at).some((p) => clips(p) || scrolls(p))) return;
		const box = (own[at] as Element).getBoundingClientRect();
		const lost = Math.max(right - box.right, box.left - left);
		if (lost > 1) problems.push({ kind: "out", what: `${name(el)} goes ${px(lost)} out of its case` });
	};

	/** Its rows of text or its box, its nearest layer and what is seen of it once cut. */
	interface Thing {
		el: Element;
		node: Node;
		rects: Box[];
		layer: Element | null;
	}
	const things: Thing[] = [];
	const add = (el: Element, node: Node, all: Box[]) => {
		const own = node === el ? up(el) : [el, ...up(el)];
		const rects = all.filter((r) => r.right - r.left > 1 && r.bottom - r.top > 1);
		if (!rects.length) return;
		const left = Math.min(...rects.map((r) => r.left));
		const right = Math.max(...rects.map((r) => r.right));
		const holder = own.find((p) => scrolls(p) || clips(p));
		if (
			holder &&
			clips(holder) &&
			el.getAttribute("role") !== "slider" &&
			!own.slice(0, own.indexOf(holder) + 1).some(dots)
		) {
			const h = holder.getBoundingClientRect();
			const lost = Math.max(right - h.right, h.left - left);
			if (lost > 1)
				problems.push({ kind: "cut", what: `${name(el)} loses ${px(lost)} of ${px(right - left)}` });
		}
		outside(el, own, left, right);
		// The examples are drawn for a wide page and have sizes of their own: there, only what nobody holds is out of it
		const box = own.find((p) => p === holder || scrolls(p) || painted(p) || p.hasAttribute("data-case"));
		// The handle of a slider stays half out at its ends
		if (box !== holder && !(box && scrolls(box)) && el.getAttribute("role") !== "slider") {
			const b = box?.getBoundingClientRect() ?? { left: 0, right: wide };
			const lost = Math.max(right - b.right, b.left - left);
			if (lost > 1)
				problems.push({
					kind: "out",
					what: `${name(el)} goes ${px(lost)} out of ${box ? `its box, ${name(box)}` : "the page"}`,
				});
		}
		// What is left after every ancestor that cuts it
		const shown = rects
			.map((r) => {
				// A row of text is as high as its letters, and not as its line
				const drawn =
					el instanceof HTMLElement && el.offsetWidth
						? el.getBoundingClientRect().width / el.offsetWidth
						: 1;
				const air =
					node === el
						? 0
						: Math.max(0, (r.bottom - r.top - Number.parseFloat(style(el).fontSize) * drawn) / 2);
				const b = { left: r.left, right: r.right, top: r.top + air, bottom: r.bottom - air };
				for (const p of own) {
					const x = clips(p) || scrolls(p);
					const y = style(p).overflowY !== "visible";
					if (!x && !y) continue;
					const c = p.getBoundingClientRect();
					if (x) {
						b.left = Math.max(b.left, c.left);
						b.right = Math.min(b.right, c.right);
					}
					if (y) {
						b.top = Math.max(b.top, c.top);
						b.bottom = Math.min(b.bottom, c.bottom);
					}
				}
				return b;
			})
			.filter((r) => r.right - r.left > 2 && r.bottom - r.top > 2);
		if (shown.length) things.push({ el, node, rects: shown, layer: el.closest(PANEL) });
	};

	const more = document.documentElement.scrollWidth - wide;
	if (/-test\/$/.test(location.pathname) && more > 0)
		problems.push({ kind: "out", what: `the page moves ${more} px sideways` });

	const words = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
	for (let n = words.nextNode(); n; n = words.nextNode()) {
		const el = n.parentElement;
		if (
			!n.textContent?.trim() ||
			!el ||
			/^(script|style|template|title|desc|noscript|option)$/.test(el.localName)
		)
			continue;
		if (!seen(el) || spoken(el)) continue;
		const range = document.createRange();
		range.selectNodeContents(n);
		add(el, n, [...range.getClientRects()]);
	}
	for (const el of root.querySelectorAll(CONTROL)) {
		if (!seen(el) || spoken(el) || el.closest("[inert]")) continue;
		const r = el.getBoundingClientRect();
		// The buttons inside a field are over its margin, not over what is written
		const s = style(el);
		const field = /^(input|textarea)$/.test(el.localName);
		const at = (side: string) => (field ? Number.parseFloat(s.getPropertyValue(`padding-${side}`)) : 0);
		add(el, el, [
			{ left: r.left + at("left"), right: r.right - at("right"), top: r.top, bottom: r.bottom },
		]);
	}

	const holds = (a: Box, b: Box) =>
		a.left <= b.left && a.right >= b.right && a.top <= b.top && a.bottom >= b.bottom;
	for (const [i, a] of things.entries())
		for (const b of things.slice(i + 1)) {
			if (a.layer !== b.layer || a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
			// A native control under its own drawing
			const label = a.el.closest("label");
			if (label && label === b.el.closest("label")) continue;
			// A link that fills its card has its own buttons on top
			const [first, second] = [a.rects[0], b.rects[0]];
			if (
				a.node === a.el &&
				b.node === b.el &&
				first &&
				second &&
				(holds(first, second) || holds(second, first))
			)
				continue;
			const hit = a.rects.some((r) =>
				b.rects.some(
					(s) =>
						Math.min(r.right, s.right) - Math.max(r.left, s.left) > 2 &&
						Math.min(r.bottom, s.bottom) - Math.max(r.top, s.top) > 2,
				),
			);
			// In a row that scrolls, or under a bar that stays, what is covered can be taken out of there
			const far = [a, b].some((t) =>
				[t.el, ...up(t.el)].some(
					(p) =>
						((scrolls(p) && p.scrollWidth > p.clientWidth + 1) ||
							style(p).position === "sticky") &&
						!p.contains((t === a ? b : a).el),
				),
			);
			if (hit && !far) problems.push({ kind: "over", what: `${name(a.el)} and ${name(b.el)}` });
		}

	// What does not have text can go out too: a card, a line, a picture
	for (const el of root.querySelectorAll("*")) {
		if (el.closest("svg svg, svg *, astro-island > script") || !seen(el) || spoken(el)) continue;
		if (!/^(img|svg|video|canvas)$/.test(el.localName) && !painted(el)) continue;
		const r = el.getBoundingClientRect();
		if (r.width > 1 && r.height > 1) outside(el, up(el), r.left, r.right);
	}

	for (const svg of root.querySelectorAll<SVGSVGElement>("svg[viewBox]")) {
		const view = svg.viewBox.baseVal;
		const r = svg.getBoundingClientRect();
		if (
			r.width < 1 ||
			r.width > 64 ||
			!svg.checkVisibility() ||
			svg.getAttribute("preserveAspectRatio") === "none"
		)
			continue;
		if (Math.abs(r.width - (r.height * view.width) / view.height) < 0.6) continue;
		// Narrow because its row took its width, and not because it is drawn that way
		const before = svg.style.flexShrink;
		svg.style.flexShrink = "0";
		const own = svg.getBoundingClientRect().width;
		svg.style.flexShrink = before;
		if (own - r.width > 0.3)
			problems.push({
				kind: "icon",
				what: `${name(svg.parentElement ?? svg)} squeezes its icon: ${px(r.width)} x ${px(r.height)}`,
			});
	}
	const once = new Map(problems.map((p) => [p.kind + p.what, p]));
	return [...once.values()];
}

/** Opens the page of a component, or a test page, at a width, and waits until it answers and stops changing. */
export async function visit(page: Page, name: string, width: number, height = 900) {
	await page.setViewportSize({ width, height });
	const response = await page.goto(`/visual/${name}/`);
	// Firefox gives a 304 the second time
	expect(response?.status(), `${name} has its page in /visual/`).toBeLessThan(400);
	await ready(page);
}

export async function ready(page: Page) {
	const islands = () =>
		[...document.querySelectorAll("astro-island")].every(
			(i) => i.hasAttribute("data-effects") && !i.hasAttribute("ssr"),
		);
	await page.waitForFunction(islands, undefined, { timeout: 20_000 }).catch(() => {
		throw new Error(`An island of ${page.url()} never answers`);
	});
	await page.evaluate(async () => {
		await document.fonts.ready;
		for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame);
	});
}

/** Another width in the page that is open: loading it again for each one costs several times more. */
export async function resize(page: Page, width: number, height = 900) {
	await page.setViewportSize({ width, height });
	await still(page);
}

export const lookAt = (page: Page): Promise<Problem[]> => page.evaluate(look, undefined);

/** What opens a panel. Without `aria-haspopup` it can also be a section that unfolds in its place. */
const OPENERS =
	"button:is([aria-haspopup]:not([aria-haspopup=false]), [aria-expanded=false]):not([aria-expanded=true], :disabled, [aria-disabled=true])";
const PANELS = "[role=dialog],[role=alertdialog],[role=menu],[role=listbox]";

/** Numbers the buttons that open something: once open, they no longer look the same. Runs in the page. */
function number(openers: string) {
	for (const old of document.querySelectorAll("[data-opener]")) old.removeAttribute("data-opener");
	return (
		[...document.querySelectorAll<HTMLElement>(openers)]
			// Neither what is out of sight nor the drawing of a page at another scale
			.filter(
				(e) =>
					e.checkVisibility() &&
					!e.closest("[inert]") &&
					Math.abs(e.getBoundingClientRect().width - e.offsetWidth) < 1,
			)
			.map((e, i) => {
				e.dataset.opener = String(i);
				const at = e.closest<HTMLElement>("[data-case]")?.dataset.case;
				return `${at ? `[${at}] ` : ""}button «${(e.getAttribute("aria-label") || e.textContent || "").trim().slice(0, 40)}»`;
			})
	);
}

/** Whether a panel fits in the window, and everything in it can be reached. Runs in the page. */
function fits(panel: Element) {
	const out: string[] = [];
	const over = (r: Box, b: Box) =>
		Math.max(b.left - r.left, r.right - b.right, b.top - r.top, r.bottom - b.bottom);
	type Box = { left: number; right: number; top: number; bottom: number };
	const css = (e: Element) => getComputedStyle(e);
	const moves = (e: Element) =>
		(/auto|scroll/.test(css(e).overflowY) && e.scrollHeight > e.clientHeight) ||
		(/auto|scroll/.test(css(e).overflowX) && e.scrollWidth > e.clientWidth);
	const up = (e: Element) => {
		const all: Element[] = [];
		for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) all.push(p);
		return all;
	};
	// Something around it can cut it, and scroll it
	const around = up(panel)
		.filter((p) => css(p).overflowY !== "visible")
		.map((p) => p.getBoundingClientRect());
	const own = panel.getBoundingClientRect();
	const box = [own, ...around].reduce<Box>(
		(a, b) => ({
			left: Math.max(a.left, b.left),
			right: Math.min(a.right, b.right),
			top: Math.max(a.top, b.top),
			bottom: Math.min(a.bottom, b.bottom),
		}),
		own,
	);
	const lost = over(box, { left: 0, top: 0, right: innerWidth, bottom: innerHeight });
	if (lost > 1) out.push(`it goes ${Math.round(lost)} px out of the window`);
	for (const el of panel.querySelectorAll(
		"button,a[href],input,textarea,[role^=menuitem],[role=option],h1,h2,h3,p",
	)) {
		const r = el.getBoundingClientRect();
		if (r.width < 2 || r.height < 2 || !el.checkVisibility()) continue;
		const hidden = over(r, box);
		if (hidden > 1 && !up(el).some(moves))
			out.push(
				`${el.localName} «${(el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 40)}» is ${Math.round(hidden)} px out of it, and it does not scroll`,
			);
	}
	return out;
}

/** Waits for what a button opens, and marks it. Runs in the page. */
async function opened([index, before, panels]: [number, number, string]) {
	const button = document.querySelector(`[data-opener="${index}"]`);
	const start = performance.now();
	while (performance.now() - start < 3000) {
		await new Promise(requestAnimationFrame);
		const first = [...document.querySelectorAll(panels)].find(
			(p) => !p.hasAttribute("data-battery") && p.checkVisibility(),
		);
		if (first) {
			// The layer that React Aria puts in its place holds also what goes around the menu
			(first.closest("[data-trigger]") ?? first).setAttribute("data-battery", "open");
			return "panel";
		}
		if (
			[...document.querySelectorAll("[data-battery=before]")].filter((p) => p.checkVisibility())
				.length < before
		)
			return "closed";
		// Without `aria-haspopup`, what opens can be a section in its place, or a view without the button
		if (!button?.hasAttribute("aria-haspopup") && performance.now() - start > 300) return "section";
	}
	return "nothing";
}

/** Where the focus ends, once it no longer moves: in the button, or in the field it belongs to, as the arrow of a list with search is not a stop. Runs in the page. */
async function hasFocus(button: Element) {
	const back = () =>
		document.activeElement === button || !!button.parentElement?.querySelector("[role=combobox]:focus");
	for (let still = 0, i = 0; still < 4 && i < 180; i++) {
		const now = document.activeElement;
		await new Promise(requestAnimationFrame);
		// In the body there is no focus yet: it is on its way
		still = now === document.activeElement && now !== document.body ? still + 1 : 0;
	}
	return back();
}

/** Opens every panel of the page with the keyboard: it has to fit, and Escape gives the focus back to its button. */
export async function openPanels(
	page: Page,
	name: string,
	width: number,
	height: number,
): Promise<Problem[]> {
	const problems: Problem[] = [];
	await resize(page, width, height);
	const buttons = await page.evaluate(number, OPENERS);
	const again = async () => {
		await visit(page, name, width, height);
		await page.evaluate(number, OPENERS);
	};
	for (const [i, label] of buttons.entries()) {
		const wrong = (kind: Kind, what: string) => problems.push({ kind, what: `${label}: ${what}` });
		const before = await page.evaluate((panels) => {
			for (const p of document.querySelectorAll("[data-battery]")) p.removeAttribute("data-battery");
			const all = [...document.querySelectorAll(panels)].filter((p) => p.checkVisibility());
			for (const p of all) p.setAttribute("data-battery", "before");
			return all.length;
		}, PANELS);
		const button = page.locator(`[data-opener="${i}"]`);
		await button.scrollIntoViewIfNeeded();
		await button.focus();
		const press = async () => {
			await page.keyboard.press("Enter");
			return page.evaluate(opened, [i, before, PANELS] as [number, number, string]);
		};
		let what = await press();
		// It was open from the start, and the first press closes it
		if (what === "closed") what = await press();
		if (what === "nothing") wrong("panel", "Enter opens nothing");
		if (what === "panel") {
			const panel = page.locator("[data-battery=open]").first();
			await settled(panel);
			for (const p of await panel.evaluate(fits)) wrong("panel", p);
			for (const p of await page.evaluate(look, "[data-battery=open]"))
				wrong(p.kind, `inside, ${p.what}`);
			await page.keyboard.press("Escape");
			const closed = await panel.waitFor({ state: "hidden", timeout: 3000 }).then(
				() => true,
				() => false,
			);
			if (!closed) wrong("focus", "Escape does not close it");
			else if (!(await button.evaluate(hasFocus))) wrong("focus", "the focus does not come back to it");
			else continue;
		}
		if (what === "section") {
			await page.keyboard.press("Enter");
			await still(page);
			if ((await page.locator(`[data-opener="${i}"][aria-expanded=false]`).count()) === 1) continue;
		}
		// Something is still open: the next one starts again
		await again();
	}
	return problems;
}

interface Places {
	places: Map<Element, DOMRect>;
	placeOf: (e: Element) => DOMRect;
}

/** Remembers where everything is. Runs in the page. */
function remember() {
	const all = [...document.querySelectorAll("body *:not(script, style, template)")].filter((e) =>
		e.checkVisibility(),
	);
	// Of a text, its letters: its box can take the room that is left without anyone seeing it
	const placeOf = (e: Element) => {
		if (e.childElementCount || !e.textContent?.trim()) return e.getBoundingClientRect();
		const range = document.createRange();
		range.selectNodeContents(e);
		return range.getBoundingClientRect();
	};
	Object.assign(window, { placeOf, places: new Map(all.map((e) => [e, placeOf(e)])) } satisfies Places);
}

/** What is no longer where it was: of what moves together, only the outermost. Runs in the page. */
function moved() {
	const { places, placeOf } = window as unknown as Places;
	const far = (e: Element) => {
		const [a, b] = [places.get(e), placeOf(e)];
		return a
			? Math.max(
					Math.abs(a.left - b.left),
					Math.abs(a.top - b.top),
					Math.abs(a.width - b.width),
					Math.abs(a.height - b.height),
				)
			: 0;
	};
	return (
		[...places.keys()]
			// A drawing takes its size from the page once it is there; what is on top moves nothing
			.filter((e) => !e.closest("svg") && !/absolute|fixed/.test(getComputedStyle(e).position))
			.filter(
				(e) =>
					e.isConnected &&
					e.checkVisibility() &&
					far(e) > 1 &&
					// A row that scrolled to show the chosen one
					!(e.parentElement?.scrollLeft || e.parentElement?.scrollTop) &&
					!(e.parentElement && far(e.parentElement) > 1),
			)
			.map((e) => {
				const at = e.closest<HTMLElement>("[data-case]")?.dataset.case;
				return `${at ? `[${at}] ` : ""}${e.localName} «${(e.getAttribute("aria-label") || e.textContent || "").trim().slice(0, 40)}» moves or grows ${Math.round(far(e) * 10) / 10} px`;
			})
	);
}

/** Opens pages with their scripts held back, to compare what the server painted with what React leaves. */
export async function hydrations(page: Page, names: string[], width: number) {
	await page.setViewportSize({ width, height: 900 });
	let release = () => {};
	let held = Promise.resolve();
	await page.route(/\.js(\?|$)/, async (route) => {
		await held;
		await route.continue();
	});
	const all: { name: string; problems: Problem[] }[] = [];
	for (const name of names) {
		held = new Promise((done) => {
			release = done;
		});
		await page.goto(`/visual/${name}/`, { waitUntil: "commit" });
		await page.waitForFunction(
			() =>
				document.readyState !== "loading" &&
				[...document.querySelectorAll<HTMLLinkElement>("link[rel=stylesheet]")].every(
					(l) => l.sheet,
				) &&
				[...document.images].every((i) => i.complete || i.loading === "lazy"),
		);
		await page.evaluate(async () => {
			for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame);
			await document.fonts.ready;
		});
		await page.evaluate(remember);
		release();
		await ready(page);
		const problems = (await page.evaluate(moved)).map(
			(what): Problem => ({
				kind: "jump",
				what: `on hydrating, ${what}`,
			}),
		);
		all.push({ name, problems: [...problems, ...(await page.evaluate(choose))] });
	}
	return all;
}

/** Marks every checkbox and radio: neither its line, nor the others, nor the rows of a table move. Runs in the page. */
async function choose() {
	const problems: { kind: Kind; what: string }[] = [];
	const labels = [...document.querySelectorAll("label")].filter(
		(l) => l.checkVisibility() && l.querySelector("input[type=checkbox],input[type=radio]"),
	);
	const lines = [...labels, ...document.querySelectorAll("tr")];
	const places = () => lines.map((e) => e.getBoundingClientRect());
	for (const label of labels) {
		const input = label.querySelector<HTMLInputElement>("input[type=checkbox],input[type=radio]");
		if (!input || input.disabled || input.closest("[inert]")) continue;
		const before = places();
		input.click();
		for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame);
		const after = places();
		const said = (
			label.getAttribute("aria-label") ||
			label.textContent ||
			input.getAttribute("aria-label") ||
			""
		)
			.trim()
			.slice(0, 40);
		const at = label.closest<HTMLElement>("[data-case]")?.dataset.case;
		const who = `${at ? `[${at}] ` : ""}label «${said}»`;
		if (
			before.some(
				(b, i) =>
					Math.abs(b.top - (after[i]?.top ?? 0)) > 0.5 ||
					Math.abs(b.height - (after[i]?.height ?? 0)) > 0.5,
			)
		)
			problems.push({ kind: "jump", what: `${who}: marking it moves the lines` });
		// In a line of text there is no row to keep its height
		const line = document.createElement("div");
		const copy = label.cloneNode(true) as HTMLElement;
		const box = copy.querySelector("input") as HTMLInputElement;
		box.removeAttribute("name");
		line.append(copy);
		document.body.append(line);
		const [on, off] = [true, false].map((checked) => {
			box.checked = checked;
			return [
				line.getBoundingClientRect().height,
				copy.getBoundingClientRect().top - line.getBoundingClientRect().top,
			];
		});
		line.remove();
		if (String(on) !== String(off))
			problems.push({ kind: "jump", what: `${who}: alone in a block, marking it moves its line` });
	}
	return problems;
}

const used = new Set<Exception>();

/** The problems of a page that nobody has allowed, ready to be read in the report. */
export const unexpected = (page: string, width: number, problems: Problem[]) =>
	problems
		.filter((p) => {
			const allowed = EXCEPTIONS.find(
				(e) => e.page === page && e.kind === p.kind && e.what.test(p.what),
			);
			if (allowed) used.add(allowed);
			return !allowed;
		})
		.map((p) => `${page} at ${width} px, ${p.kind}: ${p.what}`);

/** The exceptions of a page that no problem has needed, once it has been looked at. */
export const spare = (page: string, jumps = false) =>
	EXCEPTIONS.filter((e) => e.page === page && (e.kind === "jump") === jumps && !used.has(e)).map(
		(e) => `${page}, ${e.kind} ${e.what}: nothing needs it any more, take it out of EXCEPTIONS`,
	);
