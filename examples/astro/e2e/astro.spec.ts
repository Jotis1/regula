import { expect, type Locator, type Page, test } from "@playwright/test";

function watch(page: Page) {
	const scripts: string[] = [];
	const problems: string[] = [];
	page.on("request", (r) => {
		if (r.resourceType() === "script") scripts.push(r.url());
	});
	page.on("console", (m) => {
		if (m.type() === "error" || m.type() === "warning") problems.push(m.text());
	});
	page.on("pageerror", (e) => problems.push(e.message));
	return { scripts, problems };
}

// Astro drops `ssr` when the island hydrates: a click before that is lost.
const hydrated = (inside: Locator) =>
	expect(inside.locator("xpath=ancestor::astro-island[1]")).not.toHaveAttribute("ssr", /.*/);

test("componentes sin directiva: HTML con su aspecto final y ni un script", async ({ page }) => {
	const { scripts, problems } = watch(page);
	await page.goto("/");
	const save = page.getByRole("button", { name: "Nuevo gasto" });
	expect(await save.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe("rgb(79, 57, 246)");
	await expect(page.getByRole("button", { name: "Cerrar" })).toBeVisible();
	await expect(page.getByRole("img", { name: "Correcto" })).toBeVisible();
	expect(scripts).toEqual([]);
	expect(problems).toEqual([]);
});

test("icono SVG suelto sin React: toma el color del contenedor", async ({ page }) => {
	await page.goto("/");
	const svg = page.locator("#svg-suelto svg");
	await expect(svg).toHaveAttribute("stroke", "currentColor");
	expect(await svg.evaluate((e) => getComputedStyle(e).stroke)).toBe("rgb(82, 82, 92)");
});

test("isla con client:load: responde a ratón y teclado", async ({ page }) => {
	const { problems } = watch(page);
	await page.goto("/interactive/");
	const group = page.getByRole("group", { name: "Vista" });
	await expect(group.getByRole("button", { name: "Lista" })).toHaveAttribute("aria-pressed", "true");
	await hydrated(group);
	await group.getByRole("button", { name: "Tabla" }).click();
	await expect(group.getByRole("button", { name: "Tabla" })).toHaveAttribute("aria-pressed", "true");
	await page.keyboard.press("Shift+Tab");
	await page.keyboard.press("Space");
	await expect(group.getByRole("button", { name: "Lista" })).toHaveAttribute("aria-pressed", "true");
	expect(problems).toEqual([]);
});

test("envoltorio .tsx para pasar funciones a la isla", async ({ page }) => {
	await page.goto("/interactive/");
	const group = page.getByRole("group", { name: "Periodo" });
	await hydrated(group);
	await group.getByRole("button", { name: "24 horas" }).click();
	await expect(page.getByTestId("elegido")).toHaveText("Elegido: d");
});

test("sin directiva el interactivo pinta su HTML inicial pero no responde", async ({ page }) => {
	await page.goto("/interactive/");
	const group = page.getByRole("group", { name: "Sin directiva" });
	await expect(group.getByRole("button", { name: "X" })).toHaveAttribute("aria-pressed", "true");
	await group.getByRole("button", { name: "Y" }).click();
	await expect(group.getByRole("button", { name: "Y" })).toHaveAttribute("aria-pressed", "false");
});

test("una gráfica con `format` como objeto responde, y al ocultar una serie el eje sigue en euros", async ({
	page,
}) => {
	await page.goto("/interactive/");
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
	const problems = watch(page).problems;
	await page.goto("/interactive/");
	await expect(page.getByText("184,60 €")).toBeVisible();
	const group = page.getByRole("group", { name: "Gasto de" });
	await hydrated(group);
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

test("the image of the framework fills its place in each component, and it is the small one", async ({
	page,
}) => {
	await page.goto("/images/");
	const images = page.getByRole("main").locator("img");
	await expect(images).toHaveCount(7);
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
	expect(await images.first().evaluate((e: HTMLImageElement) => e.currentSrc)).toMatch(
		/_astro\/mesa.*webp/,
	);
});

test("Card with its parts, written in an Astro page: they line up without JavaScript", async ({ page }) => {
	const { scripts } = watch(page);
	await page.goto("/images/");
	const card = page.locator("#tarjeta");
	const lefts = await card.evaluate((e) =>
		[...e.querySelectorAll("img, h3, p, [data-card-part=footer] span")].map((x) =>
			Math.round(x.getBoundingClientRect().left - e.getBoundingClientRect().left),
		),
	);
	expect(lefts).toEqual([1, 17, 17, 17]);
	expect(await card.locator("img").evaluate((e) => getComputedStyle(e).borderTopLeftRadius)).not.toBe(
		"0px",
	);
	expect(scripts).toEqual([]);
});
