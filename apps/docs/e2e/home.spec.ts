// The home (change redesign-home): the notice of a new version, the first screen and the three sections to try.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Page } from "@playwright/test";
// biome-ignore lint/performance/noNamespaceImport: iterates over every export of the module
import * as lineIcons from "@untitledui/icons";
import { STEPS } from "../src/components/home/demo";
import { expect, hydrated, islandOf, searchReady, test } from "./fixtures";

const content = (folder: string) => join(import.meta.dirname, "../src/content", folder);
const ruleCount = readdirSync(content("standards"))
	.map((f) => readFileSync(join(content("standards"), f), "utf8").match(/^ {4}- id: /gm)?.length ?? 0)
	.reduce((a, b) => a + b, 0);
const componentCount = readdirSync(content("components")).filter((f) => f.endsWith(".md")).length;

const iconCount = new Intl.NumberFormat("es-ES", { useGrouping: "always" }).format(
	Object.keys(lineIcons).length,
);

const SECTIONS = ["instalar-t", "directo-t", "marca-t", "mcp-t", "mapa-t"];
const section = (page: Page, id: string) => page.locator(`section[aria-labelledby='${id}']`);
const live = (page: Page) => page.locator("[data-live]");
const brand = (page: Page) => page.locator("[data-brand]");
const mcp = (page: Page) => page.locator("[data-mcp]");

/** Opens the home and waits for one of its islands, which load when they come into view. */
async function open(page: Page, island: (page: Page) => ReturnType<Page["locator"]>) {
	await page.goto("/");
	await island(page).scrollIntoViewIfNeeded();
	await hydrated(islandOf(island(page)));
}

