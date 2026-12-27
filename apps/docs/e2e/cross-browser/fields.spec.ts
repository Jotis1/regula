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

test("the handle of the Slider says its value as it is written", async ({ page }) => {
	const slider = page.getByRole("slider", { name: "Volumen" });
	await expect(slider).toHaveAttribute("aria-valuetext", "50 %");
	await slider.focus();
	await page.keyboard.press("ArrowRight");
	await expect(slider).toHaveAttribute("aria-valuetext", "51 %");
});

test("an empty required field stops the form, takes the focus and says why", async ({ page }) => {
	const field = page.getByRole("button", { name: /^Equipo/ });
	await page.getByRole("button", { name: "Enviar" }).click();
	await expect(field).toBeFocused();
	await expect(field).toHaveAccessibleDescription(/\S/);
	await expect(page.getByText(/^Enviado/)).toHaveText("Enviado 0");

	await page.keyboard.press("Enter");
	await page.getByRole("option", { name: "Ford" }).click();
	await page.keyboard.press("Escape");
	await expect(field).toHaveAccessibleName("Equipo 1 elegido");

	// Then the RadioGroup, which is still empty
	const group = page.getByRole("radiogroup", { name: "Turno" });
	await page.getByRole("button", { name: "Enviar" }).click();
	await expect(group.getByRole("radio", { name: "Mañana" })).toBeFocused();
	await expect(group).toHaveAccessibleDescription(/\S/);
	await expect(page.getByText(/^Enviado/)).toHaveText("Enviado 0");
	await group.getByText("Tarde").click();
	await expect(group).toHaveAccessibleDescription("");
	await page.getByRole("button", { name: "Enviar" }).click();
	await expect(page.getByText(/^Enviado/)).toHaveText("Enviado 1");
});

test("Select, Autocomplete and NumberInput say what is missing, and an error does not stop the form", async ({
	page,
}) => {
	const form = page.getByRole("form", { name: "Reserva" });
	const send = form.getByRole("button", { name: "Reservar" });
	const shift = form.getByRole("button", { name: /Turno/ });
	const area = form.getByRole("combobox", { name: "Barrio" });
	const people = form.getByRole("textbox", { name: "Personas" });

	await send.click();
	await expect(shift).toBeFocused();
	await expect(shift).toHaveAccessibleDescription(/\S/);
	await shift.click();
	await page.getByRole("option", { name: "Cena" }).click();
	await expect(shift).toHaveAccessibleDescription("");

	await send.click();
	await expect(area).toBeFocused();
	await expect(area).toHaveAccessibleDescription(/\S/);
	await area.fill("Sur");
	await expect(area).toHaveAccessibleDescription("");

	await send.click();
	await expect(people).toBeFocused();
	await expect(people).toHaveAccessibleDescription(/\S/);
	await people.fill("4");
	await send.click();
	await expect(form.locator("output")).toHaveText("Reservado 1");

	for (const field of [shift, area, people])
		await expect(field).toHaveAccessibleDescription("No hay sitio");
	await send.click();
	await expect(form.locator("output")).toHaveText("Reservado 2");
});
