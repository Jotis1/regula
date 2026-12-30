// ProgressSteps with `onChange` (change add-stream-scene-width): the visible text of each button is its name, so axe
// does not flag `label-content-name-mismatch` (WCAG 2.5.3). It is an experimental axe rule: it has to be requested by
// name.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";

test("the description of a clickable step is right under its title, and the whole mark can be clicked", async ({
	page,
}) => {
	await page.goto("/visual/progress-steps-nav/");
	const lists = page.locator("ol:has([id*='-d'])");
	const gaps = await lists.evaluateAll((all) =>
		all.flatMap((ol) =>
			[...ol.querySelectorAll("button[aria-describedby]")].map((button) => {
				const at = (attribute: string) =>
					document.getElementById(button.getAttribute(attribute) ?? "")?.getBoundingClientRect();
				return Math.round((at("aria-describedby")?.top ?? 99) - (at("aria-labelledby")?.bottom ?? 0));
			}),
		),
	);
	expect(gaps.length).toBeGreaterThan(5);
	expect(new Set(gaps)).toEqual(new Set([0]));

	// The lower edge of the mark, next to the description, is still the button
	const vertical = page.locator("ol.flex-col:has([id*='-d']) button").first();
	const mark = vertical.locator("span > span").first();
	await mark.scrollIntoViewIfNeeded();
	expect(
		await mark.evaluate((el) => {
			const box = el.getBoundingClientRect();
			return !!document
				.elementFromPoint(box.x + box.width / 2, box.bottom - 2)
				?.closest("button[aria-describedby]");
		}),
	).toBe(true);
});

test("ProgressSteps navegable: la descripción va fuera del botón y axe no marca label-content-name-mismatch", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto("/visual/progress-steps-nav/");
	await expect(page.getByRole("button", { name: "Tus datos" }).first()).toBeVisible();
	const { violations, passes } = await new AxeBuilder({ page })
		.withRules(["label-content-name-mismatch"])
		.analyze();
	expect(violations.flatMap((v) => v.nodes.map((n) => n.html))).toEqual([]);
	// The rule has really been evaluated on the buttons
	expect(passes.flatMap((p) => p.nodes).length).toBeGreaterThan(0);
	// The description is the accessible description of the button, without becoming part of its name
	await expect(
		page.getByRole("button", { name: "Tus datos", exact: true }).first(),
	).toHaveAccessibleDescription("Nombre y correo");
});
