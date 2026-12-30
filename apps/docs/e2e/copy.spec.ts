// Copy with a notice (component-library, «Copiar con aviso junto a lo pulsado»): the «Copiado» bubble of the package
// appears over the pressed button, both in static HTML (the token tables) and inside an island (the icon gallery).
import type { Locator, Page } from "@playwright/test";
import { clipboard, expect, hydrated as islandReady, test } from "./fixtures";

/** The bubble is a `client:idle` island: until it hydrates, a click on a `data-copy` copies nothing. */
async function hydrated(page: Page) {
	// The island of the page (Base, `CopyTooltipIsland`): a page can have more CopyTooltip inside other islands
	await islandReady(page.locator("astro-island[component-url*=CopyTooltipIsland]"));
}

const tooltip = (page: Page) => page.locator("[data-copy-tooltip]");

/** Presses the button, already in the middle of the window (scroll before: scrolling after removes the bubble). */
async function copyFrom(button: Locator) {
	await button.evaluate((el) => el.scrollIntoView({ block: "center" }));
	await button.click();
}

/** The bubble is centered over the button, 10px away, and with its arrow pointing at it. */
async function expectAbove(page: Page, button: Locator) {
	const bubble = await tooltip(page).locator("> span").boundingBox();
	const target = await button.boundingBox();
	expect(bubble).not.toBeNull();
	expect(target).not.toBeNull();
	if (!bubble || !target) return;
	expect(Math.abs(bubble.x + bubble.width / 2 - (target.x + target.width / 2))).toBeLessThanOrEqual(2);
	expect(Math.abs(target.y - (bubble.y + bubble.height) - 10)).toBeLessThanOrEqual(3);
}

for (const scheme of ["light", "dark"] as const) {
	test(`${scheme}: en una tabla de tokens (HTML estático) la burbuja sale sobre el botón pulsado`, async ({
		page,
		context,
	}) => {
		await context.grantPermissions(["clipboard-read", "clipboard-write"]);
		await page.emulateMedia({ colorScheme: scheme });
		await page.goto("/standards/color/");
		await hydrated(page);
		// The explorer opens on Texto; the button of `TokenSwatch` is named after its utility
		const button = page.getByRole("button", { name: "text-primary", exact: true });
		await copyFrom(button);
		await expect(tooltip(page)).toHaveText("Copiado");
		await expectAbove(page, button);
		await expect.poll(() => clipboard(page)).toBe("text-primary");
		// It goes away on its own
		await expect(tooltip(page)).toHaveText("", { timeout: 4000 });
	});

	test(`${scheme}: en la galería de iconos (una isla) la burbuja sale sobre el botón pulsado`, async ({
		page,
		context,
	}) => {
		await context.grantPermissions(["clipboard-read", "clipboard-write"]);
		await page.emulateMedia({ colorScheme: scheme });
		await page.setViewportSize({ width: 1440, height: 900 });
		await page.goto("/icons/");
		await islandReady(page.locator("astro-island").filter({ has: page.locator("#icon-search") }));
		await hydrated(page);
		// The gallery shows the first icons: «calendar» is searched for
		await page.getByLabel("Buscar icono").fill("calendar");
		await page.locator('[data-item="Calendar"] button').click();
		const button = page.getByRole("button", { name: "Copiar nombre" });
		await copyFrom(button);
		await expect(tooltip(page)).toHaveText("Copiado");
		await expectAbove(page, button);
		await expect.poll(() => clipboard(page)).toBe("Calendar");
	});
}

test("un valor largo no ensancha la burbuja: sigue diciendo solo «Copiado»", async ({ page, context }) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.goto("/standards/color/");
	await hydrated(page);
	// It measures with a short token and with the longest copied text of the table: the bubble measures the same
	// The utility of each token is a button of `TokenSwatch`, which copies its own text
	const buttons = page.locator("table:visible button");
	const lengths = await buttons.evaluateAll((els) => els.map((e) => (e.textContent ?? "").length));
	const shortest = lengths.indexOf(Math.min(...lengths));
	const longest = lengths.indexOf(Math.max(...lengths));
	expect(lengths[longest]).toBeGreaterThan((lengths[shortest] ?? 0) + 5);
	const width = async (i: number) => {
		await copyFrom(buttons.nth(i));
		await expect(tooltip(page)).toHaveText("Copiado");
		return (await tooltip(page).locator("> span").boundingBox())?.width;
	};
	const short = await width(shortest);
	await expect(tooltip(page)).toHaveText("", { timeout: 4000 });
	const long = await width(longest);
	expect(long).toBe(short);
});

test("la página de CopyTooltip: useCopy desde una isla y, con dos CopyTooltip montados, una sola burbuja", async ({
	page,
	context,
}) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.goto("/components/copy-tooltip/");
	// The island of the interactive example (with its button and its CopyTooltip) and the one of the page have to be
	// hydrated
	const example = page.locator("section[aria-labelledby=ejemplo]");
	await example.scrollIntoViewIfNeeded();
	await islandReady(example.locator("astro-island").first());
	await hydrated(page);
	// The one of the page (Base) and the one of the example are mounted at the same time
	await expect(page.locator("[data-copy-tooltip]")).toHaveCount(2);
	const button = example.getByRole("button", { name: "Copiar instalación" });
	await copyFrom(button);
	await expect(page.locator("[data-copy-tooltip]:not(:empty)")).toHaveCount(1);
	await expect(page.locator("[data-copy-tooltip]:not(:empty)")).toHaveText("Copiado");
	await expect.poll(() => clipboard(page)).toBe("bun add @jotis-me/react");
});

test("copiar falla: un aviso de error dice qué ha pasado y cómo seguir, y no se cierra solo", async ({
	page,
}) => {
	// The clock is the one of the test: the time in which a bubble would have gone away passes without waiting for it
	await page.clock.install();
	// The browser does not allow the use of the clipboard
	await page.addInitScript(() => {
		Object.defineProperty(navigator, "clipboard", {
			configurable: true,
			value: { writeText: () => Promise.reject(new Error("denegado")) },
		});
	});
	await page.goto("/start/install/");
	await hydrated(page);
	// The button belongs to another island (the code block, `client:visible`): if it is not hydrated, the click is lost
	const button = page.getByRole("button", { name: "Copiar" }).first();
	await expect.poll(() => button.evaluate((el) => window.islandReady(el))).toBe(true);
	await button.click();
	const alert = page.getByRole("alert");
	await expect(alert).toContainText("No se ha podido copiar");
	await expect(alert).toContainText("Selecciona el texto y cópialo a mano.");
	// Without the usual bubble, and it is still there after the time in which a bubble would have gone away
	await expect(tooltip(page)).toHaveText("");
	await page.clock.runFor(7000);
	await expect(alert).toBeVisible();
	// It goes away when it is closed
	await alert.getByRole("button").click();
	await expect(alert).toHaveCount(0);
});

test("around an Input with a label, the bubble goes over the box of the field", async ({ page, context }) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.goto("/components/input/");
	await hydrated(page);
	const block = page.locator("[data-import]");
	await copyFrom(block.getByRole("button", { name: "Copiar" }));
	await expect(tooltip(page)).toHaveText("Copiado");
	await expectAbove(page, block.locator("[data-field-box]"));
});
