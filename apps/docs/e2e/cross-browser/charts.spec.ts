// Las gráficas en Chromium, Firefox y WebKit: el puntero, el tacto y el foco dependen de cada navegador.
import type { Locator, Page } from "@playwright/test";
import { expect, test } from "../fixtures";

const tip = (scope: Locator) => scope.locator("[data-chart-tip]");
const chart = async (page: Page, path: string, name: string) => {
	await page.goto(`/visual/${path}/`);
	const plot = page.getByRole("application", { name, exact: true });
	await plot.scrollIntoViewIfNeeded();
	return plot;
};
const box = async (plot: Locator) => {
	const b = await plot.boundingBox();
	if (!b) throw new Error("la gráfica no se ve");
	return b;
};

test("barras: el ratón enseña la columna, y pulsar varias las suma", async ({ page }) => {
	const plot = await chart(page, "bar-chart", "Gastos por tipo, leyenda arriba");
	const { x, y, width } = await box(plot);
	await page.mouse.move(x + width - 20, y + 20);
	await expect(tip(plot)).toContainText("Oct");
	await expect(tip(plot)).toContainText("1.005 €Total");
	// La burbuja no se sale de la gráfica
	const t = await box(tip(plot));
	expect(t.x + t.width).toBeLessThanOrEqual(x + width + 1);
	await page.mouse.click(x + width - 20, y + 20);
	const figure = page.locator("figure").filter({ has: plot });
	await expect(figure).toContainText("Oct: 1.005 €");
	await page.mouse.click(x + width - 150, y + 20);
	await expect(figure).toContainText("2 barras:");
	await figure.getByRole("button", { name: "Quitar selección" }).click();
	await expect(figure).toContainText("Pulsa una barra para seleccionarla.");
	await expect(plot).toBeFocused();
});

test("líneas: arrastrar mide, ampliar acerca y se puede volver", async ({ page }) => {
	const plot = await chart(page, "line-chart", "Gastos y presupuesto, leyenda arriba");
	const { x, y, width } = await box(plot);
	const figure = page.locator("figure").filter({ has: plot });
	await page.mouse.move(x + width / 2, y + 60);
	await page.mouse.down();
	await page.mouse.move(x + width - 10, y + 60, { steps: 5 });
	await page.mouse.up();
	await expect(figure).toContainText(/De (Abr|May) a Oct/);
	await figure.getByRole("button", { name: "Ampliar tramo" }).click();
	await expect(plot.locator("svg")).not.toContainText("Nov");
	await figure.getByRole("button", { name: "Ver todo" }).click();
	await expect(plot.locator("svg")).toContainText("Nov");
});

test("con el teclado se recorre, se mide y se sale con el tabulador", async ({ page }) => {
	const plot = await chart(page, "line-chart", "Gastos y presupuesto, leyenda arriba");
	const figure = page.locator("figure").filter({ has: plot });
	await plot.focus();
	await page.keyboard.press("Home");
	await expect(tip(plot)).toContainText("Nov");
	await page.keyboard.press("Shift+ArrowRight");
	await expect(figure).toContainText("De Nov a Dic");
	await page.keyboard.press("Escape");
	await expect(figure).not.toContainText("De Nov a Dic");
	await plot.blur();
	await expect(tip(plot)).toHaveCount(0);
});

test("lo seleccionado en las barras cambia el reparto de la circular", async ({ page }) => {
	const plot = await chart(page, "connected-charts", "Gasto por categoría y mes");
	const hogar = page
		.locator("figure")
		.nth(1)
		.getByRole("button", { name: /^Hogar/ });
	await expect(hogar).toContainText("4.200 €");
	const { x, y, width } = await box(plot);
	await page.mouse.click(x + width - 20, y + 60);
	await expect(hogar).toContainText("700 €");
	await expect(hogar).toContainText(/70\s%/);
});

