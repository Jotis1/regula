// Rules with examples (redesign-docs-site-v2, requirement «Reglas con ejemplos»): the component pages show their rules
// with pairs of `ExampleCard` made with real components, each one with its verdict in text and a sentence. The ones of
// the design standards are in design-standards.spec.ts.
import type { Locator } from "@playwright/test";
import { expect, test } from "./fixtures";

/** The verdict of a card: the word on its badge. */
const card = (scope: Locator, verdict: string) =>
	scope.locator("figure").filter({ has: scope.page().locator("figcaption", { hasText: verdict }) });

/** The buttons of a specimen with their text and whether they are primary (by their class, which does not change with
 * the theme). */
const buttons = (figure: Locator) =>
	figure.locator("button").evaluateAll((els) =>
		els.map((b) => ({
			text: b.textContent?.trim(),
			primary: b.classList.contains("bg-brand-solid"),
		})),
	);

test("Una acción principal: en Button, «Cuándo usarlo» enseña un primario y un secundario «Esto sí» y dos primarios «Esto no»", async ({
	page,
}) => {
	await page.goto("/components/button/");
	const uso = page.locator("section[aria-labelledby=uso]");
	await expect(uso.getByRole("heading", { level: 2, name: "Cuándo usarlo" })).toBeVisible();
	await expect(uso.locator("figure")).toHaveCount(2);

	const yes = card(uso, "Esto sí");
	await expect(yes).toHaveCount(1);
	expect(await buttons(yes)).toEqual([
		{ text: "Cancelar", primary: false },
		{ text: "Guardar", primary: true },
	]);
	await expect(yes.locator("figcaption")).toContainText("Una sola primary por vista o por modal");

	const no = card(uso, "Esto no");
	await expect(no).toHaveCount(1);
	expect(await buttons(no)).toEqual([
		{ text: "Guardar", primary: true },
		{ text: "Exportar", primary: true },
	]);
	await expect(no.locator("figcaption")).toContainText("No apiles dos primarios.");

	// They are real `Button`: 40 px high
	await expect(no.locator("button").first()).toHaveCSS("height", "40px");
	// They show, they do not act: they are not in the tab order and are not rendered with an island
	expect(
		await uso.locator("figure button").evaluateAll((els) => els.every((b) => !!b.closest("[inert]"))),
	).toBe(true);
	await expect(uso.locator("astro-island")).toHaveCount(0);
});

test("Button: «Evita» es su propia sección, con su par y lo que queda de la ficha, y está en «En esta página»", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/components/button/");
	const evita = page.locator("section[aria-labelledby=evita]");
	await expect(evita.getByRole("heading", { level: 2, name: "Evita" })).toBeVisible();
	await expect(card(evita, "Esto sí").locator("figcaption")).toContainText("Si borrar es una opción más");
	await expect(card(evita, "Esto no").locator("figcaption")).toContainText(
		"No todo lo negativo es un botón rojo.",
	);
	await expect(evita.locator("li")).toHaveText([
		"No cambies la forma: un botón tiene que parecer un botón.",
	]);
	// The sentence that is already the caption of a card is not repeated below
	await expect(page.getByText("No apiles dos primarios.")).toHaveCount(1);
	const toc = page.getByRole("navigation", { name: "En esta página" });
	await expect(toc.getByRole("link", { name: "Evita" })).toHaveAttribute("href", "#evita");
});

for (const [slug, component, yes, no] of [
	["input", "input", "Etiqueta siempre visible", "El placeholder es un ejemplo, nunca la etiqueta."],
	["badge", "span", "la palabra", "Nada de frases."],
	["modal", "[role=dialog]", "Solo un Button primario en actions", "son dos decisiones y van en dos pasos"],
	["empty-state", "h3", "Di por qué está vacío", "¡Ups!"],
] as const)
	test(`/components/${slug}/ enseña su regla con un par hecho con el componente`, async ({ page }) => {
		await page.goto(`/components/${slug}/`);
		const pair = page.locator("[data-example-pair]").first();
		await expect(pair.locator("figure")).toHaveCount(2);
		await expect(card(pair, "Esto sí").locator("figcaption")).toContainText(yes);
		await expect(card(pair, "Esto no").locator("figcaption")).toContainText(no);
		for (const figure of await pair.locator("figure").all())
			await expect(figure.locator(`[inert] ${component}`).first()).toBeVisible();
	});

test("un componente sin pares enseña su ficha como texto, sin tarjetas vacías", async ({ page }) => {
	await page.goto("/components/cam-frame/");
	const uso = page.locator("section[aria-labelledby=uso]");
	await expect(uso.getByRole("heading", { level: 2, name: "Cuándo usarlo" })).toBeVisible();
	await expect(uso.locator("figure")).toHaveCount(0);
	await expect(uso.locator("[data-card-section=evita]")).toContainText("Poner fondo al marco");
});

test("los pares se apilan en móvil sin desplazamiento horizontal", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	for (const path of ["/components/button/", "/components/modal/"]) {
		await page.goto(path);
		const [a, b] = await page
			.locator("[data-example-pair]")
			.first()
			.locator("figure")
			.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().top));
		expect(b as number).toBeGreaterThan(a as number);
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
	}
});
