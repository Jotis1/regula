// Interactive example of the component page (design D3 of redesign-docs-site-v2): three zones (header with the
// shortcuts, canvas and code on the left, inspector on the right), collapsible groups, filter, changes in view and, on
// mobile, one column with the canvas sticky at the top and a bar at the bottom. And each example withstands the first
// and the last value of each control without errors.
import type { Locator, Page } from "@playwright/test";
import { slugOf } from "../src/lib/catalog";
import { STARTS } from "../src/lib/playground-of";
import { clipboard, expect, hydrated, RUNNER_CONNECTION_ERRORS, settled, test } from "./fixtures";

/** The section of the example, with its island already hydrated. */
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

/** The control of a prop (`data-prop`), with its group open and in view. */
async function control(pg: Locator, prop: string): Promise<Locator> {
	const el = pg.locator(`[data-playground-controls] [data-prop="${prop}"]`);
	const group = el.locator("xpath=ancestor::details[1]");
	if (!(await group.evaluate((d) => (d as HTMLDetailsElement).open)))
		await group.locator("> summary").click();
	// When the group opens, the control moves until it finishes unfolding
	await settled(el);
	await still(el);
	return el;
}

/**
 * Leaves an element in view without animation. The page scrolls smoothly and React Aria closes an open list if
 * something scrolls: pressing a dropdown while the page is still moving would open it and close it.
 */
const still = (el: Locator) =>
	el.evaluate((node) => node.scrollIntoView({ block: "center", behavior: "instant" }));

/** What opens the icon panel of a control. */
const iconButton = (pg: Locator, prop: string) => pg.locator(`[data-prop="${prop}"] button[id$="-button"]`);

/** Opens the dropdown of a control (the `Select` of the package, or the icon panel) and chooses an option by its name.
 * */
async function choose(pg: Locator, prop: string, value: string) {
	const el = await control(pg, prop);
	if ((await el.getAttribute("data-pg-control")) === "icon") {
		await iconButton(pg, prop).click();
		const panel = pg.page().getByRole("dialog", { name: "Elegir un icono" });
		if (value !== "Ninguno") await panel.getByRole("textbox").fill(value);
		await panel
			.getByRole("button", { name: value === "Ninguno" ? "Quitar" : value, exact: true })
			.click();
		await expect(panel).toHaveCount(0);
		return;
	}
	// The button of the field (or the chevron of the one with search), not the «Restablecer» of its label
	await el.locator('button:not([aria-label^="Restablecer"])').click();
	const lists = pg.page().getByRole("listbox");
	const option = lists.last().getByRole("option", { name: value, exact: true });
	await settled(option);
	await option.click();
	await expect(lists).toHaveCount(0);
}

/** Chooses a shortcut in the dropdown of the header. */
async function shortcut(pg: Locator, label: string) {
	const trigger = pg.locator("[data-playground-shortcuts]").getByRole("button", { name: "Atajos" });
	await still(trigger);
	await trigger.click();
	await pg.page().getByRole("listbox").last().getByRole("option", { name: label, exact: true }).click();
}

/** Presses a Toggle: the input is hidden under its drawing, so the label that wraps it is pressed. */
const flip = (toggle: Locator) => toggle.locator("xpath=ancestor::label[1]").click();

/** The switch of a prop, with its group open. */
const toggleOf = async (pg: Locator, prop: string) => (await control(pg, prop)).getByRole("switch");

/** Opens all the groups of the inspector. */
async function openAll(pg: Locator) {
	for (const group of await pg.locator("[data-playground-controls] details").all())
		if (!(await group.evaluate((d) => (d as HTMLDetailsElement).open)))
			await group.locator("> summary").click();
}

/** Chooses the first or the last value in each control. */
async function extremes(page: Page, which: "first" | "last") {
	const pg = page.locator("section[aria-labelledby=ejemplo]");
	await openAll(pg);
	const triggers = pg
		.locator("[data-pg-control=choice] button[aria-haspopup=listbox]:not([disabled])")
		.filter({ visible: true });
	for (let i = 0; i < (await triggers.count()); i++) {
		await still(triggers.nth(i));
		await triggers.nth(i).click();
		const options = page.getByRole("listbox").last().getByRole("option");
		await (which === "first" ? options.first() : options.last()).click();
	}
	for (const toggle of await pg.locator("[data-playground-controls]").getByRole("switch").all())
		if ((await toggle.isEnabled()) && (await toggle.isChecked()) !== (which === "last")) {
			await still(toggle);
			await flip(toggle);
		}
}

