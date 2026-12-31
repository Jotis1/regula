import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, type Page, test } from "@playwright/test";

const manifest = (route: string) =>
	readFileSync(
		join(import.meta.dirname, `../.next/server/app/${route}page_client-reference-manifest.js`),
		"utf8",
	);

/** Collects console errors and warnings (hydration included) while the test lasts. */
function watchConsole(page: Page): string[] {
	const problems: string[] = [];
	page.on("console", (m) => {
		if (m.type() === "error" || m.type() === "warning") problems.push(m.text());
	});
	page.on("pageerror", (e) => problems.push(e.message));
	return problems;
}

test("página de servidor con componentes estáticos, sin JavaScript de ellos", async ({ page }) => {
	const problems = watchConsole(page);
	await page.goto("/");
	const save = page.getByRole("button", { name: "Nuevo gasto" });
	await expect(save).toBeVisible();
	expect(await save.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe("rgb(79, 57, 246)");
	await expect(page.getByRole("link", { name: "Ver los interactivos" })).toHaveAttribute(
		"href",
		"/interactive",
	);
	await expect(page.getByRole("button", { name: "Cerrar" })).toBeVisible();
	await expect(page.getByRole("img", { name: "Correcto" })).toBeVisible();
	// No component of the package enters this page as a client component
	expect(manifest("")).not.toMatch(/packages\/react\/dist\/components\//);
	expect(problems).toEqual([]);
});

test("componente interactivo importado desde una página de servidor: hidrata y responde", async ({
	page,
}) => {
	const problems = watchConsole(page);
	await page.goto("/interactive");
	expect(manifest("interactive/")).toMatch(/packages\/react\/dist\/components\/ButtonGroup\.js/);
	const day = page.getByRole("button", { name: "24 horas" });
	await expect(page.getByRole("button", { name: "7 días" })).toHaveAttribute("aria-pressed", "true");
	await day.click();
	await expect(day).toHaveAttribute("aria-pressed", "true");
	await page.keyboard.press("Shift+Tab");
	await page.keyboard.press("Enter");
	await expect(page.getByRole("button", { name: "7 días" })).toHaveAttribute("aria-pressed", "true");
	expect(problems).toEqual([]);
});

test("Modal en una página de servidor: foco atrapado, Escape, foco de vuelta y página bloqueada", async ({
	page,
}) => {
	const problems = watchConsole(page);
	await page.goto("/interactive");
	const opener = page.getByRole("button", { name: "Eliminar gasto" });
	await opener.click();
	const dialog = page.getByRole("dialog", { name: "¿Eliminar este gasto?" });
	await expect(dialog).toBeVisible();
	// bg-overlay background at 70 % with a 16px blur
	const backdrop = await dialog.evaluate((d) => {
		let el: Element | null = d;
		while (el && !getComputedStyle(el).backdropFilter.includes("blur")) el = el.parentElement;
		return el
			? { filter: getComputedStyle(el).backdropFilter, bg: getComputedStyle(el).backgroundColor }
			: null;
	});
	expect(backdrop?.filter).toBe("blur(16px)");
	expect(backdrop?.bg).toMatch(/0\.7\)$/);
	expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe("hidden");
	for (let i = 0; i < 6; i++) {
		await page.keyboard.press("Tab");
		expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
	}
	await page.keyboard.press("Escape");
	await expect(dialog).toHaveCount(0);
	await expect(opener).toBeFocused();
	// The X and "Cancelar" also close it
	await opener.click();
	await page.getByRole("button", { name: "Cerrar" }).click();
	await expect(dialog).toHaveCount(0);
	expect(problems).toEqual([]);
});

test("una gráfica con `format` como objeto responde, y al ocultar una serie el eje sigue en euros", async ({
	page,
}) => {
	await page.goto("/interactive");
	const plot = page.getByRole("application", { name: "Gasto por categoría y mes" });
	await expect(plot).toContainText("2.000 €");
	await page.getByRole("button", { name: "Hogar" }).click();
	await expect(plot).not.toContainText("2.000 €");
	await expect(plot).toContainText("300 €");
});

test("la página dice su idioma y empieza por un enlace de salto al contenido (LOC-001, ACC-003)", async ({
	page,
}) => {
	await page.goto("/");
	await expect(page.locator("html")).toHaveAttribute("lang", "es");
	await page.keyboard.press("Tab");
	const skip = page.getByRole("link", { name: "Saltar al contenido" });
	await expect(skip).toBeFocused();
	await expect(skip).toHaveAttribute("href", "#contenido");
	await expect(page.locator("main#contenido")).toBeVisible();
});

test("una cifra que cambia pasa por los intermedios y acaba en su formato", async ({ page }) => {
	const problems = watchConsole(page);
	await page.goto("/interactive");
	await expect(page.getByText("184,60 €")).toBeVisible();
	// Painted by the server page
	await expect(page.getByText("1.284,50 €")).toBeVisible();
	const group = page.getByRole("group", { name: "Gasto de" });
	await group.getByRole("button", { name: "Año" }).click();
	await expect(page.getByText("1.246,35 €")).toBeVisible();
	expect(problems).toEqual([]);
});

test("con el oscuro guardado, el primer pintado ya es oscuro", async ({ page }) => {
	const problems: string[] = [];
	page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
	await page.emulateMedia({ colorScheme: "light" });
	await page.addInitScript(() => {
		localStorage.setItem("ejemplo-theme", "dark");
		// What <html> says when <body> appears, before the first paint
		new MutationObserver((_, watch) => {
			if (!document.body) return;
			document.documentElement.dataset.atBody = document.documentElement.className;
			watch.disconnect();
		}).observe(document, { childList: true, subtree: true });
	});
	await page.goto("/interactive");
	await expect(page.locator("html")).toHaveAttribute("data-at-body", /dark-mode/);
	const theme = page.getByRole("group", { name: "Tema" });
	await expect(theme.getByRole("button", { name: "Oscuro" })).toHaveAttribute("aria-pressed", "true");
	await theme.getByRole("button", { name: "Claro" }).click();
	await expect(page.locator("html")).not.toHaveClass(/dark-mode/);
	expect(problems).toEqual([]);
});

test("RegulaNext: the links of a server page and the options of a menu change of page without loading it again", async ({
	page,
}) => {
	const problems = watchConsole(page);
	let loads = 0;
	page.on("load", () => loads++);
	const title = (text: string) => page.getByRole("heading", { level: 1, name: text });
	await page.goto("/");
	await page.locator("footer").getByRole("link", { name: "Interactivos" }).click();
	await expect(title("Componentes interactivos")).toBeVisible();
	await page.getByRole("button", { name: "Ir a" }).click();
	await page.getByRole("menuitem", { name: "Estáticos" }).click();
	await expect(title("Componentes estáticos")).toBeVisible();
	await page.getByRole("link", { name: "Ver los interactivos" }).click();
	await expect(title("Componentes interactivos")).toBeVisible();
	expect(loads).toBe(1);
	expect(problems).toEqual([]);
});

test("the image of the framework fills its place in each component, and it is the small one", async ({
	page,
}) => {
	await page.goto("/images/");
	const images = page.getByRole("main").locator("img");
	await expect(images).toHaveCount(8);
	for (const image of await images.all()) {
		await image.scrollIntoViewIfNeeded();
		await expect.poll(() => image.evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(0);
	}
	const wrong = await images.evaluateAll((all) =>
		all.flatMap((e, i) => {
			// The frame is the first box around it: a `<picture>` or a slot has none
			let frame = e.parentElement;
			while (frame && getComputedStyle(frame).display === "contents") frame = frame.parentElement;
			const [a, b] = [e.getBoundingClientRect(), (frame as Element).getBoundingClientRect()];
			const fits = Math.abs(a.width - b.width) < 1 && Math.abs(a.height - b.height) < 1;
			return fits && a.height > 60 && getComputedStyle(e).objectFit === "cover"
				? []
				: [`${i}: ${a.width}x${a.height} in ${b.width}x${b.height}`];
		}),
	);
	expect(wrong).toEqual([]);
	// The original is 1600 px wide
	expect(await images.first().evaluate((e: HTMLImageElement) => e.currentSrc)).toMatch(/_next\/image/);
});

test("página de servidor en inglés: los textos y las cifras siguen al proveedor", async ({
	page,
	request,
}) => {
	// Already in the HTML of the server, without waiting for React
	const html = (await (await request.get("/english")).text()).replaceAll("<!-- -->", "");
	for (const text of [
		'aria-label="Breadcrumbs"',
		"Sign in with Google",
		"4.5 out of 5",
		"Loading…",
		"1,000",
		"1,284 votes",
	])
		expect(html).toContain(text);
	const problems = watchConsole(page);
	await page.goto("/english");
	await expect(page.getByRole("navigation", { name: "Breadcrumbs" })).toBeVisible();
	await expect(page.getByRole("link", { name: "Sign in with Google" })).toBeVisible();
	await expect(page.getByText("One moment…")).toBeAttached();
	expect(problems).toEqual([]);
});
