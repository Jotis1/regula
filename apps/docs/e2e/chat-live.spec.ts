// ChatBox and StreamPinnedMessage in the browser (add-live-interaction-pieces, D3 and D7-D9): badges next to the name,
// marked links, the animated example that receives messages, the selectable chat and the cut at four lines.
import type { Locator, Page } from "@playwright/test";
import { expect, hydrated, test } from "./fixtures";

/** The section of the interactive example, with its island already hydrated. */
async function example(page: Page, path: string): Promise<Locator> {
	await page.goto(path);
	const pg = page.locator("section[aria-labelledby=ejemplo]");
	await pg.scrollIntoViewIfNeeded();
	await hydrated(pg.locator("astro-island").first());
	await expect(pg.locator("[data-playground]")).toBeVisible();
	// The example goes inside a Suspense (one module per component): the island hydrates before React commits it, and a
	// click in that gap is lost
	await expect
		.poll(() => pg.locator("[data-playground]").evaluate((el) => window.islandReady(el)))
		.toBe(true);
	return pg;
}

/** The control of a prop, with its group open and in view. */
async function control(pg: Locator, prop: string): Promise<Locator> {
	const el = pg.locator(`[data-playground-controls] [data-prop="${prop}"]`);
	const group = el.locator("xpath=ancestor::details[1]");
	if (!(await group.evaluate((d) => (d as HTMLDetailsElement).open)))
		await group.locator("> summary").click();
	await el.evaluate((node) => node.scrollIntoView({ block: "center", behavior: "instant" }));
	return el;
}

const rows = (pg: Locator) => pg.locator("[data-playground-preview] [role=log] > div > *");

test.describe("Insignias junto al nombre", () => {
	test("Mensaje largo con insignias: insignias y nombre en la misma línea, centrados a ±1 px", async ({
		page,
	}) => {
		await page.setViewportSize({ width: 800, height: 600 });
		await page.goto("/visual/chat-box/?theme=dark");
		await page.evaluate(() => document.fonts.ready);
		// The two chats of the example: 420 px and 400 px wide
		const long = page.locator("[role=log] > div > div").filter({ hasText: "nada de gritar" });
		await expect(long).toHaveCount(2);
		for (const row of await long.all()) {
			const m = await row.evaluate((el) => {
				const group = el.firstElementChild as HTMLElement;
				const badges = [...group.querySelectorAll("[role=img]")].map((b) =>
					b.getBoundingClientRect(),
				);
				const name = group.querySelector(".font-semibold")?.getBoundingClientRect() as DOMRect;
				const line = Number.parseFloat(getComputedStyle(el).lineHeight);
				return {
					count: badges.length,
					tops: badges.map((b) => b.top),
					nameTop: name.top,
					centers: badges.map((b) => b.top + b.height / 2),
					nameCenter: name.top + name.height / 2,
					line,
					rowTop: el.getBoundingClientRect().top,
				};
			});
			expect(m.count).toBe(3);
			// Everything on the first line of the row
			for (const top of [...m.tops, m.nameTop]) expect(top - m.rowTop).toBeLessThan(m.line);
			for (const c of m.centers) expect(Math.abs(c - m.nameCenter)).toBeLessThanOrEqual(1);
		}
	});
});

test.describe("Enlaces en el chat", () => {
	test("se marcan subrayados, sin enlace que pulsar", async ({ page }) => {
		await page.goto("/visual/chat-box/?theme=dark");
		const link = page.locator("[role=log] span", { hasText: /^https:\/\/jotis\.me\/clips$/ }).first();
		await expect(link).toBeVisible();
		await expect(link).toHaveCSS("text-decoration-line", "underline");
		await expect(page.locator("[role=log] a")).toHaveCount(0);
	});
});

