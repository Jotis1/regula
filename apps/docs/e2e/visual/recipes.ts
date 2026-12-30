// The capture of the screen of a recipe, the same for the approved ones and for the comparison.
import type { Browser } from "@playwright/test";
import { recipes } from "../../src/nav";
import { VIEWPORT_WIDTH } from "./compare";

/** By the name of its approved capture: `recipe-dashboard` is the screen of `/recipes/dashboard/`. */
export const RECIPES = recipes.items.map((r) => `recipe-${r.href.split("/")[2]}`);

export async function captureRecipe(browser: Browser, base: string, name: string, theme: "light" | "dark") {
	const page = await browser.newPage({
		viewport: { width: VIEWPORT_WIDTH, height: 1000 },
		colorScheme: theme,
		reducedMotion: "reduce",
	});
	await page.goto(new URL(`/recipes/${name.replace("recipe-", "")}/`, base).href);
	await page.evaluate(() => document.fonts.ready);
	const screen = page.locator("[data-recipe-screen]");
	await screen.evaluate((el) => Promise.all([...el.querySelectorAll("img")].map((img) => img.decode())));
	const shot = await screen.screenshot({ animations: "disabled", caret: "hide" });
	await page.close();
	return shot;
}
