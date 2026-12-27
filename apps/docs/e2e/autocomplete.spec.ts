// Autocomplete in a real browser: `type="email"` has its own rules for the caret and the value, which jsdom skips.
import { expect, test } from "./fixtures";

const field = async (page: import("@playwright/test").Page, name: string) => {
	await page.goto("/visual/autocomplete/");
	const input = page.getByRole("combobox", { name }).first();
	await page.waitForFunction((el) => window.islandReady(el), await input.elementHandle());
	return input;
};

test("completes the email domain with the keyboard", async ({ page }) => {
	const input = await field(page, "Correo");
	await input.click();
	await page.keyboard.type("arthur@gm");
	await expect(page.getByRole("option", { name: "arthur@gmail.com" })).toBeVisible();
	await page.keyboard.press("ArrowDown");
	await page.keyboard.press("Enter");
	await expect(input).toHaveValue("arthur@gmail.com");
	await expect(page.getByRole("listbox")).toHaveCount(0);
});

test("asks about a domain that looks mistyped and changes it only when told to", async ({ page }) => {
	const input = await field(page, "Correo");
	await input.click();
	await page.keyboard.type("arthur@gmai.com");
	await page.keyboard.press("Tab");
	const fix = page.getByRole("button", { name: /arthur@gmail\.com/ });
	await expect(fix).toBeVisible();
	await expect(input).toHaveValue("arthur@gmai.com");
	await expect(input).not.toHaveAttribute("aria-invalid", "true");
	await fix.click();
	await expect(input).toHaveValue("arthur@gmail.com");
	await expect(fix).toHaveCount(0);
});

test("keeps a value that is not in the list", async ({ page }) => {
	const input = await field(page, "Ciudad");
	await input.click();
	await page.keyboard.type("malaga");
	await expect(page.getByRole("option", { name: "Málaga" })).toBeVisible();
	await input.fill("Cuenca");
	await page.keyboard.press("Tab");
	await expect(input).toHaveValue("Cuenca");
});
