// Variante de Stream de la página de componente (Scene.dc.html) y lienzos a tamaño real (design §10).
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
		// Sin la cabecera ni la navegación de la web, con un enlace de vuelta a su página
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
	await expect(header.getByText("Stream", { exact: true })).toHaveCount(2);
	await expect(header.getByText("Siempre en oscuro")).toBeVisible();
	const crumbs = page.getByRole("navigation", { name: /migas/i });
	await expect(crumbs.getByRole("link", { name: "Componentes" })).toHaveAttribute("href", "/components/");
	// El playground va en oscuro y debajo va la nota, con el enlace a tamaño real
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
				// The big icon behind goes out of the card on purpose, and the card cuts it
				const texts = [
					...el.querySelectorAll("span:not([aria-hidden] *, [aria-hidden]:not([data-final]))"),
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
