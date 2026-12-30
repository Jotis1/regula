// VerificationCodeInput in Chromium, Firefox and WebKit: moving between cells, pasting and autofill depend on how each
// browser delivers the keyboard, `paste` and `input` events.
import type { Page } from "@playwright/test";
import { expect, test } from "../fixtures";

const open = async (page: Page) => {
	await page.goto("/visual/verification-code-input/");
	// Really hydrated: Astro removes `ssr` from the island when it calls hydrateRoot, but React hydrates later, in
	// another task. Until React attaches its props to the <input>, typing in it does not go through onChange.
	await page.waitForFunction(() => {
		const cell = document.querySelector('fieldset input[autocomplete="one-time-code"]');
		return !!cell && window.islandReady(cell);
	});
	const group = page.getByRole("group", { name: "Código de verificación" });
	const cells = group.getByRole("textbox");
	const code = () => cells.evaluateAll((els) => els.map((e) => (e as HTMLInputElement).value).join(""));
	return { group, cells, code };
};

test("escribir avanza, Retroceso borra y retrocede, las flechas se mueven", async ({ page }) => {
	const { cells, code } = await open(page);
	await expect(cells).toHaveCount(6);
	await expect.poll(code).toBe("482");

	await cells.nth(3).click();
	await page.keyboard.type("91");
	await expect.poll(code).toBe("48291");
	await expect(cells.nth(5)).toBeFocused();

	await page.keyboard.press("Backspace"); // cell 6 empty: it deletes 5 and goes back to it
	await expect.poll(code).toBe("4829");
	await expect(cells.nth(4)).toBeFocused();

	await page.keyboard.press("ArrowLeft");
	await expect(cells.nth(3)).toBeFocused();
	await page.keyboard.type("x");
	await expect.poll(code).toBe("4829");
});

test("pegar el código entero rellena todas las casillas y enfoca la última", async ({ page }) => {
	const { cells, code } = await open(page);
	// A real paste: it is copied with the keyboard from a helper field and pasted with the keyboard. A `paste` event
	// created by a script does not work in Firefox, which does not let its `clipboardData` be read.
	await page.evaluate(() => {
		const source = document.createElement("input");
		source.id = "fuente-portapapeles";
		source.value = "135790";
		document.body.append(source);
	});
	// The three browsers run at the same time and can share the clipboard of the system: if another one copies between
	// our Ctrl+C and our Ctrl+V, the pair is repeated. Pasting in the first cell overwrites all six.
	await expect(async () => {
		await page.locator("#fuente-portapapeles").selectText();
		await page.keyboard.press("ControlOrMeta+C");
		await cells.nth(0).focus();
		await page.keyboard.press("ControlOrMeta+V");
		await expect.poll(code, { timeout: 2_000 }).toBe("135790");
	}).toPass({ timeout: 10_000 });
	await expect(cells.nth(5)).toBeFocused();
});

test("el autocompletado del código en la primera casilla se reparte", async ({ page }) => {
	const { cells, code } = await open(page);
	await cells.nth(0).fill("246810");
	await expect.poll(code).toBe("246810");
	await expect(cells.nth(0)).toHaveAttribute("autocomplete", "one-time-code");
});