const code = (pg: Locator) => pg.getByRole("tabpanel");
const changes = (pg: Locator) => pg.locator("[data-playground-changes]");
const count = (pg: Locator) => pg.locator("[data-playground-count]");

test("Button: elegir secondary en hierarchy cambia el botón y el código", async ({ page }) => {
	const pg = await example(page, "/components/button/");
	const preview = pg.locator("[data-playground-preview]");
	const button = preview.getByRole("button", { name: "Nuevo gasto" });
	const before = await button.evaluate((b) => getComputedStyle(b).backgroundColor);
	await choose(pg, "hierarchy", "secondary");
	await expect(code(pg)).toContainText('<Button hierarchy="secondary">Nuevo gasto</Button>');
	// The background changes with a transition
	await expect.poll(() => button.evaluate((b) => getComputedStyle(b).backgroundColor)).not.toBe(before);
	await flip(await toggleOf(pg, "loading"));
	await expect(code(pg)).toContainText('<Button hierarchy="secondary" loading>');
	await expect(preview.getByRole("button", { name: "Nuevo gasto" })).toHaveAttribute("aria-busy", "true");
});

test("el código copiado del playground es el que se ve e importa de @jotis-me/react", async ({
	page,
	context,
}) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	const pg = await example(page, "/components/badge/");
	await choose(pg, "variant", "modern");
	await pg.getByRole("button", { name: /copiar/i }).click();
	await expect
		.poll(() => clipboard(page))
		.toBe('import { Badge } from "@jotis-me/react";\n\n<Badge variant="modern">Pagado</Badge>');
});

test("tres zonas: la cabecera arriba, el lienzo y el código a la izquierda y el inspector, de 320 px, a la derecha", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	const pg = await example(page, "/components/button/");
	const box = async (selector: string) => {
		const b = await pg.locator(selector).boundingBox();
		if (!b) throw new Error(`No se ve ${selector}`);
		return b;
	};
	const header = await box("[data-playground-shortcuts]");
	const preview = await box("[data-playground-preview]");
	const strip = await box("[data-playground-changes]");
	const snippet = await box("[data-playground-code]");
	const inspector = await box("[data-playground-controls]");
	// The header, above everything: the shortcuts dropdown, the count and «Restablecer todo», disabled without changes
	expect(header.y + header.height).toBeLessThanOrEqual(preview.y);
	await expect(count(pg)).toHaveText("Sin cambios");
	await expect(pg.getByRole("button", { name: "Restablecer todo" })).toBeDisabled();
	// On the left, the canvas (at least 336 px high), the strip of changes and the code, in that order
	expect(preview.height).toBeGreaterThanOrEqual(336);
	expect(preview.y + preview.height).toBeLessThanOrEqual(strip.y + 1);
	expect(strip.y + strip.height).toBeLessThanOrEqual(snippet.y + 1);
	await expect(changes(pg)).toHaveText("Todo como viene de fábrica. Toca algo, que para eso está.");
	// On the right, the inspector: 320 px, against the canvas and with its own scrolling
	const column = await pg.locator("[data-playground-controls]").locator("xpath=..").boundingBox();
	expect(Math.round(column?.width ?? 0)).toBe(320);
	expect(inspector.x).toBeGreaterThanOrEqual(preview.x + preview.width);
	expect(Math.abs(inspector.y - preview.y)).toBeLessThanOrEqual(1);
	await expect(pg.locator("[data-playground-controls]")).toHaveCSS("overflow-y", "auto");
	await expect(pg.getByRole("group", { name: "Propiedades" })).toBeVisible();
	// No button group: each prop with closed values is a dropdown
	await openAll(pg);
	await expect(
		pg.locator("[data-pg-control=choice] button[aria-haspopup=listbox]:not([disabled])"),
	).toHaveCount(await pg.locator("[data-pg-control=choice]").count());
	await expect(pg.locator("[data-pg-control=choice] [role=group]")).toHaveCount(0);
});