test.describe("Chat animado en el ejemplo", () => {
	test("Animación apagada: el chat del ejemplo no cambia", async ({ page }) => {
		// The clock is the one of the test: more than one interval of the animated chat passes without waiting for it
		await page.clock.install();
		const pg = await example(page, "/components/chat-box/");
		const before = await rows(pg).allTextContents();
		await page.clock.runFor(3500);
		expect(await rows(pg).allTextContents()).toEqual(before);
	});

	test("Encender la animación: entra un mensaje nuevo con su entrada, y la ventana no pasa de 8", async ({
		page,
	}) => {
		await page.clock.install();
		const pg = await example(page, "/components/chat-box/");
		const n = await rows(pg).count();
		const toggle = (await control(pg, "animate")).getByRole("switch");
		await toggle.locator("xpath=ancestor::label[1]").click();
		await expect(rows(pg)).toHaveCount(n + 1, { timeout: 5000 });
		await expect(rows(pg).last()).toHaveClass(/starting:opacity-0/);
		// The code is still the one of the component, without the timer
		await expect(pg.locator("[data-playground-code]")).toContainText("animate");
		await expect(pg.locator("[data-playground-code]")).not.toContainText("setInterval");
		await expect.poll(() => rows(pg).count(), { timeout: 25_000, intervals: [2500] }).toBe(8);
		await page.clock.runFor(3000);
		expect(await rows(pg).count()).toBe(8);
	});
});

/** Turns `animate` on, stops the entry of the next message and reads where the one above is at each moment. */
async function entry(page: Page) {
	const pg = await example(page, "/components/chat-box/");
	const toggle = (await control(pg, "animate")).getByRole("switch");
	await toggle.locator("xpath=ancestor::label[1]").click();
	// The first one opens the list: the second one arrives with the rows already in place
	await expect(rows(pg).filter({ hasText: "Ford Retro" })).toHaveCount(1, { timeout: 10_000 });
	return pg.locator("[data-playground-preview] [role=log] > div").evaluate(
		(list) =>
			new Promise<{ tops: number[]; rest: number; props: string[] }>((resolve) => {
				const seen = new MutationObserver(() => {
					const row = list.lastElementChild as HTMLElement;
					const above = row.previousElementSibling as HTMLElement;
					const top = () => above.getBoundingClientRect().top;
					row.getBoundingClientRect();
					const running = row.getAnimations();
					for (const a of running) a.pause();
					const tops = [0, 50, 100, 150, 200, 249].map((t) => {
						for (const a of running) a.currentTime = t;
						return top();
					});
					for (const a of running) a.finish();
					seen.disconnect();
					resolve({
						tops,
						rest: top(),
						props: running.map(
							(a) =>
								(a as CSSTransition).transitionProperty ?? (a as CSSAnimation).animationName,
						),
					});
				});
				seen.observe(list, { childList: true });
			}),
	);
}

test.describe("Entrada que empuja", () => {
	test("al llegar un mensaje, el de encima sube poco a poco y no salta al terminar", async ({ page }) => {
		const { tops, rest, props } = await entry(page);
		expect(props).toEqual(["regula-open"]);
		for (let i = 1; i < tops.length; i++) expect(tops[i]).toBeLessThanOrEqual(tops[i - 1] as number);
		expect((tops[0] as number) - rest).toBeGreaterThan(30);
		expect(Math.abs((tops.at(-1) as number) - rest)).toBeLessThan(1);
	});

	test("con movimiento reducido solo queda el fundido", async ({ page }) => {
		await page.emulateMedia({ reducedMotion: "reduce" });
		const { tops, rest, props } = await entry(page);
		expect(props).toEqual(["opacity"]);
		for (const top of tops) expect(top).toBeCloseTo(rest, 0);
	});
});

test.describe("Emotes en la ficha", () => {
	test("se ven sin pedir nada a otro servidor", async ({ page, baseURL }) => {
		const outside: string[] = [];
		page.on("request", (r) => {
			if (/^https?:/.test(r.url()) && !r.url().startsWith(baseURL as string)) outside.push(r.url());
		});
		const pg = await example(page, "/components/chat-box/");
		const el = await control(pg, "emotes");
		await el.locator('button:not([aria-label^="Restablecer"])').click();
		await page.getByRole("listbox").last().getByRole("option", { name: "Los de ejemplo" }).click();
		const cat = pg.locator("[data-playground-preview]").getByRole("img", { name: "gatoHype" });
		await expect(cat).toBeVisible();
		expect(await cat.evaluate((i) => (i as HTMLImageElement).decode().then(() => true))).toBe(true);
		expect(outside).toEqual([]);
	});
});

