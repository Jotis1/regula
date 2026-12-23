// Marking a choice must not move the page: in a plain block, the line keeps its height and the control its place
// (component-library, «Marcar una opción no mueve la página»).
import type { Locator } from "@playwright/test";
import { expect, test } from "./fixtures";

/** Height of a plain block and place of the control in it, for a copy of the label that React does not control. */
const measure = (label: Locator, checked: boolean) =>
	label.evaluate((el, on) => {
		const block = document.createElement("div");
		block.append(el.cloneNode(true));
		document.body.append(block);
		const copy = block.firstElementChild as HTMLElement;
		(copy.querySelector("input") as HTMLInputElement).checked = on;
		const [outer, inner] = [block.getBoundingClientRect(), copy.getBoundingClientRect()];
		block.remove();
		return { height: outer.height, top: inner.top - outer.top };
	}, checked);

for (const [name, type] of [
	["checkbox", "checkbox"],
	["radio", "radio"],
	["tag", "checkbox"],
] as const)
	test(`${name}: marking it does not move the line it is in`, async ({ page }) => {
		await page.goto(`/components/${name}/`);
		const label = page.locator(`main label:has(input[type=${type}])`).first();
		expect(await measure(label, true)).toEqual(await measure(label, false));
	});

test("table: selecting every row does not move them", async ({ page }) => {
	await page.goto("/visual/table/");
	const table = page.locator("table:has(input[type=checkbox])").first();
	const [off, on] = await table.evaluate((el) => {
		const copy = el.cloneNode(true) as HTMLTableElement;
		document.body.append(copy);
		const boxes = [...copy.querySelectorAll<HTMLInputElement>("input[type=checkbox]")];
		return [false, true].map((checked) => {
			for (const box of boxes) box.checked = checked;
			const top = copy.getBoundingClientRect().top;
			return [...copy.rows, ...boxes.map((b) => b.closest("label") as HTMLElement)].map(
				(e) => e.getBoundingClientRect().top - top,
			);
		});
	});
	expect(on).toEqual(off);
});

test("checkbox: a partial selection takes the same place as an empty one", async ({ page }) => {
	await page.goto("/visual/checkbox/");
	const label = (text: string) => page.locator("label", { hasText: text }).first();
	expect(await measure(label("Selección parcial"), false)).toEqual(
		await measure(label("Deshabilitado"), false),
	);
});