test("los grupos: el primero abierto y el resto plegado, cada uno con cuántas props lleva", async ({
	page,
}) => {
	const pg = await example(page, "/components/button/");
	const groups = pg.locator("[data-playground-controls] details");
	await expect(groups).toHaveCount(3);
	expect(await groups.evaluateAll((els) => els.map((d) => (d as HTMLDetailsElement).open))).toEqual([
		true,
		false,
		false,
	]);
	await expect(groups.locator("> summary")).toHaveText([
		/^Lo esencial.*3 props$/,
		/^Iconos.*3 props$/,
		/^Estado.*3 props$/,
	]);
	// With twelve controls or fewer there is no filter
	await expect(pg.getByRole("searchbox", { name: "Filtrar propiedades" })).toHaveCount(0);
	// A component without groups has only one, «Propiedades», open
	const kbd = await example(page, "/components/kbd/");
	await expect(kbd.locator("[data-playground-controls] details")).toHaveCount(1);
	await expect(kbd.locator("[data-playground-controls] details[open] > summary")).toContainText(
		"Propiedades",
	);
});

test("Ver lo cambiado: Input con `size` e `iconLeading` cambiados lo dice en la fila, en el grupo, en la tira y en el código", async ({
	page,
}) => {
	const pg = await example(page, "/components/input/");
	await choose(pg, "size", "lg");
	await choose(pg, "iconLeading", "Mail01");
	// Both rows say it with text and have their «Restablecer»
	for (const prop of ["size", "iconLeading"]) {
		const row = pg.locator(`[data-prop="${prop}"]`);
		await expect(row.getByText("Cambiado", { exact: true })).toBeVisible();
		await expect(row.getByRole("button", { name: `Restablecer ${prop}` })).toHaveText("Restablecer");
	}
	await expect(pg.locator('[data-prop="label"]').getByText("Cambiado")).toHaveCount(0);
	// Their groups say how many they have changed
	await expect(pg.locator('[data-pg-group="Lo esencial"]')).toContainText("1 cambiada");
	await expect(pg.locator('[data-pg-group="Iconos y añadidos"]')).toContainText("1 cambiada");
	await expect(pg.locator('[data-pg-group="Ayuda y validación"]')).not.toContainText("cambiada");
	// The strip has both, in their code form, and the header counts them
	await expect(changes(pg).locator("[data-change]")).toHaveText(['size="lg"', "iconLeading={Mail01}"]);
	await expect(count(pg)).toHaveText("2 cambios");
	await expect(pg.getByRole("button", { name: "Restablecer todo" })).toBeEnabled();
	// The code marks their lines (and only those): `CodeSnippet` announces each marked block
	await expect(code(pg)).toContainText('size="lg"');
	await expect(code(pg)).toContainText("iconLeading={Mail01}");
	// The two props go on consecutive lines: a single marked block
	await expect(code(pg).getByText("línea destacada")).toHaveCount(1);
	// Without changes there is no marked line
	await pg.getByRole("button", { name: "Restablecer todo" }).click();
	await expect(code(pg).getByText("línea destacada")).toHaveCount(0);
});

test("Restablecer: quitar la etiqueta de `size` la devuelve a su valor; «Restablecer» en la fila y «Restablecer todo», también", async ({
	page,
}) => {
	const pg = await example(page, "/components/input/");
	await choose(pg, "size", "lg");
	await choose(pg, "iconLeading", "Mail01");
	await changes(pg).getByRole("button", { name: "Quitar el cambio de size" }).click();
	// `size` goes back to `md`, its row no longer says «Cambiado» and the code no longer includes it
	const size = pg.locator('[data-prop="size"]');
	await expect(size.locator("button[aria-haspopup=listbox]")).toContainText("md");
	await expect(size.getByText("Cambiado")).toHaveCount(0);
	await expect(code(pg)).not.toContainText("size=");
	await expect(changes(pg).locator("[data-change]")).toHaveText(["iconLeading={Mail01}"]);
	await expect(count(pg)).toHaveText("1 cambio");
	// The focus is not lost: it stays on the strip
	await expect(changes(pg)).toBeFocused();
	// From the row: the focus moves to the control
	await pg.getByRole("button", { name: "Restablecer icon" }).click();
	await expect(iconButton(pg, "iconLeading")).toBeFocused();
	await expect(code(pg)).not.toContainText("iconLeading=");
	await expect(count(pg)).toHaveText("Sin cambios");
	// And everything at once
	await choose(pg, "size", "sm");
	await flip(await toggleOf(pg, "required"));
	await expect(count(pg)).toHaveText("2 cambios");
	await pg.getByRole("button", { name: "Restablecer todo" }).click();
	await expect(count(pg)).toHaveText("Sin cambios");
	await expect(changes(pg)).toHaveText("Todo como viene de fábrica. Toca algo, que para eso está.");
	await expect(pg.getByRole("button", { name: "Restablecer todo" })).toBeDisabled();
});