test.describe("first screen", () => {
	test.use({ viewport: { width: 1440, height: 900 } });

	test("the first screen has the figures of the packages, the title and the search, centred", async ({
		page,
	}) => {
		await page.goto("/");
		await expect(page.locator("[data-counts]")).toContainText(
			`${componentCount} componentes, ${iconCount} iconos y ${ruleCount} normas para las apps de jotis.me.`,
		);
		const h1 = page.getByRole("heading", { level: 1 });
		await expect(h1).toHaveText("Busca antes de construir.");
		const field = await page
			.locator("main")
			.getByRole("textbox", { name: "Buscar en Regula" })
			.boundingBox();
		expect((field?.y ?? 0) + (field?.height ?? 0)).toBeLessThan(900);
		const box = await h1.boundingBox();
		const width = page.viewportSize()?.width ?? 0;
		expect(Math.abs((box?.x ?? 0) + (box?.width ?? 0) / 2 - width / 2)).toBeLessThan(2);
	});

	test("el campo de búsqueda abre la búsqueda global, con el ratón y con el teclado", async ({ page }) => {
		await page.goto("/");
		await searchReady(page);
		const field = page.locator("main").getByRole("textbox", { name: "Buscar en Regula" });
		await expect(field).toHaveAttribute("placeholder", "Prueba con «fecha» o «aviso»");
		await expect(field).toHaveAttribute("readonly", "");
		const dialog = page.getByRole("dialog", { name: "Buscar en Regula" });
		await field.click();
		await expect(dialog).toBeVisible();
		await page.keyboard.press("Escape");
		await expect(dialog).toBeHidden();
		await field.focus();
		await page.keyboard.press("Enter");
		await expect(dialog).toBeVisible();
	});

	test("una búsqueda frecuente abre la búsqueda con su término escrito", async ({ page }) => {
		// The search island arrives after the click: the click is not lost
		let release = () => {};
		const held = new Promise<void>((resolve) => {
			release = resolve;
		});
		await page.route(/SiteSearch[^/]*\.js/, async (route) => {
			await held;
			await route.continue();
		});
		await page.goto("/");
		await page.locator("[data-frequent]").getByRole("button", { name: "Fechas" }).click();
		const dialog = page.getByRole("dialog", { name: "Buscar en Regula" });
		await expect(dialog).toHaveCount(0);
		release();
		await expect(dialog).toBeVisible();
		await expect(dialog.getByRole("combobox")).toHaveValue("fechas");
	});

	const stage = (page: Page) => page.locator("[data-home-stage]");
	const tile = (page: Page, id: string) => stage(page).locator(`[data-tile="${id}"]`);

	test("alrededor del titular hay al menos diez componentes de verdad, uno de ellos del directo", async ({
		page,
	}) => {
		await page.goto("/");
		expect(await stage(page).locator("[data-tile]").count()).toBeGreaterThanOrEqual(10);
		await expect(tile(page, "alert")).toContainText("nuevo seguidor");
		// Out of the tab order and of the accessibility tree
		await expect(stage(page)).toHaveAttribute("aria-hidden", "true");
		await page.getByRole("navigation", { name: "Secciones" }).getByRole("link").last().focus();
		for (let i = 0; i < 4; i++) {
			await page.keyboard.press("Tab");
			expect(await page.evaluate(() => !!document.activeElement?.closest("[data-home-stage]"))).toBe(
				false,
			);
		}
	});

	test("el puntero de muestra usa el interruptor: su tarjeta se enfoca y cambia, y luego se desenfoca", async ({
		page,
	}) => {
		await page.goto("/");
		const toggle = tile(page, "toggle");
		await expect(toggle.getByRole("switch", { includeHidden: true })).not.toBeChecked();
		await expect(toggle).toHaveAttribute("data-active", "", { timeout: 10_000 });
		await expect(toggle).toHaveCSS("filter", "none");
		await expect(stage(page).locator("[data-pointer]")).toHaveCSS("opacity", "1");
		await expect(toggle.getByRole("switch", { includeHidden: true })).toBeChecked();
		// What the action brings comes into focus with it, and the pointer stays where it was
		await expect(tile(page, "alert")).toHaveAttribute("data-active", "");
		await expect(toggle).not.toHaveAttribute("data-active", "");
		await expect(toggle).not.toHaveCSS("filter", "none");
	});

	test("the sample stops with its button, and goes on with it", async ({ page }) => {
		await page.clock.install();
		await page.goto("/");
		await expect(page.locator("astro-island:not([ssr])").filter({ has: stage(page) })).toBeAttached();
		await page.getByRole("button", { name: "Pausar la muestra" }).click();
		await expect(stage(page).locator("[data-active]")).toHaveCount(0);
		const before = await stage(page).innerText();
		await page.clock.runFor(20_000);
		expect(await stage(page).innerText()).toBe(before);
		await expect(stage(page).locator("[data-active]")).toHaveCount(0);
		await page.getByRole("button", { name: "Seguir la muestra" }).click();
		await page.clock.runFor(700);
		await expect(stage(page).locator("[data-active]")).not.toHaveCount(0);
	});

	test("the tip of the pointer is on the control that changes, in every step of a loop", async ({
		page,
	}) => {
		await page.clock.install();
		await page.goto("/");
		await expect(page.locator("astro-island:not([ssr])").filter({ has: stage(page) })).toBeAttached();
		const seen = new Set<string>();
		// Only the first loop: in the second one some controls already start changed
		for (let ms = 0; ms < 21_000 && seen.size < STEPS.length; ms += 100) {
			await page.clock.runFor(100);
			const hit = await stage(page).evaluate(async (el) => {
				const card = [...el.querySelectorAll<HTMLElement>("[data-active]")].find((c) => {
					const id = c.dataset.tile;
					return id !== "alert" && id !== "badge";
				});
				const pointer = el.querySelector("[data-pointer]");
				if (!card || !pointer) return null;
				// What tells that each component has just changed is also the control to be on
				const all = (selector: string) => [...card.querySelectorAll<HTMLElement>(selector)];
				const input = all("input")[0] as HTMLInputElement | undefined;
				const controls: Record<string, () => Element | null | undefined> = {
					toggle: () => (input?.checked ? all("label")[0] : null),
					input: () => (input?.value ? input : null),
					slider: () => (input?.value === "75" ? input.closest("[data-rac]") : null),
					check: () => {
						const box = all("input")[1] as HTMLInputElement | undefined;
						return box?.checked ? box.closest("label") : null;
					},
					tabs: () => {
						const tab = all('[role="tab"][aria-selected="true"]')[0];
						return tab?.textContent === "Movimientos" ? tab : null;
					},
					button: () => all('[aria-busy="true"]')[0],
					number: () => (input?.value === "3" ? all("button").at(-1) : null),
					chart: () => {
						const bars = all("[data-bar]");
						const lit = bars.filter((b) => b.querySelector('path[opacity="1"]'));
						return lit.length === 1 ? lit[0] : null;
					},
				};
				const id = card.dataset.tile ?? "";
				const control = controls[id]?.();
				if (!control) return null;
				await Promise.allSettled(pointer.getAnimations().map((a) => a.finished));
				const drawn = [...pointer.querySelectorAll("path")].map((p) => p.getBoundingClientRect());
				const x = Math.min(...drawn.map((d) => d.left));
				const y = Math.min(...drawn.map((d) => d.top));
				const box = control.getBoundingClientRect();
				return { id, on: x >= box.left && x <= box.right && y >= box.top && y <= box.bottom };
			});
			if (!hit) continue;
			seen.add(hit.id);
			expect(hit.on, hit.id).toBe(true);
		}
		expect([...seen].sort()).toEqual([...STEPS].sort());
	});

	test("nothing sticks out of its card in a whole loop, the loading button included", async ({ page }) => {
		await page.clock.install();
		await page.goto("/");
		await expect(page.locator("astro-island:not([ssr])").filter({ has: stage(page) })).toBeAttached();
		const saving = tile(page, "button").locator('[aria-busy="true"]');
		let saved = false;
		// Saving keeps the width of the button and of its card, at rest and while it loads
		const widths = new Set<string>();
		// Half a second at a time: the button is loading for 700 ms of its step
		for (let ms = 0; ms < 22_000; ms += 500) {
			await page.clock.runFor(500);
			saved ||= (await saving.count()) > 0;
			widths.add(
				await tile(page, "button").evaluate((card) =>
					[card, ...card.querySelectorAll("button")]
						.map((x) => Math.round(x.getBoundingClientRect().width))
						.join(" "),
				),
			);
			const out = await stage(page).evaluate(async (el) => {
				// What grows inside a card, not the pointer that travels between them
				const inside = el
					.getAnimations({ subtree: true })
					.filter(
						(a) =>
							a.effect?.getComputedTiming().endTime !== Infinity &&
							(a.effect as KeyframeEffect).target?.closest("[data-tile] *"),
					);
				await Promise.allSettled(inside.map((a) => a.finished));
				return [...el.querySelectorAll<HTMLElement>("[data-tile]")].flatMap((card) => {
					const box = card.getBoundingClientRect();
					const { paddingLeft, paddingRight } = getComputedStyle(card);
					return [...card.querySelectorAll("button, label, [role]")]
						.map((x) => x.getBoundingClientRect())
						.filter(
							(x) =>
								x.width > 1 &&
								(x.left < box.left + Number.parseFloat(paddingLeft) - 1 ||
									x.right > box.right - Number.parseFloat(paddingRight) + 1),
						)
						.map((x) => `${card.dataset.tile}: ${Math.round(x.width)} px`);
				});
			});
			expect(out).toEqual([]);
		}
		expect(saved).toBe(true);
		expect([...widths]).toHaveLength(1);
	});

	test("una tarjeta desenfocada se enfoca al pasar el ratón por encima", async ({ page }) => {
		await page.emulateMedia({ reducedMotion: "reduce" });
		await page.goto("/");
		const icons = tile(page, "icons");
		await expect(icons).not.toHaveCSS("filter", "none");
		await icons.hover();
		await expect(icons).toHaveCSS("filter", "none");
	});

	test("con movimiento reducido no hay puntero y nada cambia solo", async ({ page }) => {
		await page.emulateMedia({ reducedMotion: "reduce" });
		await page.clock.install();
		await page.goto("/");
		await expect(page.locator("astro-island:not([ssr])").filter({ has: stage(page) })).toBeAttached();
		// What a person sees, not the markup: React Aria settles its ids at some point after hydrating
		const seen = async () => ({
			text: await stage(page).innerText(),
			fields: await stage(page)
				.locator("input")
				.evaluateAll((all) =>
					all.map((el) => [(el as HTMLInputElement).value, (el as HTMLInputElement).checked]),
				),
		});
		const before = await seen();
		await page.clock.runFor(30_000);
		expect(await seen()).toEqual(before);
		await expect(stage(page).locator("[data-pointer]")).toHaveCSS("opacity", "0");
		await expect(stage(page).locator("[data-active]")).toHaveCount(0);
	});

	test("la instalación sale del README, con los comandos de Next.js y de Astro", async ({ page }) => {
		await page.goto("/");
		const install = page.locator("[data-install]");
		await expect(install).toContainText("bun add @jotis-me/react tailwindcss @tailwindcss/postcss");
		await expect(install).not.toContainText("@jotis/regula");
		await install.scrollIntoViewIfNeeded();
		await hydrated(islandOf(install.getByRole("tab", { name: "Astro" })));
		await install.getByRole("tab", { name: "Astro" }).click();
		await expect(install).toContainText("bunx astro add react tailwind");
	});

	test("every section starts with its title, and the figures are those of the catalogue", async ({
		page,
	}) => {
		await page.goto("/");
		await expect(page.locator("main h2")).toHaveCount(SECTIONS.length);
		for (const id of SECTIONS) {
			const first = (await section(page, id).innerText()).trim().split("\n")[0];
			expect(first, id).toBe(await section(page, id).locator("h2").innerText());
		}
		const cards = section(page, "mapa-t").getByRole("link");
		for (const [i, href] of ["/standards/", "/components/", "/icons/", "/changelog/"].entries())
			await expect(cards.nth(i)).toHaveAttribute("href", href);
		await expect(section(page, "mapa-t")).toContainText(`${ruleCount} reglas`);
		await expect(section(page, "mapa-t")).toContainText(`${componentCount}, para React y Astro`);
	});
});

