// Component motion, frame by frame (STA-003): nothing jumps at the end, nothing delays an action and no click is lost,
// in every size and variant and in the three browsers.
import type { Locator, Page } from "@playwright/test";
import { expect, hydrated, settled, test } from "../fixtures";
import { centre, jumps, record, steps } from "../frames";

const open = async (page: Page) => {
	await page.goto("/visual/motion/");
	await hydrated(page.locator("astro-island").first());
	await page.evaluate(() => document.fonts.ready);
};
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });

test("press: a click 1 px from any edge counts, in every size and width", async ({ page }) => {
	await open(page);
	const all = page.locator("[data-press]");
	const count = await all.count();
	let clicks = 0;
	for (let i = 0; i < count; i++) {
		const el = all.nth(i);
		await el.scrollIntoViewIfNeeded();
		const { x, y, box } = await centre(el);
		for (const [px, py] of [
			[box.x + 1, y],
			[box.x + box.width - 1, y],
			[x, box.y + 1],
			[x, box.y + box.height - 1],
		] as const) {
			await page.mouse.move(px, py);
			await page.mouse.down();
			await page.waitForTimeout(110);
			await page.mouse.up();
			// Back to its size before the next one
			await page.waitForTimeout(120);
			clicks++;
		}
	}
	await expect(page.locator('[data-case="press"] output')).toHaveText(String(clicks));
});

test("press: it shrinks 3 %, and a disabled button or a link does not", async ({ page }) => {
	await open(page);
	const pressed = async (selector: string) => {
		const el = page.locator(selector).first();
		const { x, y, box } = await centre(el);
		await page.mouse.move(x, y);
		await page.mouse.down();
		await page.waitForTimeout(200);
		const now = (await centre(el)).box.width / box.width;
		await page.mouse.up();
		return now;
	};
	expect(await pressed("[data-press]")).toBeCloseTo(0.97, 2);
	expect(await pressed("[data-still]:disabled")).toBe(1);
	expect(await pressed("[data-still]:not(:disabled)")).toBe(1);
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
			expect(steps(rec, "w"), size).toBeGreaterThan(4);
		}
	}
	// Pressed and loading from its own click: it goes back to its size while it opens the gap
	const save = page.locator("[data-watch]").nth(2);
	const { x, y } = await centre(save);
	await page.mouse.move(x, y);
	await page.mouse.down();
	await page.waitForTimeout(150);
	const rec = await record(page, "[data-watch]", () => page.mouse.up());
	expect(jumps(rec).filter((j) => !j.includes(": o "))).toEqual([]);
	expect(steps(rec, "h")).toBeGreaterThan(3);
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
		const rec = await record(page, at, async () => {
			await options.nth(1).click();
			await page.waitForTimeout(70);
			await options.nth(2).click();
		});
		// Each option draws its own: together they are one path
		const path = rec
			.flatMap((r) => r.samples)
			.filter((s) => s !== null)
			.sort((a, b) => a.t - b.t);
		expect(jumps([{ name, samples: path }]), name).toEqual([]);
		const key = name.startsWith("vertical") ? "y" : "x";
		expect(steps([{ name, samples: path }], key), name).toBeGreaterThan(5);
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
			expect(jumps(rec), mark).toEqual([]);
			expect(steps(rec, "o"), mark).toBeGreaterThan(3);
		}
		await expect(box).not.toBeChecked();
		expect((await centre(row)).box).toEqual(before);
	}
});

for (const touch of [false, true])
	test(`toggle: the handle arrives with its size, ${touch ? "touch" : "mouse"}`, async ({
		browser,
		browserName,
	}) => {
		// biome-ignore lint/suspicious/noSkippedTests: no hay forma de tocar en Firefox con Playwright
		test.skip(touch && browserName === "firefox", "Playwright has no touch in Firefox");
		const context = await browser.newContext({ hasTouch: touch, baseURL: "http://127.0.0.1:4321" });
		const page = await context.newPage();
		await page.goto("/visual/motion/");
		await expect(page.locator("astro-island").first()).not.toHaveAttribute("ssr", /.*/);
		await page.waitForTimeout(300);
		for (const name of ["Toggle sm", "Toggle md", "Slim sm", "Slim md"]) {
			const label = page.locator("label", { hasText: name });
			await label.evaluate((el) =>
				el.querySelector("[aria-hidden] > span")?.setAttribute("data-handle", ""),
			);
			for (const _ of ["on", "off"]) {
				const rec = await record(page, "[data-handle]", () => (touch ? label.tap() : label.click()));
				expect(jumps(rec), name).toEqual([]);
				expect(steps(rec, "x"), name).toBeGreaterThan(4);
			}
			await label.evaluate((el) => el.querySelector("[data-handle]")?.removeAttribute("data-handle"));
		}
		await context.close();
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
			expect(steps(rec, "y"), String(i)).toBeGreaterThan(5);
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
		expect(steps(opened, "o"), name).toBeGreaterThan(4);
		const closed = await record(page, "[role=dialog]", () => page.keyboard.press("Escape"));
		expect(jumps(closed), name).toEqual([]);
		expect(steps(closed, "o"), name).toBeGreaterThan(3);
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
	await page.waitForTimeout(300);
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
	await page.waitForTimeout(300);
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
	await page.waitForTimeout(300);
	await page.keyboard.press("Escape");
	// The focus is back on the opener: Enter opens it again
	await page.keyboard.press("Enter");
	await page.waitForTimeout(400);
	const dialog = page.getByRole("dialog", { name: "Alquiler" });
	await expect(dialog).toBeVisible();
	expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
	await button(page, "Otro modal").click();
	await page.waitForTimeout(300);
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
	await page.waitForTimeout(300);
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
		expect(steps(opened, "y"), String(i)).toBeGreaterThan(3);
		const closed = await record(page, panel, () => page.keyboard.press("Escape"));
		expect(jumps(closed), String(i)).toEqual([]);
		expect(steps(closed, "o"), String(i)).toBeGreaterThan(3);
		await expect(page.locator(panel)).toHaveCount(0);
	}
});