test("ocultar una serie se anima; con movimiento reducido es inmediato", async ({ page }) => {
	// Guarda lo que se dibuja en cada fotograma mientras cambia
	const steps = async () => {
		const plot = await chart(page, "line-chart", "Gastos y presupuesto, leyenda arriba");
		const figure = page.locator("figure").filter({ has: plot });
		const line = await plot.locator('g[opacity]:has(path[fill="none"])').first().elementHandle();
		await figure.getByRole("button", { name: "Gastos" }).waitFor();
		return figure.getByRole("button", { name: "Gastos" }).evaluate(async (button, path) => {
			const seen = new Set<string | null>();
			const end = performance.now() + 600;
			(button as HTMLButtonElement).click();
			while (performance.now() < end) {
				await new Promise(requestAnimationFrame);
				seen.add((path as Element).parentElement?.innerHTML ?? null);
			}
			return seen.size;
		}, line);
	};
	await page.emulateMedia({ reducedMotion: "no-preference" });
	expect(await steps()).toBeGreaterThan(4);
	await page.emulateMedia({ reducedMotion: "reduce" });
	expect(await steps()).toBeLessThanOrEqual(2);
});

test("al activarse no cambia de alto, y a 360 px nada se sale", async ({ page, browser }) => {
	const off = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
	const still = await off.newPage();
	await page.setViewportSize({ width: 360, height: 800 });
	const heights = (p: Page) =>
		p
			.locator("figure")
			.evaluateAll((all) => all.map((f) => Math.round(f.getBoundingClientRect().height)));
	for (const path of ["bar-chart", "line-chart", "pie-chart", "radar-chart", "activity-gauge"]) {
		await still.goto(
			`${new URL(page.url() === "about:blank" ? "http://127.0.0.1:4321" : page.url()).origin}/visual/${path}/`,
		);
		await page.goto(`/visual/${path}/`);
		await page.locator('[role="application"], figure button').first().waitFor();
		await page.evaluate(() => document.fonts.ready);
		expect(await heights(page), path).toEqual(await heights(still));
		expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(
			360,
		);
	}
	await off.close();
});

test("la burbuja del marcador en la última barra no se sale de la gráfica", async ({ page }) => {
	const plot = await chart(page, "chart-marker", "Gastos por categoría, con el marcador en octubre");
	const own = await box(plot);
	const bubble = await box(plot.getByText("Octubre de 2026"));
	expect(bubble.x + bubble.width).toBeLessThanOrEqual(own.x + own.width);
});

test("a 360 px, seleccionar o medir no mueve lo que hay debajo, y la burbuja cabe por los dos lados", async ({
	page,
}) => {
	await page.setViewportSize({ width: 360, height: 800 });
	for (const [path, name] of [
		["bar-chart", "Gastos por tipo, leyenda arriba"],
		["line-chart", "Gastos y presupuesto, leyenda arriba"],
	] as const) {
		const plot = await chart(page, path, name);
		const figure = page.locator("figure").filter({ has: plot });
		const before = (await box(figure)).height;
		const { x, y, width } = await box(plot);
		for (const at of [x + 75, x + width - 12]) {
			await page.mouse.move(at, y + 60);
			const bubble = await box(tip(plot));
			expect(bubble.x, path).toBeGreaterThanOrEqual(x);
			expect(bubble.x + bubble.width, path).toBeLessThanOrEqual(x + width + 1);
		}
		await page.mouse.move(x + 90, y + 60);
		await page.mouse.down();
		if (path === "line-chart") await page.mouse.move(x + width - 60, y + 60, { steps: 4 });
		await page.mouse.up();
		await expect(figure.getByRole("button", { name: "Quitar selección" })).toBeVisible();
		expect((await box(figure)).height, path).toBe(before);
	}
});

test("las gráficas de una maqueta no reciben el foco", async ({ page }) => {
	await page.goto("/visual/screen-mockup/");
	await expect(page.locator("figure").first()).toBeVisible();
	await expect(page.locator("figure [tabindex], figure button")).toHaveCount(0);
});

test.describe("con el dedo", () => {
	test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

	test("tocar enseña la burbuja y se queda hasta tocar fuera", async ({ page }) => {
		const plot = await chart(page, "bar-chart", "Gastos por tipo, leyenda arriba");
		const { x, y, width } = await box(plot);
		await page.touchscreen.tap(x + width - 20, y + 60);
		await expect(tip(plot)).toContainText("Oct");
		await page.touchscreen.tap(x + 5, y - 60);
		await expect(tip(plot)).toHaveCount(0);
	});
});