test.describe("Chat seleccionable en la ficha", () => {
	test("Elegir en la ficha: el pulsado queda elegido y el anterior deja de estarlo", async ({ page }) => {
		const pg = await example(page, "/components/chat-box/");
		const el = await control(pg, "onSelect");
		await el.locator('button:not([aria-label^="Restablecer"])').click();
		await page
			.getByRole("listbox")
			.last()
			.getByRole("option", { name: "Seleccionable", exact: true })
			.click();
		const preview = pg.locator("[data-playground-preview]");
		const first = preview.getByRole("button", { name: /TioBigotes/ });
		const second = preview.getByRole("button", { name: /lucia_pixel/ });
		await first.click();
		await expect(first).toHaveAttribute("aria-pressed", "true");
		await second.click();
		await expect(second).toHaveAttribute("aria-pressed", "true");
		await expect(first).toHaveAttribute("aria-pressed", "false");
		await expect(pg.locator("[data-playground-code]")).toContainText("onSelect");
	});
});

// What the click does in the selectable chat (clarify-chat-selection, D1): the visual example has one with «lucia_88»
// chosen.
const selectable = (page: Page) => page.getByRole("log", { name: "Chat del panel de control" });

test.describe("Qué hace el clic", () => {
	test("con ratón, la marca «Destacar» sale al pasar por encima y el texto no se mueve", async ({
		page,
	}) => {
		await page.goto("/visual/chat-box/?theme=dark");
		await page.evaluate(() => document.fonts.ready);
		const row = selectable(page).getByRole("button", { name: /^Destacar el mensaje de fordXL/ });
		const mark = row.locator("[data-chat-action]");
		await expect(mark).toHaveText("Destacar");
		await expect(mark).toHaveCSS("opacity", "0");
		const text = row.locator("[data-chat-text]");
		// `hover` scrolls the list to the row, and that is not what is measured
		await row.scrollIntoViewIfNeeded();
		const before = await text.boundingBox();
		await row.hover();
		await expect(mark).toHaveCSS("opacity", "1");
		expect(await text.boundingBox()).toEqual(before);
		// The chosen one always has «Destacado»
		const chosen = selectable(page).getByRole("button", { name: /^Destacar el mensaje de lucia_88/ });
		await expect(chosen).toHaveAttribute("aria-pressed", "true");
		await expect(chosen.locator("[data-chat-action]")).toHaveText("Destacado");
		await expect(chosen.locator("[data-chat-action]")).toHaveCSS("opacity", "1");
	});

	test("con teclado, la marca sale con el foco", async ({ page }) => {
		await page.goto("/visual/chat-box/?theme=dark");
		const rows = selectable(page).getByRole("button");
		await rows.nth(1).focus();
		await page.keyboard.press("Shift+Tab");
		const row = rows.first();
		await expect(row).toBeFocused();
		await expect(row.locator("[data-chat-action]")).toHaveCSS("opacity", "1");
	});
});

test.describe("En táctil", () => {
	test.use({ hasTouch: true, isMobile: true });
	test("sin hover, cada mensaje enseña la chincheta sin texto y el elegido «Destacado»", async ({
		page,
	}) => {
		await page.goto("/visual/chat-box/?theme=dark");
		expect(await page.evaluate(() => matchMedia("(hover: none)").matches)).toBe(true);
		const row = selectable(page).getByRole("button", { name: /^Destacar el mensaje de fordXL/ });
		const mark = row.locator("[data-chat-action]");
		await expect(mark).toHaveCSS("opacity", "1");
		await expect(mark.locator("svg")).toBeVisible();
		await expect(mark.getByText("Destacar")).toBeHidden();
		const chosen = selectable(page).getByRole("button", { name: /^Destacar el mensaje de lucia_88/ });
		await expect(chosen.locator("[data-chat-action]").getByText("Destacado")).toBeVisible();
	});
});

