// Component motion, frame by frame (STA-003): nothing jumps at the end, nothing delays an action and no click is lost,
// in every size and variant and in the three browsers.
import type { Locator, Page } from "@playwright/test";
import { expect, hydrated, settled, test } from "../fixtures";
import { centre, interrupted, jumps, ran, record, steps, still } from "../frames";

const open = async (page: Page) => {
	await page.goto("/visual/motion/");
	await hydrated(page.locator("astro-island").first());
	await page.evaluate(() => document.fonts.ready);
};
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });

// Every press waits for two transitions, on four edges of each button: one test per edge, or a slow machine runs out of time
for (const edge of ["left", "right", "top", "bottom"] as const)
	test(`press: a click 1 px from the ${edge} edge counts, in every size and width`, async ({ page }) => {
		await open(page);
		const all = page.locator("[data-press]");
		const count = await all.count();
		for (let i = 0; i < count; i++) {
			const el = all.nth(i);
			await el.scrollIntoViewIfNeeded();
			const { x, y, box } = await centre(el);
			const at = {
				left: [box.x + 1, y],
				right: [box.x + box.width - 1, y],
				top: [x, box.y + 1],
				bottom: [x, box.y + box.height - 1],
			}[edge] as [number, number];
			await page.mouse.move(...at);
			await page.mouse.down();
			await still(page);
			await page.mouse.up();
			// Back to its size before the next one
			await still(page);
		}
		await expect(page.locator('[data-case="press"] output')).toHaveText(String(count));
	});

test("press: it shrinks 3 %, and a disabled button, a link or one that opens a panel does not", async ({
	page,
}) => {
	await open(page);
	const pressed = async (selector: string) => {
		const el = page.locator(selector).first();
		const { x, y, box } = await centre(el);
		await page.mouse.move(x, y);
		await page.mouse.down();
		await still(page);
		const now = (await centre(el)).box.width / box.width;
		await page.mouse.up();
		return now;
	};
	expect(await pressed("[data-press]")).toBeCloseTo(0.97, 2);
	expect(await pressed("[data-still]:disabled")).toBe(1);
	expect(await pressed("[data-still]:not(:disabled)")).toBe(1);
	// The panel takes its place from the button: measured while it shrinks, it stays out of line
	expect(await pressed('[data-case="floating"] button[aria-expanded]')).toBe(1);
});

test("loading: the button opens and closes the gap of its spinner", async ({ page }) => {
	await open(page);
	for (const size of ["xs", "sm", "md", "lg", "xl"]) {
		for (const _ of ["on", "off"]) {
			const rec = await record(page, "[data-watch]", () => button(page, `Cargar ${size}`).click());
			// Its opacity changes at once: disabled is said at the first moment
			expect(
				jumps(rec).filter((j) => !j.includes(": o ")),
				size,
			).toEqual([]);
			expect(steps(rec, "w"), size).toBeGreaterThan(1);
		}
	}
	// Pressed and loading from its own click: it goes back to its size while it opens the gap
	const save = page.locator("[data-watch]").nth(2);
	const { x, y } = await centre(save);
	await page.mouse.move(x, y);
	await page.mouse.down();
	await still(page);
	const rec = await record(page, "[data-watch]", () => page.mouse.up());
	expect(jumps(rec).filter((j) => !j.includes(": o "))).toEqual([]);
	expect(steps(rec, "h")).toBeGreaterThan(1);
});

test("tabs and button groups: the indicator slides, changes course half way and stays in place", async ({
	page,
}) => {
	await open(page);
	const lists = page.locator('[data-case="tabs"]').locator('[role="tablist"], fieldset');
	const count = await lists.count();
	for (let i = 0; i < count; i++) {
		const list = lists.nth(i);
		const name = (await list.getAttribute("aria-label")) ?? "";
		const options = list.locator('[role="tab"], button');
		const at = `[aria-label="${name}"] :is([role=tab],button) > span[aria-hidden].absolute`;
		await list.scrollIntoViewIfNeeded();
		const rec = await record(page, at, () =>
			interrupted(
				page,
				() => options.nth(1).click(),
				() => options.nth(2).click(),
			),
		);
		// Each option draws its own: together they are one path
		const path = rec
			.flatMap((r) => r.samples)
			.filter((s) => s !== null)
			.sort((a, b) => a.t - b.t);
		expect(jumps([{ name, samples: path, ran: [] }]), name).toEqual([]);
		const key = name.startsWith("vertical") ? "y" : "x";
		expect(steps([{ name, samples: path, ran: [] }], key), name).toBeGreaterThan(1);
		const end = path.at(-1);
		const target = (await centre(options.nth(2))).box;
		expect(Math.abs((end?.x ?? 0) - target.x - (await page.evaluate(() => scrollX))), name).toBeLessThan(
			2,
		);
	}
});

