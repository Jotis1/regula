// JavaScript only for what is used (docs-site, «JavaScript solo de lo que se usa»): the page of a component downloads
// the code of its interactive example and not that of heavy components that it does not use. Class fragments unique to
// each one are searched for in all the JavaScript that the page downloads, including that of the dynamic imports.
import type { Page } from "@playwright/test";
import { expect, hydrated, test } from "./fixtures";

const MARKERS: Record<string, string> = {
	ColorPicker: "h-70 w-full cursor-crosshair touch-none",
	Carousel: "touch-pan-y overflow-hidden",
	StreamScene: "inset-[0_0_128px_0]",
	CalendarView: "flex size-full min-w-0 cursor-pointer flex-col items-start",
};

/** All the JavaScript that a page downloads, with its content, once it has loaded and its islands are hydrated. */
async function scripts(page: Page, path: string): Promise<string> {
	const bodies: Promise<string>[] = [];
	page.on("response", (r) => {
		if (r.url().endsWith(".js")) bodies.push(r.text().catch(() => ""));
	});
	await page.goto(path, { waitUntil: "networkidle" });
	// The interactive example or, in the components that do not have it yet, their variants
	const example = page
		.locator("section[aria-labelledby=ejemplo], section[aria-labelledby=variantes]")
		.first();
	await example.scrollIntoViewIfNeeded();
	await hydrated(example.locator("astro-island").first());
	await page.waitForLoadState("networkidle");
	return (await Promise.all(bodies)).join("\n");
}

for (const [path, absent] of [
	["/components/button/", ["ColorPicker", "Carousel", "StreamScene", "CalendarView"]],
	["/components/badge/", ["ColorPicker", "Carousel", "StreamScene", "CalendarView"]],
	["/components/input/", ["ColorPicker", "Carousel", "StreamScene"]],
] as const)
	test(`${path} no descarga ${absent.join(", ")}`, async ({ page }) => {
		const js = await scripts(page, path);
		for (const name of absent) expect(js.includes(MARKERS[name] as string), name).toBe(false);
	});

test("los marcadores existen: la página de ColorPicker sí descarga el suyo", async ({ page }) => {
	const js = await scripts(page, "/components/color-picker/");
	expect(js.includes(MARKERS.ColorPicker as string)).toBe(true);
});