test.describe("notice of a new version", () => {
	const DAY = 86_400_000;
	const ago = (days: number) => new Date(Date.now() - days * DAY).toISOString().slice(0, 10);
	const notice = (page: Page) => page.locator("[data-release]");

	/** The same page as if its version had been prepared on `date`. */
	async function released(page: Page, date: string) {
		await page.route("/", async (route) => {
			const response = await route.fetch();
			const body = (await response.text()).replace(/data-release(="[^"]*")?/, `data-release="${date}"`);
			await route.fulfill({ response, body });
		});
		await page.goto("/");
	}

	test("shows a version of 3 days ago, with its link, and nothing moves", async ({ page }) => {
		await page.addInitScript(() => {
			new PerformanceObserver((list) => {
				for (const e of list.getEntries())
					document.documentElement.dataset.shift = String(
						Number(document.documentElement.dataset.shift ?? 0) +
							(e as unknown as { value: number }).value,
					);
			}).observe({ type: "layout-shift", buffered: true });
		});
		await released(page, ago(3));
		const link = notice(page).getByRole("link");
		await expect(link).toHaveText(/Nuevo[\s\S]*Qué trae Regula \d+\.\d+\.\d+/);
		await expect(link).toHaveAttribute("href", /^\/changelog\/#v\d+\.\d+\.\d+/);
		await page.waitForLoadState("networkidle");
		expect(Number(await page.locator("html").getAttribute("data-shift"))).toBeLessThan(0.02);
	});

	for (const [name, date] of [
		["11 days later it is gone, with no new build", ago(11)],
		["a version with no date never shows", ""],
	] as const)
		test(name, async ({ page }) => {
			await released(page, date);
			await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
			await expect(notice(page)).toBeHidden();
		});
});

test.describe("the stream", () => {
	const line = (page: Page) => live(page).getByText("Dos caídas y un jefe.").first();

	test("an event shows its alert, which leaves on its own, and stays in the chat", async ({ page }) => {
		await open(page, live);
		await live(page).getByRole("button", { name: "Pausar el chat" }).click();
		const thanks = live(page).getByText("Un año viéndote. Gracias.");
		await expect(thanks).toHaveCount(0);
		await live(page).getByRole("button", { name: "Super Chat" }).click();
		await expect(thanks).toHaveCount(2);
		await expect(thanks).toHaveCount(1, { timeout: 8000 });
	});

	test("a follower moves the goal", async ({ page }) => {
		await open(page, live);
		await live(page).getByRole("button", { name: "Seguidor" }).click();
		await expect(live(page).getByText("Faltan 157 para la meta.")).toBeVisible();
	});

	test("the chat talks until it is paused", async ({ page }) => {
		await page.clock.install();
		await open(page, live);
		const text = () => live(page).innerText();
		const start = await text();
		await expect(live(page).getByRole("button", { name: "Pausar el chat" })).toBeVisible();
		await expect
			.poll(async () => {
				await page.clock.runFor(2500);
				return text();
			})
			.not.toBe(start);
		await live(page).getByRole("button", { name: "Pausar el chat" }).click();
		await page.clock.runFor(1000);
		const paused = await text();
		await page.clock.runFor(20_000);
		expect(await text()).toBe(paused);
	});

	test("with reduced motion the chat starts still", async ({ page }) => {
		await page.emulateMedia({ reducedMotion: "reduce" });
		await page.clock.install();
		await open(page, live);
		await expect(live(page).getByRole("button", { name: "Seguir el chat" })).toBeVisible();
		const before = await live(page).innerText();
		await page.clock.runFor(20_000);
		expect(await live(page).innerText()).toBe(before);
	});

	test("on a phone the first screen is only the headline and the search", async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto("/");
		await expect(page.locator("main").getByRole("textbox", { name: "Buscar en Regula" })).toBeVisible();
		await expect(page.locator("[data-home-stage]")).toBeHidden();
		await expect(page.locator("[data-tile]:visible")).toHaveCount(0);
		await expect(page.getByRole("heading", { name: "Instálalo en un minuto" })).toBeInViewport();
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
	});

	test("on a phone the whole scene is scaled: the alert covers nothing, and the page does not scroll sideways", async ({
		page,
	}) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await open(page, live);
		await live(page).getByRole("button", { name: "Pausar el chat" }).click();
		await expect(line(page)).toBeVisible();
		await live(page).getByRole("button", { name: "Super Chat" }).click();
		const alert = await live(page).getByText("20,00 €").last().boundingBox();
		const thanks = await live(page).getByText("Un año viéndote. Gracias.").last().boundingBox();
		const goal = await live(page).getByText("Seguidores", { exact: true }).boundingBox();
		const chat = await line(page).boundingBox();
		expect(alert && thanks && goal && chat).toBeTruthy();
		expect((thanks?.y ?? 0) + (thanks?.height ?? 0)).toBeLessThan(goal?.y ?? 0);
		expect((alert?.x ?? 0) + (alert?.width ?? 0)).toBeLessThan(chat?.x ?? 0);
		for (const id of SECTIONS) await section(page, id).scrollIntoViewIfNeeded();
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
	});

	test("from a phone, the stream is seen large on its own page, and there is a way back", async ({
		page,
	}) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto("/");
		await page.getByRole("link", { name: "Ver el directo en grande" }).click();
		await expect(page).toHaveURL(/\/live\/$/);
		const scene = page.getByRole("region", { name: "Directo de muestra" });
		await expect(line(page)).toBeAttached();
		expect(await scene.evaluate((el) => [el.clientWidth < 390, el.scrollWidth])).toEqual([true, 900]);
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
		await page.setViewportSize({ width: 844, height: 390 });
		await expect.poll(() => scene.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
		expect((await scene.boundingBox())?.height).toBeLessThanOrEqual(390);
		await page.getByRole("link", { name: "Volver a la portada" }).click();
		await expect(page).toHaveURL(/#directo-t$/);
	});

	test("on a wide screen the home has no link to see it large", async ({ page }) => {
		await page.goto("/");
		await expect(page.getByRole("link", { name: "Ver el directo en grande" })).toBeHidden();
	});
});

test.describe("the brand", () => {
	const solid = (page: Page, mode: string) =>
		brand(page)
			.locator(`[data-sample=${mode}]`)
			.getByRole("button", { name: "Añadir gasto" })
			.evaluate((el) => getComputedStyle(el).backgroundColor);

	test("a yellow is darkened for the buttons, and the page says so with both contrasts", async ({
		page,
	}) => {
		await open(page, brand);
		await expect(brand(page)).toContainText("El texto blanco no se lee sobre tu color");
		await expect(brand(page)).toContainText("#ffd500");
		await expect(brand(page)).toContainText("1,4:1");
		await expect(brand(page)).toContainText("4,6:1");
		expect(await solid(page, "light")).not.toBe("rgb(255, 213, 0)");
	});

	test("with the keyboard: the sample changes in both themes, the rest of the page does not", async ({
		page,
	}) => {
		await open(page, brand);
		const link = page.getByRole("link", { name: "Ver las piezas de Stream" });
		const own = await link.evaluate((el) => getComputedStyle(el).color);
		const blue = brand(page).getByRole("button", { name: "Azul", exact: true });
		await blue.focus();
		await page.keyboard.press("Enter");
		await expect(blue).toHaveAttribute("aria-pressed", "true");
		for (const mode of ["light", "dark"])
			await expect.poll(() => solid(page, mode)).toBe("rgb(0, 87, 184)");
		await expect(brand(page).locator("p[aria-live]")).toContainText("los botones lo usan tal cual");
		expect(await link.evaluate((el) => getComputedStyle(el).color)).toBe(own);
	});

	test("another color can be written", async ({ page }) => {
		await open(page, brand);
		await brand(page).getByRole("button", { name: "Otro color" }).click();
		const field = page.getByRole("dialog", { name: "Otro color" }).getByRole("textbox").first();
		await field.fill("#0f766e");
		await field.press("Enter");
		await expect.poll(() => solid(page, "light")).toBe("rgb(15, 118, 110)");
	});
});

test.describe("the MCP server", () => {
	const part = (page: Page) => mcp(page).locator("[data-kind]:not(.opacity-0)").last();
	const note = (page: Page) => mcp(page).locator("[data-spotlight-note]:not([aria-hidden])");
	const line = (page: Page, n: number) =>
		mcp(page).getByRole("button", { name: `Ir a la parte ${n} de 4` });

	test("each case shows the answer of the server", async ({ page }) => {
		await open(page, mcp);
		await expect(mcp(page).getByText('regula search("fecha")')).toBeAttached();
		await expect(mcp(page).getByText("DatePicker", { exact: true })).toBeAttached();

		const { height } = (await mcp(page).boundingBox()) ?? {};
		await mcp(page).getByRole("tab", { name: "Una norma" }).click();
		await expect(mcp(page).getByText("Una acción principal por vista")).toBeAttached();
		expect((await mcp(page).boundingBox())?.height).toBe(height);
		await mcp(page).getByRole("tab", { name: "Una versión" }).click();
		await expect(mcp(page)).toContainText(/De la \d+\.\d+\.\d+ a la \d+\.\d+\.\d+/);
		expect((await mcp(page).boundingBox())?.height).toBe(height);
		await expect(mcp(page).getByRole("tab", { name: "Una versión" })).toBeFocused();
	});

	for (const width of [320, 390, 640, 768])
		test(`the cases are as tall as each other at ${width} px`, async ({ page }) => {
			await page.setViewportSize({ width, height: 900 });
			await open(page, mcp);
			const heights: (number | undefined)[] = [];
			for (const name of ["Un componente", "Una norma", "Una versión"]) {
				const tab = mcp(page).getByRole("tab", { name });
				await tab.click();
				await expect(tab).toHaveAttribute("aria-selected", "true");
				heights.push((await mcp(page).boundingBox())?.height);
			}
			expect(new Set(heights).size).toBe(1);
		});

	test("it goes through the session once on its own, with nothing else moving", async ({ page }) => {
		test.slow();
		await open(page, mcp);
		await page.mouse.move(0, 0);
		const height = async () => (await mcp(page).boundingBox())?.height;
		const start = await height();
		const scroll = await page.evaluate(() => scrollY);
		for (const text of [
			"Pides lo que quieres",
			"Antes de escribir",
			"Regula responde",
			"Con la respuesta",
		]) {
			await expect(note(page)).toContainText(text, { timeout: 9000 });
			expect(await height()).toBe(start);
		}
		await expect(mcp(page).getByRole("button", { name: "Repetir" })).toBeVisible({
			timeout: 9000,
		});
		expect(await page.evaluate(() => scrollY)).toBe(scroll);
	});

	test("it can be paused, and each line goes to its part, there at once", async ({ page }) => {
		await open(page, mcp);
		await mcp(page).getByRole("button", { name: "Pausar" }).click();
		await line(page, 3).click();
		await expect(note(page)).toContainText("Regula responde");
		await expect(part(page)).toContainText("Calendario");
		await expect(line(page, 3)).toHaveAttribute("aria-current", "true");
		await expect(line(page, 3).locator("[data-fill]")).toHaveCSS("animation-play-state", "paused");
	});

	test("with reduced motion it waits to be asked, and everything is there", async ({ page }) => {
		await page.emulateMedia({ reducedMotion: "reduce" });
		await open(page, mcp);
		await expect(mcp(page).getByRole("button", { name: "Seguir" })).toBeVisible();
		await expect(mcp(page).locator("[data-kind].opacity-0")).toHaveCount(0);
	});

	test("on a phone it fits, and going to a part does not move the page", async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await open(page, mcp);
		await mcp(page).getByRole("button", { name: "Pausar" }).click();
		const scroll = await page.evaluate(() => scrollY);
		await line(page, 4).click();
		await expect(note(page)).toContainText("Con la respuesta");
		expect(await page.evaluate(() => [scrollY, document.documentElement.scrollWidth])).toEqual([
			scroll,
			390,
		]);
	});

	test("the command to connect is there", async ({ page }) => {
		await page.goto("/");
		await expect(page.locator("[data-connect]")).toContainText(
			"claude mcp add --transport http regula https://regula.jotis.me/mcp",
		);
	});
});