test("choices: marks grow or draw, fade whole and leave the text in place", async ({ page }) => {
	await open(page);
	for (const size of ["sm", "md"]) {
		const box = page.getByLabel(`Casilla ${size}`);
		const row = page.locator("label", { hasText: `Casilla ${size}` });
		const mark = `label:has-text("Casilla ${size}")`;
		await row.scrollIntoViewIfNeeded();
		const before = (await centre(row)).box;
		for (const _ of ["on", "off"]) {
			await page.evaluate((s) => {
				const label = [...document.querySelectorAll("label")].find((l) => l.textContent === s);
				label?.querySelector("span:has(> svg:only-child)")?.setAttribute("data-mark", "");
			}, `Casilla ${size}`);
			const rec = await record(page, "[data-mark]", () => row.click());
			// The mark shows in 60 ms, while the stroke is drawn
			expect(jumps(rec, 60), mark).toEqual([]);
			expect(steps(rec, "o"), mark).toBeGreaterThan(1);
		}
		await expect(box).not.toBeChecked();
		expect((await centre(row)).box).toEqual(before);
	}
});

for (const touch of [false, true])
	test.describe(touch ? "touch" : "mouse", () => {
		test.use({ hasTouch: touch });
		test("toggle: the handle arrives with its size", async ({ page, browserName }) => {
			// biome-ignore lint/suspicious/noSkippedTests: there is no way to touch in Firefox with Playwright
			test.skip(touch && browserName === "firefox", "Playwright has no touch in Firefox");
			await open(page);
			for (const name of ["Toggle sm", "Toggle md", "Slim sm", "Slim md"]) {
				const label = page.locator("label", { hasText: name });
				await label.evaluate((el) =>
					el.querySelector("[aria-hidden] > span")?.setAttribute("data-handle", ""),
				);
				for (const _ of ["on", "off"]) {
					const rec = await record(page, "[data-handle]", () =>
						touch ? label.tap() : label.click(),
					);
					expect(jumps(rec), name).toEqual([]);
					expect(steps(rec, "x"), name).toBeGreaterThan(1);
				}
				await label.evaluate((el) =>
					el.querySelector("[data-handle]")?.removeAttribute("data-handle"),
				);
			}
		});
	});

test("folds: what is below moves without a jump, both ways", async ({ page }) => {
	await open(page);
	const folds = page.locator('[data-case="folds"]');
	const triggers = [
		folds.getByRole("button", { name: "Corta" }),
		folds.getByRole("button", { name: "Larga" }),
		folds.locator("summary", { hasText: /^Bloque$/ }),
		folds.getByRole("button", { name: "Informes" }),
		folds.locator("summary", { hasText: "Informes" }),
	];
	for (const [i, trigger] of triggers.entries()) {
		for (const _ of ["open", "close"]) {
			const rec = await record(page, '[data-case="folds"] :is([data-below], a[href="#ajustes"])', () =>
				trigger.click(),
			);
			expect(jumps(rec), String(i)).toEqual([]);
			expect(steps(rec, "y"), String(i)).toBeGreaterThan(1);
		}
	}
});

test("folds: a closed answer does not take the focus", async ({ page }) => {
	await open(page);
	await button(page, "Con enlace").focus();
	await page.keyboard.press("Tab");
	const link = page.locator('a[href="#dentro"]');
	await expect(link).not.toBeFocused();
	await expect(page.getByRole("link", { name: "Dentro" })).toHaveCount(0);
});

