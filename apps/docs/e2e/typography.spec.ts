import { expect, test } from "@playwright/test";

const sample = "[data-prose-sample]";

test.beforeEach(async ({ page }) => {
	await page.goto("/start/typography/");
});

test("the guide shows the scale and a Markdown with its result", async ({ page }) => {
	await expect(page.locator("[data-type-scale] > li")).toHaveCount(13);
	await expect(page.locator(sample).getByRole("heading", { name: "Cómo cerramos octubre" })).toHaveCSS(
		"font-size",
		"24px",
	);
	await expect(page.locator(sample).getByRole("table")).toBeVisible();
});

test("a class on a tag wins, and not-prose leaves what it holds alone", async ({ page }) => {
	const seen = await page.locator(sample).evaluate((box) => {
		box.insertAdjacentHTML(
			"beforeend",
			'<h2 class="mt-14">Otro</h2><div class="not-prose"><ul><li>Uno</li></ul></div>',
		);
		const list = box.querySelector(".not-prose ul") as Element;
		return [
			getComputedStyle([...box.querySelectorAll("h2")].at(-1) as Element).marginTop,
			getComputedStyle(list).listStyleType,
			getComputedStyle(list).paddingLeft,
		];
	});
	expect(seen).toEqual(["56px", "none", "0px"]);
});
