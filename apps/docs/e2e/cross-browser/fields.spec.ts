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
	await expect(field).toHaveAccessibleDescription(/^obligatorio \S/);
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
	await expect(shift).toHaveAccessibleDescription(/^obligatorio \S/);
	await shift.click();
	await page.getByRole("option", { name: "Cena" }).click();
	await expect(shift).toHaveAccessibleDescription("obligatorio");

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

	await expect(shift).toHaveAccessibleDescription("obligatorio No hay sitio");
	for (const field of [area, people]) await expect(field).toHaveAccessibleDescription("No hay sitio");
	await send.click();
	await expect(form.locator("output")).toHaveText("Reservado 2");
});

test.describe("fields as they are used", () => {
	const LONG = "Departamento de Administración y Recursos Humanos";
	test.beforeEach(async ({ page }) => {
		await page.getByRole("button", { name: "Abrir el alta" }).click();
	});

	test("what is seen is what is sent, also after emptying the form", async ({ page }) => {
		const form = page.getByRole("form", { name: "Alta" });
		const first = `sala=Dos&zona=Sur&area=${LONG}&dep=${LONG}&aviso=${LONG}`;
		const send = async () => {
			await form.getByRole("button", { name: "Apuntarse" }).click();
			return expect(form.locator("output"));
		};
		// RadioGroup has no name: nothing of it is sent
		await (await send()).toHaveText(first);
		await form.getByRole("button", { name: "Vaciar" }).click();
		await (await send()).toHaveText(first);

		await form.getByRole("button", { name: /Sala/ }).click();
		await page.getByRole("option", { name: "Uno" }).click();
		await form.getByRole("button", { name: `Quitar ${LONG}` }).click();
		await page.keyboard.type("uno");
		await (await send()).toHaveText(`sala=Uno&zona=Sur&area=${LONG}&dep=${LONG}&aviso=uno`);
		await form.getByRole("button", { name: "Vaciar" }).click();
		await expect(form.getByRole("button", { name: /Sala/ })).toHaveText("Dos");
		await (await send()).toHaveText(first);
	});

	test("erasing the text of a Select with search does not forget its option", async ({ page }) => {
		const zone = page.getByRole("combobox", { name: "Zona" });
		await zone.fill("");
		await page.keyboard.press("Tab");
		await expect(zone).toHaveValue("Sur");
	});

	test("the question about the email does not take the click from the button under it", async ({
		page,
	}) => {
		const form = page.getByRole("form", { name: "Alta" });
		await form.getByRole("combobox", { name: "Correo" }).fill("ana@gmai.com");
		await page.keyboard.press("Escape");
		const send = form.getByRole("button", { name: "Apuntarse" });
		await send.scrollIntoViewIfNeeded();
		const { x, y, width, height } = (await send.boundingBox()) as {
			x: number;
			y: number;
			width: number;
			height: number;
		};
		await page.mouse.click(x + width / 2, y + height / 2);
		await expect(form.locator("output")).toContainText("sala=Dos");
		await expect(form.getByRole("button", { name: /Querías decir/ })).toBeVisible();
	});

	test("a wrong code is tried again without touching anything else", async ({ page }) => {
		const boxes = page.getByRole("group", { name: "Clave" }).getByRole("textbox");
		await boxes.first().focus();
		await page.keyboard.type("111111");
		await expect(boxes.first()).toBeFocused();
		await page.keyboard.type("482913");
		for (const [i, digit] of [..."482913"].entries()) await expect(boxes.nth(i)).toHaveValue(digit);
		// Over it, starting with the same digit
		await boxes.first().focus();
		await page.keyboard.type("471");
		for (const [i, digit] of [..."471913"].entries()) await expect(boxes.nth(i)).toHaveValue(digit);
	});

	test("long texts are cut inside the field, and there is room to write", async ({ page }) => {
		await page.setViewportSize({ width: 320, height: 800 });
		const form = page.getByRole("form", { name: "Alta" });
		const out = await form.evaluate((el) => {
			const edge = el.getBoundingClientRect().right;
			return [...el.querySelectorAll("button, li, input:not([type=hidden])")]
				.filter((e) => e.getBoundingClientRect().right > edge + 1)
				.map((e) => e.outerHTML.slice(0, 120));
		});
		expect(out).toEqual([]);
		const field = await form.getByRole("textbox", { name: "Extensión" }).boundingBox();
		expect(field?.width).toBeGreaterThan(60);
		const remove = form.getByRole("button", { name: `Quitar ${LONG}` });
		await remove.scrollIntoViewIfNeeded();
		await expect(remove).toBeInViewport({ ratio: 1 });
	});

	test("a price written with a dot keeps its cents, and the wheel does not change it", async ({ page }) => {
		const price = page.getByRole("textbox", { name: "Precio" });
		await price.scrollIntoViewIfNeeded();
		await price.click();
		await page.keyboard.type("12.50");
		await page.keyboard.press("Enter");
		await expect(price).toHaveValue("12,50\u00a0€");
		await price.hover();
		const top = () => page.evaluate(() => scrollY);
		const before = await top();
		await page.mouse.wheel(0, -100);
		// The page moves, and not the number
		await expect.poll(top).toBeLessThan(before);
		await expect(price).toHaveValue("12,50\u00a0€");
	});
});
