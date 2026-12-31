// Stream variant of the component page (Scene.dc.html) and full-size canvases (design §10).
import type { Locator, Page } from "@playwright/test";
import { expect, test } from "./fixtures";

for (const [slug, width, height] of [
	["stream-scene", 1920, 1080],
	["channel-banner", 1200, 480],
] as const)
	test(`/components/${slug}/full/ pinta el lienzo a ${width}×${height} px, sin escalar ni indexar`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 1440, height: 900 });
		await page.goto(`/components/${slug}/full/`);
		const canvas = page.locator("[data-full-canvas] astro-island > *").first();
		await expect(canvas).toBeVisible();
		const box = await canvas.evaluate((el) => {
			const r = el.getBoundingClientRect();
			return { width: Math.round(r.width), height: Math.round(r.height) };
		});
		expect(box).toEqual({ width, height });
		await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
		// Without the header or the navigation of the site, with a link back to its page
		await expect(page.getByRole("banner")).toHaveCount(0);
		await expect(page.getByRole("link", { name: /^Volver a / })).toHaveAttribute(
			"href",
			`/components/${slug}/`,
		);
	});

test("StreamScene: insignias, ejemplos en oscuro, nota del tema con enlace a tamaño real, nota de OBS y guía", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/components/stream-scene/");
	const header = page.locator("main header").first();
	await expect(header.getByText("Stream", { exact: true })).toHaveCount(1);
	await expect(header.getByText("Siempre en oscuro")).toBeVisible();
	const crumbs = page.getByRole("navigation", { name: /migas/i });
	await expect(crumbs.getByRole("link", { name: "Componentes" })).toHaveAttribute("href", "/components/");
	// The playground is dark and the note goes below, with the link to the full size
	await expect(page.locator("section[aria-labelledby=ejemplo] [data-playground-preview]")).toHaveClass(
		/dark-mode/,
	);
	const note = page.locator("section[aria-labelledby=ejemplo] [data-stream-note]");
	await expect(note).toContainText("dark-mode");
	await expect(note.getByRole("link", { name: "Ver a tamaño real" })).toHaveAttribute(
		"href",
		"/components/stream-scene/full/",
	);
	await expect(page.locator("[data-playground-preview]")).toHaveClass(/dark-mode/);
	await expect(page.locator("section[aria-labelledby=codigo] [data-obs-note]")).toContainText("En OBS.");
	const toc = page.getByRole("navigation", { name: "Relacionados" });
	await expect(toc.getByRole("link", { name: "Normas del directo" })).toHaveAttribute(
		"href",
		"/standards/components/#cmp-010",
	);
});

test("un componente de Stream sin lienzo fijo no enlaza a tamaño real; uno de aplicación no lleva nada de Stream", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/components/stream-alert/");
	await expect(page.locator("[data-stream-note]")).toHaveCount(1);
	await expect(page.getByRole("link", { name: "Ver a tamaño real" })).toHaveCount(0);
	await expect(
		page
			.getByRole("navigation", { name: "Relacionados" })
			.getByRole("link", { name: "Normas del directo" }),
	).toBeVisible();
	await page.goto("/components/button/");
	await expect(page.locator("[data-stream-note], [data-obs-note]")).toHaveCount(0);
	await expect(page.getByText("Siempre en oscuro")).toHaveCount(0);
});

test("StreamScene: la ficha trae un ejemplo en 21:9 con width={2580} y su código para 3440×1440", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/components/stream-scene/");
	const wide = page.locator("[data-wide-scene]");
	await expect(wide.getByRole("heading", { name: "En 21:9" })).toBeVisible();
	await wide.scrollIntoViewIfNeeded();
	const scene = wide.locator("astro-island > *").first();
	await expect(scene.getByRole("heading", { name: "Hasta la próxima" })).toBeVisible();
	const ratio = await scene.evaluate((el) => {
		const r = el.getBoundingClientRect();
		return r.width / r.height;
	});
	expect(ratio).toBeCloseTo(2580 / 1080, 2);
	await expect(wide).toContainText("width={2580}");
	await expect(wide).toContainText("scale={4 / 3}");
});