test("layers: modal and slideouts come and go without a jump", async ({ page }) => {
	await open(page);
	for (const name of ["Abrir modal", "Slideout right", "Slideout left", "Slideout bottom", "Buscar"]) {
		// With the keyboard: Safari does not focus a button when it is clicked
		await button(page, name).focus();
		const opened = await record(page, "[role=dialog]", () => page.keyboard.press("Enter"));
		expect(jumps(opened), name).toEqual([]);
		expect(ran(opened, "opacity"), name).toBe(true);
		const closed = await record(page, "[role=dialog]", () => page.keyboard.press("Escape"));
		expect(jumps(closed), name).toEqual([]);
		expect(ran(closed, "opacity"), name).toBe(true);
		await expect(page.getByRole("dialog")).toHaveCount(0);
		await expect(button(page, name)).toBeFocused();
	}
});

test("modal: while it leaves, the page works, the focus is back and the title is still there", async ({
	page,
}) => {
	await open(page);
	await button(page, "Abrir modal").focus();
	await page.keyboard.press("Enter");
	await expect(page.getByRole("dialog", { name: "Alquiler" })).toBeVisible();
	await still(page);
	const during = await page.evaluate(
		() =>
			new Promise<{ title?: string; focus?: string | null; left: number }>((done) => {
				const dialog = document.querySelector("[role=dialog]");
				dialog?.querySelector<HTMLElement>('[aria-label="Cerrar"]')?.click();
				setTimeout(
					() =>
						done({
							title: document.querySelector("[role=dialog] h2")?.textContent ?? undefined,
							focus: document.activeElement?.textContent,
							left: document.querySelectorAll("[role=dialog]").length,
						}),
					50,
				);
			}),
	);
	expect(during).toEqual({ title: "Alquiler", focus: "Abrir modal", left: 1 });
	await expect(page.getByRole("dialog")).toHaveCount(0);
	await button(page, "Abrir modal").click();
	await still(page);
	const target = await centre(page.locator("button", { hasText: "Pulsado" }));
	await page.keyboard.press("Escape");
	await page.mouse.click(target.x, target.y);
	await expect(button(page, "Pulsado 1")).toBeVisible();
});

