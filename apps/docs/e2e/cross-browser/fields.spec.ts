// The form fields in the three browsers: correcting in the middle, the comma of a phone and an empty required field.
import { expect, hydrated, test } from "../fixtures";

test.beforeEach(async ({ page }) => {
	await page.goto("/visual/fields-test/");
	await hydrated(page.locator("astro-island"));
});

test("a digit of the code is corrected without moving the others", async ({ page }) => {
	const boxes = page.getByRole("group", { name: "Código" }).getByRole("textbox");
	await boxes.nth(1).focus();
	await page.keyboard.press("Backspace");
	await expect(boxes.nth(1)).toHaveValue("");
	await expect(boxes.nth(2)).toHaveValue("3");
	await page.keyboard.type("9");
	for (const [i, digit] of [..."193456"].entries()) await expect(boxes.nth(i)).toHaveValue(digit);
});

test("a digit of the card is corrected with the caret in its place", async ({ page }) => {
	const card = page.getByRole("textbox", { name: "Tarjeta" });
	const caret = () => card.evaluate((el: HTMLInputElement) => el.selectionStart);
	await card.focus();
	await card.evaluate((el: HTMLInputElement) => el.setSelectionRange(2, 2));
	await page.keyboard.press("Backspace");
	await expect(card).toHaveValue("4112 2223 3334 444");
	expect(await caret()).toBe(1);
	await page.keyboard.type("5");
	await expect(card).toHaveValue("4511 2222 3333 4444");
	expect(await caret()).toBe(2);
	// At the end, the caret goes with the text
	await card.fill("");
	await page.keyboard.type("41112");
	await expect(card).toHaveValue("4111 2");
	expect(await caret()).toBe(6);
});

test("a comma that arrives as text makes the tag", async ({ page }) => {
	const tags = page.getByRole("textbox", { name: "Temas" });
	await tags.focus();
	await page.keyboard.insertText("uno");
	await page.keyboard.insertText(",");
	await expect(page.getByRole("button", { name: "Quitar uno" })).toBeVisible();
	await expect(tags).toHaveValue("");
});

test("an empty required MultiSelect stops the form, takes the focus and says why", async ({ page }) => {
	const field = page.getByRole("button", { name: /^Equipo/ });
	await page.getByRole("button", { name: "Enviar" }).click();
	await expect(field).toBeFocused();
	await expect(field).toHaveAccessibleDescription(/\S/);
	await expect(page.locator("output")).toHaveText("Enviado 0");

	await page.keyboard.press("Enter");
	await page.getByRole("option", { name: "Ford" }).click();
	await page.keyboard.press("Escape");
	await expect(field).toHaveAccessibleName("Equipo 1 elegido");
	await page.getByRole("button", { name: "Enviar" }).click();
	await expect(page.locator("output")).toHaveText("Enviado 1");
});
