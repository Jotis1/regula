// Lists the controls of the interactive examples that change nothing of what is seen (change examples-that-help):
//   bun run scripts/find-unseen-controls.ts [Component...]
// With the site built. It moves each control through its values and compares the canvas with the one of the start. What it
// lists is to be looked at by a person: some props are only seen next to another one, and others when the component is used.
import { chromium, type Locator, type Page } from "@playwright/test";
import { slugOf } from "../src/features/visual/registry.ts";
import { catalogComponents } from "../src/lib/catalog.ts";
import { BASE, startPreview } from "./preview.ts";

const WORKERS = 6;
const names = process.argv.slice(2).length ? process.argv.slice(2) : catalogComponents();

/** Moves a control to its next value; false when there are no more. */
async function next(page: Page, control: Locator, turn: number): Promise<boolean> {
	const kind = await control.getAttribute("data-pg-control");
	// A number at its limit has one of its two buttons disabled, and can still change
	const off = kind === "number" ? "input:disabled" : ":is(button, input):disabled";
	if (await control.locator(off).count()) return false;
	if (kind === "toggle") {
		if (turn) return false;
		await control.locator("label, button, input").first().click();
		return true;
	}
	if (kind === "text" || kind === "number") {
		if (turn) return false;
		const input = control.locator("input").first();
		const value = Number((await input.inputValue()).replace(",", "."));
		await input.fill(
			kind === "text" ? "Otro texto" : String(value > 1 ? Math.ceil(value / 2) : value + 1),
		);
		await input.blur();
		return true;
	}
	if (kind === "icon") {
		if (turn) return false;
		await control.locator('button[id$="-button"]').click();
		const panel = page.getByRole("dialog", { name: "Elegir un icono" });
		await panel.getByRole("textbox").fill("Anchor");
		await panel.getByRole("button", { name: "Anchor", exact: true }).click();
		return true;
	}
	await control.locator('button:not([aria-label^="Restablecer"])').click();
	const options = page.getByRole("listbox").last().getByRole("option");
	await options.first().waitFor();
	if (turn >= (await options.count())) {
		await page.keyboard.press("Escape");
		return false;
	}
	await options.nth(turn).click();
	return true;
}

const stop = await startPreview();
const browser = await chromium.launch();
const queue = [...names];

async function work() {
	const page = await browser.newPage({ viewport: { width: 1440, height: 1400 }, reducedMotion: "reduce" });
	page.setDefaultTimeout(4000);
	for (let name = queue.shift(); name; name = queue.shift()) {
		const unseen: string[] = [];
		await page.goto(`${BASE}/components/${slugOf(name)}/`);
		const pg = page.locator("[data-playground]");
		await pg.evaluate((e) => e.scrollIntoView({ block: "start", behavior: "instant" }));
		await pg.locator("[data-prop]").first().waitFor({ state: "attached" });
		await page.waitForLoadState("networkidle");
		const closed = pg.locator("[data-playground-controls] details:not([open]) > summary");
		while (await closed.count()) await closed.first().click();
		const canvas = pg.locator("[data-playground-preview]");
		const start = await canvas.screenshot({ animations: "disabled" });
		for (const control of await pg.locator("[data-prop]").all()) {
			const prop = await control.getAttribute("data-prop");
			let seen = false;
			try {
				for (let turn = 0; !seen && turn < 12 && (await next(page, control, turn)); turn++) {
					// A number is taken when its field loses the focus, and the canvas changes just after
					await page.waitForTimeout(100);
					seen = !(await canvas.screenshot({ animations: "disabled" })).equals(start);
				}
				if (!seen) unseen.push(`${prop}`);
			} catch (error) {
				unseen.push(`${prop} (?: ${String(error).split("\n")[0]?.slice(0, 60)})`);
				await page.keyboard.press("Escape");
			}
			const reset = pg.getByRole("button", { name: "Restablecer todo" });
			if (await reset.isEnabled()) await reset.click();
		}
		console.log(`${name}: ${unseen.join(", ") || "all seen"}`);
	}
	await page.close();
}
await Promise.all(Array.from({ length: WORKERS }, work));
await browser.close();
stop();