test("Muchas props: Input pasa de doce controles y el filtro «label» deja solo los que lo llevan, con sus grupos abiertos", async ({
	page,
}) => {
	const pg = await example(page, "/components/input/");
	const controls = pg.locator("[data-playground-controls] [data-prop]");
	const total = await controls.count();
	expect(total).toBeGreaterThan(12);
	const filter = pg.getByRole("searchbox", { name: "Filtrar propiedades" });
	await expect(filter).toHaveAttribute("placeholder", `Filtrar las ${total} props`);
	// With the whole test battery the island can take a while to hydrate: if the filter does not respond yet, it is
	// typed again
	await expect(async () => {
		await filter.fill("");
		await filter.fill("label");
		await expect.poll(() => controls.count(), { timeout: 1500 }).toBeLessThan(total);
	}).toPass();
	const props = await controls.evaluateAll((els) => els.map((el) => el.getAttribute("data-prop") ?? ""));
	expect(props.length).toBeGreaterThan(1);
	expect(props.length).toBeLessThan(total);
	for (const prop of props) expect(prop.toLowerCase()).toContain("label");
	expect(props).toContain("label");
	expect(props).toContain("labelAside");
	// The groups that remain are open and their controls are visible
	const groups = pg.locator("[data-playground-controls] details");
	expect(await groups.evaluateAll((els) => els.every((d) => (d as HTMLDetailsElement).open))).toBe(true);
	for (const el of await controls.all()) await expect(el).toBeVisible();
	// Without matches, it says so and leaves a way out
	await filter.fill("zzz");
	await expect(pg.locator("[data-playground-empty]")).toContainText(
		"Ninguna prop lleva «zzz» en el nombre.",
	);
	await pg.getByRole("button", { name: "Limpiar filtro" }).click();
	await expect(controls).toHaveCount(total);
	// When the filter is removed, the first one is open again and the rest collapsed
	expect(await groups.evaluateAll((els) => els.map((d) => (d as HTMLDetailsElement).open))).toEqual([
		true,
		...Array.from({ length: (await groups.count()) - 1 }, () => false),
	]);
});

test("Atajo de un tipo del Figma: Input → «Tarjeta de pago» pone `type` en `card` y el desplegable lo muestra elegido", async ({
	page,
}) => {
	const pg = await example(page, "/components/input/");
	const trigger = pg.locator("[data-playground-shortcuts]").getByRole("button", { name: "Atajos" });
	await expect(trigger).toContainText("Empezar desde un atajo");
	// A previous change: the shortcut starts from the default values, not from the current ones
	await choose(pg, "size", "lg");
	await shortcut(pg, "Tarjeta de pago");
	await expect(trigger).toContainText("Tarjeta de pago");
	await expect(pg.locator('[data-prop="type"] button[aria-haspopup=listbox]')).toContainText("card");
	await expect(pg.locator('[data-prop="size"] button[aria-haspopup=listbox]')).toContainText("md");
	await expect(pg.locator('[data-prop="label"] input')).toHaveValue("Tarjeta");
	await expect(code(pg)).toContainText('type="card"');
	await expect(pg.locator("[data-playground-preview] input")).toHaveAttribute(
		"placeholder",
		"1234 1234 1234 1234",
	);
	await expect(changes(pg).locator("[data-change]")).toHaveText([
		'type="card"',
		'label="Tarjeta"',
		'placeholder="1234 1234 1234 1234"',
	]);
	// Changing another prop does not remove it; changing one of its own does
	await choose(pg, "size", "sm");
	await expect(trigger).toContainText("Tarjeta de pago");
	await choose(pg, "type", "email");
	await expect(trigger).toContainText("Empezar desde un atajo");
	// The shortcuts go in a single dropdown: no row of buttons
	await expect(pg.getByRole("group", { name: "Atajos" })).toHaveCount(0);
	await expect(pg.locator("[data-playground-presets]")).toHaveCount(0);
	await expect(pg.locator("[data-playground-shortcuts] button")).toHaveCount(1);
});