test("modal: opened again half way, it stays open with the focus inside; two at a time close one by one", async ({
	page,
}) => {
	await open(page);
	await button(page, "Abrir modal").focus();
	await page.keyboard.press("Enter");
	await still(page);
	await page.keyboard.press("Escape");
	// The focus is back on the opener: Enter opens it again
	await page.keyboard.press("Enter");
	await still(page);
	const dialog = page.getByRole("dialog", { name: "Alquiler" });
	await expect(dialog).toBeVisible();
	expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
	await button(page, "Otro modal").click();
	await still(page);
	await page.keyboard.press("Escape");
	await expect(page.getByRole("dialog", { name: "Segundo" })).toHaveCount(0);
	await expect(dialog).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("modal opened from a menu gives the focus back to the menu button", async ({ page }) => {
	await open(page);
	const more = page.getByRole("button", { name: "Más" });
	await more.click();
	await page.getByRole("menuitem", { name: "Abrir desde menú" }).click();
	await expect(page.getByRole("dialog", { name: "Desde menú" })).toBeVisible();
	await still(page);
	await page.keyboard.press("Escape");
	await expect(page.getByRole("dialog")).toHaveCount(0);
	await expect(more).toBeFocused();
});

test("command menu: it takes what is typed right after opening", async ({ page }) => {
	await open(page);
	await button(page, "Buscar").focus();
	await page.keyboard.press("Enter");
	await page.keyboard.type("modal");
	await expect(page.getByRole("combobox", { name: /busca/i })).toHaveValue("modal");
});

test("floating panels: they come out of their button and leave without a jump", async ({ page }) => {
	await open(page);
	const area = page.locator('[data-case="floating"]');
	const triggers = [
		area.getByRole("button", { name: "Acciones" }),
		area.getByRole("button", { name: /Mes/ }).first(),
		area.getByRole("button", { name: /Meses/ }).first(),
	];
	const panel = "[data-trigger]";
	for (const [i, trigger] of triggers.entries()) {
		const opened = await record(page, panel, () => trigger.click());
		expect(jumps(opened), String(i)).toEqual([]);
		expect(ran(opened, "translate"), String(i)).toBe(true);
		const closed = await record(page, panel, () => page.keyboard.press("Escape"));
		expect(jumps(closed), String(i)).toEqual([]);
		expect(ran(closed, "opacity"), String(i)).toBe(true);
		await expect(page.locator(panel)).toHaveCount(0);
	}
});

test("floating panels: upwards, they come out going up", async ({ page }) => {
	await open(page);
	const trigger = page.locator('[data-case="floating"]').getByRole("button", { name: "Acciones" });
	await trigger.evaluate((el) =>
		scrollTo(0, scrollY + el.getBoundingClientRect().bottom - innerHeight + 4),
	);
	// Slowed down: on a slow machine it can end before the recorder reads where it came from
	await page.evaluate(() => {
		const slow = new CSSStyleSheet();
		slow.replaceSync("[data-trigger] { transition-duration: 5s !important }");
		document.adoptedStyleSheets = [...document.adoptedStyleSheets, slow];
	});
	const rec = await record(page, "[data-trigger]", () => trigger.click());
	await expect(page.locator("[data-trigger]")).toHaveAttribute("data-placement", "top");
	expect(rec[0]?.ran).toContain("translate 0px 4px");
});

test("select: a long list with its choice far down opens in place and stays open", async ({ page }) => {
	await open(page);
	const control = page.locator('[data-case="long-list"]');
	const button = control.getByRole("button");
	await control.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
	await settled(button);
	const press = async (el: Locator) => {
		const { x, y } = await centre(el);
		await page.mouse.click(x, y);
	};
	await press(button);
	const choice = page.getByRole("option", { name: "Ciudad 60", exact: true });
	await choice.evaluate((el) => el.scrollIntoView({ block: "nearest" }));
	await settled(choice);
	await choice.click();
	await expect(page.getByRole("listbox")).toHaveCount(0);
	await control.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
	await settled(button);
	const before = await page.evaluate(() => scrollY);
	await press(button);
	await still(page);
	await expect(choice).toBeInViewport();
	expect(await page.evaluate(() => scrollY)).toBe(before);
});

test("dropdown: Enter, arrow and Enter without waiting runs the option once", async ({ page }) => {
	await open(page);
	await page.locator('[data-case="floating"]').getByRole("button", { name: "Acciones" }).focus();
	await page.keyboard.press("Enter");
	await page.keyboard.press("ArrowDown");
	await page.keyboard.press("ArrowUp");
	await page.keyboard.press("Enter");
	await expect(page.locator('[data-case="press"] output')).toHaveText("1");
	await expect(page.getByRole("menu")).toHaveCount(0);
	await expect(
		page.locator('[data-case="floating"]').getByRole("button", { name: "Acciones" }),
	).toBeFocused();
});

test("select: another one opened right after choosing stays open, and the same one opened again takes the keyboard", async ({
	page,
}) => {
	await open(page);
	const area = page.locator('[data-case="floating"]');
	await area.getByRole("button", { name: /Mes/ }).first().click();
	await page.getByRole("option", { name: "Febrero" }).click();
	await area.getByRole("button", { name: "Acciones" }).click();
	await still(page);
	await expect(page.getByRole("menu")).toBeVisible();
	await page.keyboard.press("Escape");
	await page.keyboard.press("Enter");
	await still(page);
	await expect(page.getByRole("menuitem", { name: "Editar" })).toBeFocused();
});

test("tooltip: from one button to the next there are never two", async ({ page }) => {
	await open(page);
	await button(page, "Uno").scrollIntoViewIfNeeded();
	const [one, two] = [await centre(button(page, "Uno")), await centre(button(page, "Dos"))];
	// In steps: React Aria only trusts the hover once it has seen the pointer move
	await page.mouse.move(one.x, one.y, { steps: 3 });
	await expect(page.getByRole("tooltip").filter({ hasText: "Ayuda Uno" })).toBeVisible();
	await still(page);
	await page.evaluate(() => {
		const w = window as unknown as { most: number };
		w.most = 0;
		const look = () => {
			const seen = [...document.querySelectorAll("[role=tooltip]")].filter(
				(t) => getComputedStyle(t).visibility !== "hidden",
			);
			w.most = Math.max(w.most, seen.length);
			requestAnimationFrame(look);
		};
		look();
	});
	await page.mouse.move(two.x, two.y, { steps: 6 });
	await expect(page.getByRole("tooltip").filter({ hasText: "Ayuda Dos" })).toBeVisible();
	await still(page);
	await expect(page.getByRole("tooltip")).toHaveCount(1);
	expect(await page.evaluate(() => (window as unknown as { most: number }).most)).toBe(1);
});

test("toasts: they come, fold and make room without a jump; five at most", async ({ page }) => {
	await open(page);
	const launch = button(page, "Lanzar aviso");
	const notes = "[role=status]";
	for (let i = 1; i <= 4; i++) {
		const rec = await record(page, notes, () => launch.click(), 450);
		expect(jumps(rec), `in ${i}`).toEqual([]);
	}
	const rec = await record(page, notes, () =>
		page.locator(notes, { hasText: "Aviso 3" }).getByRole("button").click(),
	);
	expect(jumps(rec)).toEqual([]);
	expect(steps(rec, "y")).toBeGreaterThan(1);
	await expect(page.locator(notes)).toHaveCount(3);
	for (let i = 0; i < 6; i++) await launch.click();
	await expect(page.locator(notes)).toHaveCount(5);
	await button(page, "Lanzar corto").click();
	await expect(page.getByText("Se va solo")).toBeVisible();
	await expect(page.getByText("Se va solo")).toHaveCount(0);
});

// Firefox shows the end of an entry before its start when something measures the page as it comes in, as a real page does,
// and the entry is a transition from `@starting-style` that changes a size or a place
test("entries: measured as they come in, none is seen whole before it starts", async ({ page }) => {
	await open(page);
	for (const [name, selector] of [
		["Señalar", "[data-spotlight-ring]"],
		["Escribir", '[data-case="chat"] [role=log] > div > div:last-child'],
		["Lanzar aviso", "section[aria-label=Avisos] > div > div:last-child"],
	] as const) {
		const heights = await button(page, name).evaluate(async (el, sel) => {
			const before = document.querySelector(sel);
			(el as HTMLElement).click();
			// React paints a click in a microtask
			while (document.querySelector(sel) === before) await Promise.resolve();
			const height = () => document.querySelector(sel)?.getBoundingClientRect().height ?? 0;
			const seen = [height()];
			for (let i = 0; i < 3; i++) {
				await new Promise(requestAnimationFrame);
				seen.push(height());
			}
			const moving = document.querySelector(sel)?.getAnimations() ?? [];
			await Promise.allSettled(moving.map((a) => a.finished));
			return { seen, end: height() };
		}, selector);
		expect(heights.end, name).toBeGreaterThan(20);
		expect(heights.seen[0], `${name}: ${heights.seen}`).toBeLessThan(heights.end / 2);
	}
});

test("chat: a message opens its room from nothing", async ({ page }) => {
	await open(page);
	const rec = await record(page, '[data-case="chat"] [role=log] > div > div', () =>
		button(page, "Escribir").click(),
	);
	expect(jumps(rec)).toEqual([]);
	expect(steps(rec, "h")).toBeGreaterThan(1);
});

test("data: bars, arcs and figures go to the new value; the reader has it at once", async ({ page }) => {
	await open(page);
	for (const _ of ["up", "down"]) {
		const rec = await record(page, "[role=progressbar] > div:first-child:not([style*=height])", () =>
			button(page, "Cambiar datos").click(),
		);
		expect(jumps(rec)).toEqual([]);
		expect(steps(rec, "w")).toBeGreaterThan(1);
	}
	const seen = await page.evaluate(
		() =>
			new Promise<{ now: string | null; texts: string[]; read: string[] }>((done) => {
				const bar = document.querySelector('[role=progressbar][aria-label="right"]');
				const card = [...document.querySelectorAll('[data-case="data"] *')].find(
					(e) => e.children.length === 0 && e.textContent?.includes("€"),
				)?.parentElement as HTMLElement;
				const texts = new Set<string>();
				const read = new Set<string>();
				[...document.querySelectorAll("button")]
					.find((b) => b.textContent === "Cambiar datos")
					?.click();
				let now: string | null = null;
				const start = performance.now();
				const look = () => {
					now ??= bar?.getAttribute("aria-valuenow") ?? null;
					const hidden = card.querySelector("[aria-hidden]")?.textContent ?? "";
					texts.add(hidden || (card.textContent ?? ""));
					if (hidden) read.add(card.querySelector(".sr-only")?.textContent ?? "");
					if (performance.now() - start < 500) requestAnimationFrame(look);
					else done({ now, texts: [...texts], read: [...read] });
				};
				requestAnimationFrame(look);
			}),
	);
	expect(seen.now).toBe("84");
	expect(seen.texts.length).toBeGreaterThan(5);
	expect(seen.texts.at(-1)).toContain("1.246,35");
	expect(seen.read.map((t) => t.replace(/\s/g, " "))).toEqual(["1.246,35 €"]);
});

test("pagination dots: the mark travels in the same time to any page, and stops on it", async ({ page }) => {
	await open(page);
	for (const name of ["dot md", "dot lg", "line md", "line lg"]) {
		const group = page.getByRole("group", { name, exact: true });
		await group.scrollIntoViewIfNeeded();
		for (const n of [8, 3]) {
			const target = group.getByRole("button").nth(n - 1);
			const rec = await record(page, `[aria-label="${name}"] [data-mark]`, () => target.click());
			expect(jumps(rec), name).toEqual([]);
			expect(steps(rec, "x"), name).toBeGreaterThan(1);
			const mark = await group.locator("[data-mark]").boundingBox();
			expect(mark, name).toEqual((await centre(target)).box);
		}
	}
});

test("pagination dots that fill: a jump goes over the lines one after another, from where the first one was", async ({
	page,
}) => {
	await open(page);
	const group = page.getByRole("group", { name: "fill", exact: true });
	await group.scrollIntoViewIfNeeded();
	const sweep = (n: number) =>
		page.evaluate(async (at) => {
			const lines = [...document.querySelectorAll('[aria-label="fill"] button')];
			const total = () =>
				lines.map((l) => {
					const fill = l.querySelector("span > span") as HTMLElement;
					return fill.getBoundingClientRect().width / l.getBoundingClientRect().width;
				});
			// Partly full: that is where a jump used to be seen
			while ((total()[0] ?? 0) < 0.4 && at === 8) await new Promise(requestAnimationFrame);
			const seen = [total()];
			(lines[at - 1] as HTMLElement).click();
			const start = performance.now();
			while (performance.now() - start < 330) {
				await new Promise(requestAnimationFrame);
				seen.push(total());
			}
			return seen;
		}, n);
	const go = await sweep(8);
	const first = go.map((s) => s[0] ?? 0);
	// The first one goes on from where it was, and never goes back
	for (const [i, v] of first.entries()) expect(v).toBeGreaterThanOrEqual((first[i - 1] ?? 0) - 0.01);
	// One after another: a line does not start until the one before is full
	for (const s of go)
		for (let i = 1; i < 7; i++) if ((s[i] ?? 0) > 0.02) expect(s[i - 1]).toBeGreaterThan(0.98);
	expect(go.some((s) => (s[3] ?? 0) < 0.5 && (s[1] ?? 0) > 0.98)).toBe(true);
	expect(go.at(-1)?.slice(0, 7)).toEqual([1, 1, 1, 1, 1, 1, 1]);
	const back = await sweep(3);
	for (const s of back)
		for (let i = 3; i < 7; i++) if ((s[i] ?? 0) < 0.98) expect(s[i + 1]).toBeLessThan(0.02);
	expect(back.at(-1)?.slice(3)).toEqual([0, 0, 0, 0, 0]);
	expect(back.at(-1)?.[2]).toBeLessThan(0.2);
});

test("steps: the line fills before the mark changes, and nothing else moves", async ({ page }) => {
	await open(page);
	for (const type of ["icons-centered", "icons-text", "minimal-connected"]) {
		const box = page.locator(`[data-steps="${type}"]`);
		await box.scrollIntoViewIfNeeded();
		await box.getByRole("button").nth(1).click();
		await still(page);
		const before = (await centre(box)).box;
		const seen = await box.evaluate(async (el) => {
			const items = [...el.querySelectorAll("li")];
			const line = items[1]?.querySelector('[class*="bg-size-"]') as HTMLElement;
			const mark = items[2]?.querySelector('[class*="border-brand"]') as HTMLElement;
			items[2]?.querySelector("button")?.click();
			const out: { line: number; mark: number }[] = [];
			const start = performance.now();
			while (performance.now() - start < 400) {
				await new Promise(requestAnimationFrame);
				const size = getComputedStyle(line).backgroundSize.split(" ").map(Number.parseFloat);
				out.push({ line: Math.min(...size), mark: Number(getComputedStyle(mark).opacity) });
			}
			return out;
		});
		expect(
			seen.some((s) => s.line > 5 && s.line < 95),
			type,
		).toBe(true);
		for (const s of seen) if (s.mark > 0.05) expect(s.line, type).toBeGreaterThan(90);
		expect(seen.at(-1), type).toEqual({ line: 100, mark: 1 });
		expect((await centre(box)).box, type).toEqual(before);
	}
});

test("steps: a jump goes line by line there and back, and ends at the same time", async ({ page }) => {
	await open(page);
	for (const type of ["icons-centered", "icons-text", "text-line", "minimal-connected"]) {
		const box = page.locator(`[data-steps="${type}"]`);
		await box.scrollIntoViewIfNeeded();
		const jump = (n: number) =>
			box.evaluate(async (el, at) => {
				const lines = [...el.querySelectorAll('[class*="bg-size-"]')];
				const full = () =>
					lines.map((l) =>
						Math.min(...getComputedStyle(l).backgroundSize.split(" ").map(Number.parseFloat)),
					);
				const seen = [full()];
				el.querySelectorAll("button")[at]?.click();
				const start = performance.now();
				while (performance.now() - start < 360) {
					await new Promise(requestAnimationFrame);
					seen.push(full());
				}
				return seen;
			}, n);
		await box.getByRole("button").first().click();
		await still(page);
		const go = await jump(3);
		for (const s of go)
			for (let i = 1; i < s.length; i++)
				if ((s[i] ?? 0) > 2) expect(s[i - 1], type).toBeGreaterThan(98);
		expect(
			go.at(-1)?.every((v) => v === 100),
			type,
		).toBe(true);
		const back = await jump(0);
		// The first bar of `text-line` is the one of the first step: it stays
		const first = type === "text-line" ? 1 : 0;
		for (const s of back)
			for (let i = first; i < s.length - 1; i++)
				if ((s[i] ?? 0) < 98) expect(s[i + 1], type).toBeLessThan(2);
		expect(
			back
				.at(-1)
				?.slice(first)
				.every((v) => v === 0),
			type,
		).toBe(true);
	}
});

test("spotlight: the frame is drawn from its corner, then the note, and leaves without moving anything", async ({
	page,
}) => {
	await open(page);
	const below = page.locator("[data-spot-below]");
	const place = (await centre(below)).box;
	const ring = "[data-spotlight-ring]";
	const rec = await record(page, ring, () => button(page, "Señalar").click());
	expect(jumps(rec)).toEqual([]);
	expect(steps(rec, "w")).toBeGreaterThan(1);
	expect(steps(rec, "x")).toBe(1);
	expect(steps(rec, "y")).toBe(1);
	const y = async () => (await centre(below)).box.height;
	expect(await y()).toBe(place.height);
	const out = await record(page, `${ring}, [data-spotlight-note]`, () => button(page, "Señalar").click());
	expect(jumps(out)).toEqual([]);
	await expect(page.locator(ring)).toHaveCount(0);
	// Asked for again half way out, it stays
	await button(page, "Señalar").click();
	await still(page);
	await interrupted(
		page,
		() => button(page, "Señalar").click(),
		() => button(page, "Señalar").click(),
	);
	await still(page);
	await expect(page.locator(ring)).toHaveCSS("opacity", "1");
	await expect(page.getByRole("status").filter({ hasText: "Una nota" })).toHaveCount(1);
});

test("slider: a click slides the handle, and pulled it stays under the pointer", async ({ page }) => {
	await open(page);
	const slider = page.getByRole("group", { name: "Volumen" });
	await slider.scrollIntoViewIfNeeded();
	const track = slider.locator("> div");
	const thumb = '[role=group][aria-label="Volumen"] .size-6';
	const { box, y } = await centre(track);
	const rec = await record(page, thumb, () => page.mouse.click(box.x + box.width * 0.8, y));
	expect(jumps(rec, 150)).toEqual([]);
	expect(steps(rec, "x")).toBeGreaterThan(1);
	await expect(slider.getByRole("slider")).toHaveValue("80");
	await page.mouse.move(box.x + box.width * 0.8, y);
	await page.mouse.down();
	for (const at of [0.7, 0.45, 0.2]) {
		await page.mouse.move(box.x + box.width * at, y);
		// What is seen two frames later: sliding, it would still be far behind
		await page.evaluate(async () => {
			for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame);
		});
		const x = (await centre(page.locator(thumb))).x;
		// One step of the slider is 1 %
		expect(Math.abs(x - box.x - box.width * at)).toBeLessThan(box.width * 0.01);
	}
	await page.mouse.up();
});

test("tree: a folder unfolds and folds without a jump, also half way and with another inside", async ({
	page,
}) => {
	await open(page);
	for (const type of ["classic", "advanced"]) {
		const box = page.locator(`[data-tree="${type}"]`);
		await box.scrollIntoViewIfNeeded();
		const row = (name: string) => box.getByRole("row", { name, exact: true });
		const toggle = async (name: string) => {
			await row(name).focus();
			const open = (await row(name).getAttribute("aria-expanded")) === "true";
			await page.keyboard.press(open ? "ArrowLeft" : "ArrowRight");
		};
		const below = `[data-tree="${type}"] [data-tree-below]`;
		const closed = (await centre(page.locator(below))).box.y;
		for (const name of ["src", "test", "ui", "src"]) {
			const rec = await record(page, below, () => toggle(name));
			expect(jumps(rec, 260), `${type} ${name}`).toEqual([]);
			expect(steps(rec, "y"), `${type} ${name}`).toBeGreaterThan(1);
		}
		// Closed: the keyboard goes to the next row that is seen, and nothing is left behind
		await expect(row("src")).toBeFocused();
		await expect(box.getByRole("row")).toHaveCount(4);
		await expect(box.locator("[inert]")).toHaveCount(0);
		await page.keyboard.press("ArrowDown");
		await expect(row("test")).toBeFocused();
		await toggle("test");
		// Changing its mind at once, it turns round from where it is
		const rec = await record(page, below, async () => {
			await toggle("src");
			await page.waitForFunction(
				([s, y]) =>
					(document.querySelector(s as string)?.getBoundingClientRect().y ?? 0) > Number(y) + 8,
				[below, closed] as const,
			);
			await toggle("src");
		});
		expect(jumps(rec, 260), `${type} back`).toEqual([]);
		await expect(box.locator("[inert]")).toHaveCount(0);
		expect(Math.abs((await centre(page.locator(below))).box.y - closed)).toBeLessThan(1);
	}
});

test("on load nothing moves", async ({ page }) => {
	await page.addInitScript(() => {
		const w = window as unknown as { moved: string[] };
		w.moved = [];
		const note = (e: Event) => w.moved.push(`${e.type} ${(e as TransitionEvent).propertyName}`);
		document.addEventListener("transitionstart", note, true);
	});
	await open(page);
	await still(page);
	expect(await page.evaluate(() => (window as unknown as { moved: string[] }).moved)).toEqual([]);
});

test.describe("reduced motion", () => {
	test.use({ contextOptions: { reducedMotion: "reduce" } });
	test("every change is immediate and complete", async ({ page }) => {
		await open(page);
		const two = async (key: "x" | "y" | "w" | "h" | "o", selector: string, act: () => Promise<unknown>) =>
			expect(steps(await record(page, selector, act, 400), key), selector).toBeLessThanOrEqual(2);
		await two("y", '[data-case="folds"] [data-below]', () => button(page, "Larga").click());
		await two("w", "[data-watch]", () => button(page, "Cargar md").click());
		await two("w", "[role=progressbar] > div:first-child", () => button(page, "Cambiar datos").click());
		await two("o", "[role=dialog]", () => button(page, "Abrir modal").click());
		await page.keyboard.press("Escape");
		await expect(page.getByRole("dialog")).toHaveCount(0, { timeout: 100 });
		await two("w", "[data-spotlight-ring]", () => button(page, "Señalar").click());
		await two("y", '[data-tree="classic"] [data-tree-below]', async () => {
			await page.getByRole("row", { name: "src", exact: true }).first().focus();
			await page.keyboard.press("ArrowRight");
		});
		await two("x", '[aria-label="dot md"] [data-mark]', () =>
			page.getByRole("group", { name: "dot md" }).getByRole("button").last().click(),
		);
		await two("y", "[role=status]:not([data-spotlight-note])", () =>
			button(page, "Lanzar aviso").click(),
		);
		await expect(page.locator('[data-case="data"]')).toContainText("1.246,35");
	});
});