test("floating panels: upwards, they come out going up", async ({ page }) => {
	await open(page);
	const trigger = page.locator('[data-case="floating"]').getByRole("button", { name: "Acciones" });
	await trigger.evaluate((el) =>
		scrollTo(0, scrollY + el.getBoundingClientRect().bottom - innerHeight + 4),
	);
	const rec = await record(page, "[data-trigger]", () => trigger.click());
	const seen = (rec[0]?.samples ?? []).filter((s) => s !== null).filter((s) => s.o > 0);
	expect(seen[0]?.y).toBeLessThan((await centre(trigger)).y + (await page.evaluate(() => scrollY)));
	expect((seen[0]?.y ?? 0) - (seen.at(-1)?.y ?? 0)).toBeGreaterThan(0.3);
});

test("select: a long list with its choice far down opens in place and stays open", async ({ page }) => {
	await page.goto("/components/button/");
	const control = page.locator('[data-playground-controls] [data-prop="iconLeading"]');
	const button = control.locator('button:not([aria-label^="Restablecer"])');
	await page.waitForFunction(() =>
		window.islandReady(document.querySelector('[data-playground-controls] [data-prop="iconLeading"]')),
	);
	await control.evaluate((el) => {
		const group = el.closest("details");
		if (group) group.open = true;
	});
	await settled(button);
	await control.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
	await settled(button);
	const press = async (el: Locator) => {
		const { x, y } = await centre(el);
		await page.mouse.click(x, y);
	};
	await press(button);
	const choice = page.getByRole("option", { name: "Plus", exact: true });
	await choice.evaluate((el) => el.scrollIntoView({ block: "nearest" }));
	await settled(choice);
	await choice.click();
	await expect(page.getByRole("listbox")).toHaveCount(0);
	await control.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
	await settled(button);
	const before = await page.evaluate(() => scrollY);
	await press(button);
	await page.waitForTimeout(400);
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
	await page.waitForTimeout(400);
	await expect(page.getByRole("menu")).toBeVisible();
	await page.keyboard.press("Escape");
	await page.keyboard.press("Enter");
	await page.waitForTimeout(400);
	await expect(page.getByRole("menuitem", { name: "Editar" })).toBeFocused();
});

test("tooltip: from one button to the next there are never two", async ({ page }) => {
	await open(page);
	await button(page, "Uno").scrollIntoViewIfNeeded();
	const [one, two] = [await centre(button(page, "Uno")), await centre(button(page, "Dos"))];
	// In steps: React Aria only trusts the hover once it has seen the pointer move
	await page.mouse.move(one.x, one.y, { steps: 3 });
	await expect(page.getByRole("tooltip").filter({ hasText: "Ayuda Uno" })).toBeVisible();
	await page.waitForTimeout(150);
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
	await page.waitForTimeout(200);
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
	expect(steps(rec, "y")).toBeGreaterThan(5);
	await expect(page.locator(notes)).toHaveCount(3);
	for (let i = 0; i < 6; i++) await launch.click();
	await expect(page.locator(notes)).toHaveCount(5);
	await button(page, "Lanzar corto").click();
	await expect(page.getByText("Se va solo")).toBeVisible();
	await expect(page.getByText("Se va solo")).toHaveCount(0);
});

test("data: bars, arcs and figures go to the new value; the reader has it at once", async ({ page }) => {
	await open(page);
	for (const _ of ["up", "down"]) {
		const rec = await record(page, "[role=progressbar] > div:first-child:not([style*=height])", () =>
			button(page, "Cambiar datos").click(),
		);
		expect(jumps(rec)).toEqual([]);
		expect(steps(rec, "w")).toBeGreaterThan(5);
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

test("on load nothing moves", async ({ page }) => {
	await page.addInitScript(() => {
		const w = window as unknown as { moved: string[] };
		w.moved = [];
		const note = (e: Event) => w.moved.push(`${e.type} ${(e as TransitionEvent).propertyName}`);
		document.addEventListener("transitionstart", note, true);
	});
	await open(page);
	await page.waitForTimeout(500);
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
		await two("y", "[role=status]", () => button(page, "Lanzar aviso").click());
		await expect(page.locator('[data-case="data"]')).toContainText("1.246,35");
	});
});