test("En móvil: a 390 px el lienzo sigue a la vista, los grupos van en una columna y «Copiar código» queda a mano", async ({
	page,
	context,
}) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.setViewportSize({ width: 390, height: 844 });
	const pg = await example(page, "/components/input/");
	const preview = pg.locator("[data-playground-preview]");
	const inspector = pg.locator("[data-playground-controls]");
	// One column: the canvas, the shortcuts, the strip, the groups and the code, in that order
	const tops = await Promise.all(
		[
			"[data-playground-preview]",
			"[data-playground-shortcuts]",
			"[data-playground-changes]",
			"[data-playground-controls]",
			"[data-playground-code]",
		].map(async (s) => (await pg.locator(s).boundingBox())?.y ?? -1),
	);
	expect(tops).toEqual([...tops].sort((a, b) => a - b));
	const wide = await inspector.boundingBox();
	expect(wide?.width).toBeGreaterThan(340);
	await expect(inspector).not.toHaveCSS("overflow-y", "auto");
	// The desktop header is not shown: the count and «Restablecer» go in the bar
	await expect(count(pg)).toBeHidden();
	await expect(pg.getByRole("button", { name: "Restablecer todo" })).toBeHidden();
	// While going through the controls, the component stays in view, sticky at the top
	await choose(pg, "size", "lg");
	await openAll(pg);
	await still(pg.locator('[data-prop="cardLogos"]'));
	await expect(preview).toBeInViewport();
	// It goes up with the header of the site, that takes a moment to hide
	await expect.poll(async () => Math.round((await preview.boundingBox())?.y ?? -1)).toBe(0);
	await expect(preview.getByRole("textbox")).toBeInViewport();
	// The bar, sticky at the bottom: the count, «Restablecer» and «Copiar código»
	const bar = pg.locator("[data-playground-bar]");
	await expect(bar).toBeInViewport();
	const barBox = await bar.boundingBox();
	// Against the bottom edge while the example continues below; if the example ends before, at its end
	expect(Math.round((barBox?.y ?? 0) + (barBox?.height ?? 0))).toBeLessThanOrEqual(844);
	await expect(bar).toContainText("1 cambio");
	await bar.getByRole("button", { name: "Copiar código" }).click();
	await expect(bar.getByRole("button", { name: "Copiado" })).toBeVisible();
	await expect.poll(() => clipboard(page)).toContain('import { Input } from "@jotis-me/react";');
	await expect.poll(() => clipboard(page)).toContain('size="lg"');
	await bar.getByRole("button", { name: "Restablecer", exact: true }).click();
	await expect(bar).toContainText("Sin cambios");
	await expect(bar.getByRole("button", { name: "Restablecer", exact: true })).toBeDisabled();
	// Nothing goes off the screen
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("en móvil la barra copia la versión que se ve: con la pestaña Astro, la de Astro", async ({
	page,
	context,
}) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.setViewportSize({ width: 390, height: 844 });
	const pg = await example(page, "/components/button/");
	await choose(pg, "hierarchy", "link-gray");
	await expect(code(pg)).toContainText('<Button hierarchy="link-gray">Nuevo gasto</Button>');
	await pg.getByRole("tab", { name: "Astro" }).click();
	await pg.locator("[data-playground-bar]").getByRole("button", { name: "Copiar código" }).click();
	await expect
		.poll(() => clipboard(page))
		.toBe(
			'---\nimport { Button } from "@jotis-me/react";\n---\n\n<Button hierarchy="link-gray">Nuevo gasto</Button>',
		);
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("las props: tabla desde `lg` y, por debajo, una lista plegable con el tipo bajo el nombre", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/components/input/");
	const section = page.locator("section[aria-labelledby=props]");
	await expect(section.getByRole("region", { name: "Props de Input" })).toBeVisible();
	await expect(section.locator("[data-props-list]")).toBeHidden();
	await page.setViewportSize({ width: 390, height: 844 });
	await expect(section.locator("[data-props-table]")).toBeHidden();
	const list = section.getByRole("list", { name: "Props de Input" });
	await expect(list).toBeVisible();
	// One per prop, the same ones as the table
	const rows = await section.locator("[data-props-table] tbody tr").count();
	await expect(list.locator("> li")).toHaveCount(rows);
	const size = list.locator('> li[data-prop="size"]');
	await expect(size.locator("summary")).toContainText("size");
	await expect(size.locator("summary")).toContainText('"sm" - "md" - "lg"');
	// Collapsed: the description and the default value go inside
	await expect(size.getByText("Por defecto:")).toBeHidden();
	await size.locator("summary").click();
	await expect(size.getByText("Por defecto:")).toBeVisible();
	await expect(size.locator("details")).toContainText('"md"');
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

// One per component with a playground (the ones in STARTS), so that they run in parallel
for (const name of Object.keys(STARTS))
	test(`humo: ${name} se monta con el primer y el último valor de cada control sin errores`, async ({
		page,
	}, testInfo) => {
		const errors: string[] = [];
		page.on("pageerror", (e) => errors.push(e.message));
		page.on("console", (m) => {
			if (m.type() !== "error") return;
			// A file the runner refused says nothing about the component: if it was needed, a check below fails
			if (RUNNER_CONNECTION_ERRORS.test(m.text()))
				testInfo.annotations.push({ type: "resource-refused", description: m.text() });
			else errors.push(m.text());
		});
		const pg = await example(page, `/components/${slugOf(name)}/`);
		for (const which of ["first", "last"] as const) {
			await extremes(page, which);
			await expect(pg.locator("[data-playground-preview] > div:last-child > *").first()).toBeAttached();
		}
		expect(errors).toEqual([]);
	});

test("BackgroundPattern: el patrón llena su marco y cambia con los controles", async ({ page }) => {
	const pg = await example(page, "/components/background-pattern/");
	const preview = pg.locator("[data-playground-preview]");
	// Without a background drawing of the playground: the only pattern is the one of the component
	await expect(preview.locator("svg")).toHaveCount(1);
	const frame = await preview.locator("> div").first().boundingBox();
	expect(frame?.height).toBe(320);
	const before = await preview.locator("svg").innerHTML();
	await choose(pg, "pattern", "circles");
	await expect.poll(() => preview.locator("svg").innerHTML()).not.toBe(before);
	await expect(pg.locator("pre")).toContainText('pattern="circles"');
});

test("ContextMenu: `items` is required, so its control does not offer to remove it", async ({ page }) => {
	const pg = await example(page, "/components/context-menu/");
	const el = await control(pg, "items");
	await el.locator('button:not([aria-label^="Restablecer"])').click();
	const list = page.getByRole("listbox");
	await expect(list.getByRole("option").first()).toBeVisible();
	await expect(list.getByRole("option", { name: "Ninguno" })).toHaveCount(0);
});

test("Button: elegir un icono lo pinta y lo escribe en el código; «Ninguno» lo quita", async ({ page }) => {
	const pg = await example(page, "/components/button/");
	await choose(pg, "iconLeading", "Plus");
	await expect(code(pg)).toContainText('import { Plus } from "@untitledui/icons";');
	await expect(code(pg)).toContainText("<Button iconLeading={Plus}>Nuevo gasto</Button>");
	await expect(pg.locator("[data-playground-preview] button svg")).toHaveCount(1);
	await choose(pg, "iconLeading", "Ninguno");
	await expect(code(pg)).toContainText("<Button>Nuevo gasto</Button>");
	// Child of the button: the spinner that waits for `loading` is in its own gap
	await expect(pg.locator("[data-playground-preview] button > svg")).toHaveCount(0);
});

test("Button: el texto entre las etiquetas se escribe en su campo", async ({ page }) => {
	const pg = await example(page, "/components/button/");
	const children = (await control(pg, "children")).getByRole("textbox");
	await expect(children).toHaveValue("Nuevo gasto");
	await children.fill("Guardar");
	await expect(
		pg.locator("[data-playground-preview]").getByRole("button", { name: "Guardar" }),
	).toBeVisible();
	await expect(code(pg)).toContainText("<Button>Guardar</Button>");
	await expect(changes(pg).locator("[data-change]")).toHaveText(["children: Guardar"]);
});

test("Skeleton: escribir un número en width cambia el ancho y el código", async ({ page }) => {
	const pg = await example(page, "/components/skeleton/");
	const width = pg.locator('[data-pg-control="number"]').filter({ hasText: "width" }).locator("input");
	// The numeric field can still be unhydrated even if the island already is, and then what is typed is lost (it
	// failed 1 in 20 times, also on main): it is repeated until the code picks it up.
	await expect(async () => {
		await width.fill("220");
		await width.blur();
		await expect(code(pg)).toContainText("width={220}", { timeout: 1000 });
	}).toPass({ timeout: 10_000 });
});

test("Prop incompatible: en Button, «iconOnly» desactiva los controles que no aplican, con su motivo en la pista", async ({
	page,
}) => {
	const pg = await example(page, "/components/button/");
	await choose(pg, "iconLeading", "ArrowRight");
	await choose(pg, "iconOnly", "Plus");
	const reason = "No aplica: un botón de solo icono no lleva texto ni iconos a los lados.";
	// Disabled, with the reason in view and linked to the field: it is its accessible description
	for (const prop of ["iconLeading", "iconTrailing", "children"]) {
		const field = prop === "children" ? pg.locator('[data-prop="children"] input') : iconButton(pg, prop);
		await expect(field).toBeDisabled();
		await expect(field).toHaveAccessibleDescription(reason);
		await expect(pg.locator(`[data-prop="${prop}"]`)).toContainText(reason);
	}
	// The button does not receive them, the code does not include them and they do not count as changed
	await expect(code(pg)).toContainText('<Button iconOnly={Plus} label="Nuevo gasto" />');
	await expect(code(pg)).not.toContainText("iconLeading");
	await expect(changes(pg).locator("[data-change]")).toHaveText(["iconOnly={Plus}"]);
	await expect(pg.locator('[data-prop="iconLeading"]').getByText("Cambiado")).toHaveCount(0);
	// Removing it again re-enables everything, and the leading icon comes back with its previous value
	await choose(pg, "iconOnly", "Ninguno");
	await expect(iconButton(pg, "iconLeading")).toBeEnabled();
	await expect(code(pg)).toContainText("<Button iconLeading={ArrowRight}>Nuevo gasto</Button>");
});

test("Con teclado: Tab recorre los controles activos, los desactivados se anuncian con su motivo y el ejemplo cambia", async ({
	page,
}) => {
	const pg = await example(page, "/components/input/");
	const inspector = pg.locator("[data-playground-controls]");
	// From the filter, Tab goes through the header of the first group and through each of its controls, in order
	await pg.getByRole("searchbox", { name: "Filtrar propiedades" }).focus();
	await page.keyboard.press("Tab");
	await expect(inspector.locator("details").first().locator("> summary")).toBeFocused();
	await page.keyboard.press("Tab");
	await expect(pg.locator('[data-prop="label"] input')).toBeFocused();
	await page.keyboard.press("Tab");
	await expect(pg.locator('[data-prop="type"] button')).toBeFocused();
	await page.keyboard.press("Tab");
	const size = pg.locator('[data-prop="size"] button[aria-haspopup=listbox]');
	await expect(size).toBeFocused();
	// The focus is visible
	expect(await size.evaluate((el) => el.matches(":focus-visible"))).toBe(true);
	// Change one with the keyboard: the list opens, arrow down and Enter
	await page.keyboard.press("Enter");
	await expect(page.getByRole("listbox").last()).toBeVisible();
	await page.keyboard.press("ArrowDown");
	await page.keyboard.press("Enter");
	await expect(size).toContainText("lg");
	await expect(code(pg)).toContainText('size="lg"');
	await expect(pg.locator("[data-playground-preview] input")).toBeVisible();
	// The «Restablecer» of the row can also be reached and pressed with the keyboard
	await page.keyboard.press("Shift+Tab");
	await expect(pg.getByRole("button", { name: "Restablecer size" })).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(code(pg)).not.toContainText("size=");
	await expect(size).toBeFocused();
	// The ones that do not apply with `type="email"`: disabled and with their reason. The switch has it in its name;
	// the fields, in their description (`aria-describedby`)
	const last = inspector.locator("details").last();
	await last.locator("> summary").focus();
	await page.keyboard.press("Enter");
	const revealable = last.getByRole("switch", { name: /revealable/ });
	await expect(revealable).toBeDisabled();
	await expect(revealable).toHaveAccessibleName(/No aplica: solo con type="password"\./);
	const cardLogos = pg.locator('[data-prop="cardLogos"] button[aria-haspopup=listbox]');
	await expect(cardLogos).toBeDisabled();
	await expect(cardLogos).toHaveAccessibleDescription(
		'No aplica: solo con type="card", al escribir el número.',
	);
	// Tab does not stop on them: from the group it goes out to the code
	await page.keyboard.press("Tab");
	expect(await last.evaluate((el) => el.contains(document.activeElement))).toBe(false);
	// With the right type, they are active again
	await choose(pg, "type", "password");
	await expect(revealable).toBeEnabled();
	await revealable.focus();
	await page.keyboard.press("Space");
	await expect(code(pg)).toContainText("revealable={false}");
});

test("los controles se alinean: el motivo de uno desactivado no mueve la etiqueta ni el campo de los de encima", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	const pg = await example(page, "/components/button/");
	await openAll(pg);
	// The label and the field of each control, relative to the inspector (which scrolls on its own)
	const places = () =>
		pg.locator("[data-playground-controls] [data-prop]").evaluateAll((els) => {
			const scroller = els[0]?.closest("[data-playground-controls]");
			const base = (scroller?.getBoundingClientRect().top ?? 0) - (scroller?.scrollTop ?? 0);
			return els.map((el) => {
				const label = el.querySelector("label");
				const field = el.querySelector("button[aria-haspopup], button[id$='-button'], input");
				return {
					prop: el.getAttribute("data-prop"),
					labelLeft: Math.round(label?.getBoundingClientRect().left ?? 0),
					fieldLeft: Math.round(field?.getBoundingClientRect().left ?? 0),
					label: Math.round((label?.getBoundingClientRect().top ?? 0) - base),
					field: Math.round((field?.getBoundingClientRect().top ?? 0) - base),
				};
			});
		});
	const before = await places();
	expect(before.length).toBeGreaterThan(3);
	// One column: all the labels start at the same edge
	expect(new Set(before.map((p) => p.labelLeft)).size).toBe(1);
	// Activating iconOnly disables `children` and the two side icons, and each one gets its reason below
	await choose(pg, "iconOnly", "Plus");
	await expect(pg.locator('[data-prop="iconLeading"]')).toContainText("No aplica");
	const after = await places();
	// The reason goes under its field: neither its label nor its field moves, and `children`, the first one, stays
	// where it was
	const at = (rows: typeof before, prop: string) => rows.find((r) => r.prop === prop);
	expect(at(after, "children")).toEqual(at(before, "children"));
	for (const prop of ["iconLeading", "iconTrailing"]) {
		const b = at(before, prop);
		const a = at(after, prop);
		expect((a?.field ?? 0) - (a?.label ?? 0), prop).toBe((b?.field ?? 0) - (b?.label ?? 0));
		expect(a?.labelLeft, prop).toBe(b?.labelLeft);
	}
});

test("el selector de icono ofrece todos los iconos y logos, y solo los carga al abrirse", async ({
	page,
}) => {
	const late: string[] = [];
	page.on("request", (r) => r.url().includes("playground-all-icons") && late.push(r.url()));
	const pg = await example(page, "/components/button/");
	await control(pg, "iconLeading");
	expect(late).toEqual([]);
	await choose(pg, "iconLeading", "Rocket01");
	expect(late.length).toBeGreaterThan(0);
	await expect(code(pg)).toContainText('import { Rocket01 } from "@untitledui/icons";');
	await choose(pg, "iconLeading", "SocialYoutubeLogo");
	await expect(code(pg)).toContainText('import { SocialYoutubeLogo } from "@jotis-me/assets/logos";');
	await expect(pg.locator("[data-playground-preview] button img")).toHaveCount(1);
});

test("PaginationDots: se pulsa en el ejemplo, y con fillMs avanza sola", async ({ page }) => {
	const pg = await example(page, "/components/pagination-dots/");
	const preview = pg.locator("[data-playground-preview]");
	const dot = (n: number) => preview.getByRole("button", { name: `Ir a la página ${n} de 5` });
	await dot(5).click();
	await expect(dot(5)).toHaveAttribute("aria-current", "true");
	await shortcut(pg, "Avanza sola");
	await dot(1).click();
	await expect(dot(2)).toHaveAttribute("aria-current", "true", { timeout: 8000 });
});

test("el campo de un icono se ve como los demás", async ({ page }) => {
	const pg = await example(page, "/components/input/");
	await control(pg, "iconLeading");
	const look = (el: Locator) =>
		el.evaluate((b) => {
			const word = [...b.querySelectorAll("span")].filter((s) => s.textContent === "Ninguno").at(-1);
			if (!word) return null;
			const { fontSize, fontWeight, color, paddingLeft } = getComputedStyle(word);
			const { backgroundColor, borderRadius } = getComputedStyle(b);
			const { width, height, x } = b.getBoundingClientRect();
			const start = word.getBoundingClientRect().x + Number.parseFloat(paddingLeft) - x;
			return { fontSize, fontWeight, color, start, backgroundColor, borderRadius, width, height };
		});
	const other = await look((await control(pg, "labelAside")).locator("button[aria-haspopup=listbox]"));
	expect(other).not.toBeNull();
	expect(await look(iconButton(pg, "iconLeading"))).toEqual(other);
});