test.describe("without JavaScript", () => {
	test.use({ javaScriptEnabled: false });

	test("the titles, the texts and the links are there", async ({ page }) => {
		await page.goto("/");
		await expect(page.locator("[data-release]")).toBeHidden();
		for (const id of SECTIONS) await expect(section(page, id).locator("h2")).toBeVisible();
		await expect(page.getByRole("link", { name: "Ver las piezas de Stream" })).toHaveAttribute(
			"href",
			"/components/#stream",
		);
		await expect(mcp(page).getByText('search("fecha")')).toBeVisible();
	});
});

for (const width of [360, 1440])
	test(`every note of the console is whole inside it, at ${width} px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 900 });
		await open(page, mcp);
		const demo = mcp(page);
		const note = demo.locator("[data-spotlight-note]:not([aria-hidden])");
		for (const name of ["Un componente", "Una norma", "Una versión"]) {
			await demo.getByRole("tab", { name }).click();
			let last = "";
			for (const part of [1, 2, 3, 4]) {
				await demo.getByRole("button", { name: `Ir a la parte ${part} de 4` }).click();
				await expect(note).not.toHaveText(last);
				last = (await note.textContent()) ?? "";
				const box = await note.boundingBox();
				const frame = await demo.boundingBox();
				if (!box || !frame) throw new Error("no note or no console");
				expect(box.x, `${name}, ${part}: left`).toBeGreaterThan(frame.x);
				expect(box.x + box.width, `${name}, ${part}: right`).toBeLessThan(frame.x + frame.width);
				expect(box.y, `${name}, ${part}: top`).toBeGreaterThan(frame.y);
				expect(box.y + box.height, `${name}, ${part}: bottom`).toBeLessThan(frame.y + frame.height);
			}
		}
	});
