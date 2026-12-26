// The interactive example leaves the button to itself: passing `selected` from the inspector once froze it off.
import { expect, test } from "./fixtures";

test("ToggleButton: a click in the interactive example turns it on, and another turns it off", async ({
	page,
}) => {
	await page.goto("/components/toggle-button/");
	const button = page
		.locator("[data-playground]")
		.first()
		.getByRole("button", { name: "Favorito", exact: true });
	await page.waitForFunction((el) => window.islandReady(el), await button.elementHandle());
	await expect(button).toHaveAttribute("aria-pressed", "false");
	await button.click();
	await expect(button).toHaveAttribute("aria-pressed", "true");
	await button.click();
	await expect(button).toHaveAttribute("aria-pressed", "false");
});