test.describe("Marca solo en la primera línea", () => {
	test("un mensaje largo deja sitio a la marca en su primera línea y ocupa todo el ancho en las demás", async ({
		page,
	}) => {
		await page.goto("/visual/chat-box/?theme=dark");
		await page.evaluate(() => document.fonts.ready);
		const row = selectable(page).getByRole("button", { name: /^Destacar el mensaje de TioBigotes/ });
		const m = await row.evaluate((el) => {
			const mark = (el.querySelector("[data-chat-action]") as HTMLElement).getBoundingClientRect();
			const range = document.createRange();
			range.selectNodeContents(el.querySelector("[data-chat-text]") as HTMLElement);
			const lines = [...range.getClientRects()];
			const firstTop = Math.min(...lines.map((r) => r.top));
			const right = (pick: (r: DOMRect) => boolean) =>
				Math.max(...lines.filter(pick).map((r) => r.right));
			return {
				markLeft: mark.left,
				firstRight: right((r) => r.top - firstTop < 4),
				restRight: right((r) => r.top - firstTop > 10),
			};
		});
		expect(m.firstRight).toBeLessThanOrEqual(m.markLeft);
		expect(m.restRight).toBeGreaterThan(m.markLeft);
	});
});

test.describe("Chat seleccionable lleno", () => {
	test("Ventana deslizante: ningún mensaje se recorta aunque no quepan todos", async ({ page }) => {
		const pg = await example(page, "/components/chat-box/");
		const sel = await control(pg, "onSelect");
		await sel.locator('button:not([aria-label^="Restablecer"])').click();
		await page
			.getByRole("listbox")
			.last()
			.getByRole("option", { name: "Seleccionable", exact: true })
			.click();
		const toggle = (await control(pg, "animate")).getByRole("switch");
		await toggle.locator("xpath=ancestor::label[1]").click();
		// Selectable, the list is inside the box that scrolls
		await expect
			.poll(() => rows(pg).locator("> *").count(), { timeout: 25_000, intervals: [2500] })
			.toBe(8);
		const cut = await pg.locator("[data-playground-preview] [role=log] button").evaluateAll((buttons) =>
			buttons
				.filter((b) => {
					const text = b.querySelector("[data-chat-text]") as HTMLElement;
					return b.getBoundingClientRect().height + 0.5 < text.getBoundingClientRect().height;
				})
				.map((b) => b.getAttribute("aria-label")),
		);
		expect(cut).toEqual([]);
	});
});

test.describe("StreamPinnedMessage", () => {
	test("Mensaje de 500 caracteres: como mucho cuatro líneas, sin pasar del ancho", async ({ page }) => {
		await page.goto("/visual/stream-pinned-message/?theme=dark");
		await page.evaluate(() => document.fonts.ready);
		const card = page.locator("[data-scene], div.rounded-2xl", { hasText: "lucia_88" }).first();
		// The test rewrites the text by hand: if React hydrates after that, it repaints the card and the locator loses it
		await expect.poll(() => card.evaluate((el) => window.islandReady(el))).toBe(true);
		const width = (await card.boundingBox())?.width;
		const m = await card.evaluate((el) => {
			const p = el.querySelector("p") as HTMLElement;
			const text = p.querySelector(":scope > span:last-child") as HTMLElement;
			text.textContent = "Esto es un mensaje muy largo del chat. ".repeat(13).slice(0, 500);
			return {
				height: p.getBoundingClientRect().height,
				line: Number.parseFloat(getComputedStyle(p).lineHeight),
				length: text.textContent.length,
			};
		});
		expect(m.length).toBe(500);
		expect(m.height).toBeLessThanOrEqual(m.line * 4 + 1);
		expect(m.height).toBeGreaterThan(m.line * 3);
		expect((await card.boundingBox())?.width).toBe(width);
	});
});

test.describe("StreamPoll en el ejemplo interactivo", () => {
	test("el estado de la votación y la ganadora se eligen en desplegables", async ({ page }) => {
		const pg = await example(page, "/components/stream-poll/");
		const pick = async (prop: string, value: string) => {
			const el = await control(pg, prop);
			await el.locator('button:not([aria-label^="Restablecer"])').click();
			await page.getByRole("listbox").last().getByRole("option", { name: value, exact: true }).click();
		};
		await pick("state", "ended");
		await pick("winnerId", "si");
		const preview = pg.locator("[data-playground-preview]");
		await expect(preview).toContainText("Ha ganado Sí");
		await expect(pg.locator("[data-playground-code]")).toContainText('state="ended"');
		await pick("state", "locked");
		await expect(preview).toContainText("Votación cerrada");
	});
});