test.describe("StreamAlert", () => {
	test("en un hueco de 320 px y con un nombre de 25 letras, ningún tamaño se sale", async ({ page }) => {
		await page.goto("/visual/stream-alert/");
		await page.evaluate(() => document.fonts.ready);
		const narrow = page.getByRole("status").filter({ hasText: "un_nombre_de_25_letras_xx" });
		await expect(narrow).toHaveCount(3);
		for (const alert of await narrow.all()) {
			const box = await alert.evaluate((el) => {
				const right = el.getBoundingClientRect().right;
				// The big icon behind goes out of the card on purpose, and a name that is too long is cut with an ellipsis
				const texts = [
					...el.querySelectorAll(
						"span:not([aria-hidden] *, [aria-hidden]:not([data-final]), .truncate *)",
					),
				];
				return {
					width: el.getBoundingClientRect().width,
					out: texts.filter((t) => t.getBoundingClientRect().right > right).length,
				};
			});
			expect(box.width).toBeLessThanOrEqual(320);
			expect(box.out).toBe(0);
		}
	});

	test("al entrar, la cifra cuenta y nada se mueve a su alrededor", async ({ page }) => {
		await page.goto("/visual/stream-alert/");
		const repeat = page.getByRole("button", { name: "Repetir entrada" });
		await expect.poll(() => repeat.evaluate((el) => window.islandReady(el))).toBe(true);
		const raid = page.getByRole("status").filter({ hasText: "TioBigotes" });
		const unit = raid.getByText("espectadores", { exact: true });
		const x = async () => (await unit.boundingBox())?.x;
		const before = await x();
		await repeat.click();
		expect(await x()).toBe(before);
		await expect(raid.locator("[data-final]")).toHaveText("1.284");
		expect(await x()).toBe(before);
	});
});

test.describe("cifras y barras que se mueven", () => {
	const ready = async (page: Page, slug: string, button: string) => {
		await page.goto(`/visual/${slug}/`);
		const add = page.getByRole("button", { name: button });
		await expect.poll(() => add.evaluate((el) => window.islandReady(el))).toBe(true);
		return add;
	};
	// Clicks twice, the second time halfway, and notes each figure and width of the bar that is seen
	const record = (add: Locator) =>
		add.evaluate(async (el) => {
			const bar = document.querySelector('[role="progressbar"]') as HTMLElement;
			const figure = bar.parentElement?.querySelector("b") as HTMLElement;
			const seen: { figure: number; bar: number }[] = [];
			const note = () => {
				const text = (figure.querySelector("[aria-hidden]") ?? figure).textContent ?? "";
				const fill = bar.firstElementChild as HTMLElement;
				seen.push({
					figure: Number(text.replace(/\D/g, "")),
					bar: fill.getBoundingClientRect().width,
				});
			};
			const frames = (ms: number) =>
				new Promise<void>((done) => {
					const start = performance.now();
					const step = () => {
						note();
						if (performance.now() - start < ms) requestAnimationFrame(step);
						else done();
					};
					requestAnimationFrame(step);
				});
			note();
			(el as HTMLElement).click();
			await frames(100);
			(el as HTMLElement).click();
			await frames(500);
			return seen;
		});

	test("una meta que sube dos veces seguidas no vuelve atrás ni salta", async ({ page }) => {
		const seen = await record(await ready(page, "stream-goal", "Echar 650 bits"));
		expect(seen[0]?.figure).toBe(1300);
		expect(seen.at(-1)?.figure).toBe(2600);
		expect(seen.some((s) => s.figure > 1300 && s.figure < 2600 && s.figure !== 1950)).toBe(true);
		for (const [i, s] of seen.entries()) {
			const before = seen[i - 1] ?? s;
			expect(s.figure).toBeGreaterThanOrEqual(before.figure);
			expect(s.bar).toBeGreaterThanOrEqual(before.bar - 0.5);
		}
	});

	test("con movimiento reducido no hay ningún valor intermedio", async ({ page }) => {
		await page.emulateMedia({ reducedMotion: "reduce" });
		const seen = await record(await ready(page, "stream-goal", "Echar 650 bits"));
		expect([...new Set(seen.map((s) => s.figure))]).toEqual([1300, 1950, 2600]);
	});

	test("una votación: los votos nuevos mueven el porcentaje y la barra", async ({ page }) => {
		const add = await ready(page, "stream-poll", "20 votos a «Sí»");
		const row = page.getByRole("listitem").first();
		await expect(row).toContainText("29\u00a0%");
		await add.click();
		await expect(row).toContainText("52\u00a0%");
		await expect(row.locator("[data-bar]")).toHaveCSS("opacity", "1");
	});

	test("el texto de una votación se lee sobre la barra y fuera de ella", async ({ page }) => {
		await page.goto("/visual/stream-poll/");
		const ratios = await page
			.getByRole("listitem")
			.nth(1)
			.evaluate((row) => {
				const pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
				if (!pen) throw new Error("sin canvas");
				const light = (color: string) => {
					pen.fillStyle = color;
					pen.fillRect(0, 0, 1, 1);
					const [r = 0, g = 0, b = 0] = [...pen.getImageData(0, 0, 1, 1).data].map((c) =>
						c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4,
					);
					return 0.2126 * r + 0.7152 * g + 0.0722 * b;
				};
				const bar = row.querySelector("[data-bar]") as HTMLElement;
				const text = light(getComputedStyle(row).color);
				return [row, bar].map(
					(el) => (text + 0.05) / (light(getComputedStyle(el).backgroundColor) + 0.05),
				);
			});
		// A bar at 40 % is a colour between these two, so it reads better than the worse of them
		for (const ratio of ratios) expect(ratio).toBeGreaterThanOrEqual(4.5);
	});
});

test("StreamScene con el chat al lado: nada se pisa, a 1920 ni a 2580 de ancho", async ({ page }) => {
	await page.goto("/visual/stream-scene/");
	const facts = page.locator("dl").last();
	await expect(facts).toBeVisible();
	const boxes = () =>
		facts.evaluate((dl) => {
			const stage = dl.parentElement as HTMLElement;
			const rect = (el: Element | null | undefined) => {
				const r = (el as Element).getBoundingClientRect();
				return { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
			};
			return {
				stage: rect(stage),
				facts: rect(dl),
				title: rect(stage.querySelector("h1")),
				clock: rect(stage.querySelector("[role=timer]")),
				chat: rect(stage.querySelector("[role=log]")),
			};
		});
	const check = async () => {
		const b = await boxes();
		expect(b.title.right).toBeLessThan(b.chat.left);
		expect(b.clock.bottom).toBeLessThan(b.facts.top);
		expect(b.chat.bottom).toBeLessThan(b.facts.top);
		expect(b.chat.right).toBeLessThan(b.stage.right);
		expect(b.facts.bottom).toBeLessThan(b.stage.bottom);
	};
	await check();
	// The canvas is laid out by its edges: a wider one only makes room between the title and the chat
	await facts.evaluate((dl) => {
		(dl.parentElement as HTMLElement).style.width = "2580px";
	});
	const wide = await boxes();
	expect(wide.title.right).toBeLessThan(wide.chat.left);
	expect(wide.chat.bottom).toBeLessThan(wide.facts.top);
});

test("una meta en poco ancho: la cifra baja y el título no se parte letra a letra", async ({ page }) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto("/components/stream-goal/");
	const label = page.locator("[data-playground]").getByText("Meta de seguidores", { exact: true }).first();
	await expect(label).toBeVisible();
	const { width, card } = await label.evaluate((el) => {
		const box = el.closest(".dark-mode.rounded-xl") as HTMLElement;
		return { width: el.getBoundingClientRect().width, card: box.scrollWidth - box.clientWidth };
	});
	expect(width).toBeGreaterThan(80);
	expect(card).toBeLessThanOrEqual(0);
});

for (const [slug, text] of [
	["stream-alert", "Incoming raid"],
	["stream-events", "New follower"],
] as const)
	test(`/en/components/${slug}/ enseña los eventos en inglés, y su código también los pide`, async ({
		page,
	}) => {
		await page.goto(`/en/components/${slug}/`);
		const example = page.locator("[data-playground]");
		await expect(example.getByText(text).first()).toBeVisible();
		await expect(example.getByText("labels={streamEventsEn}").first()).toBeAttached();
	});
