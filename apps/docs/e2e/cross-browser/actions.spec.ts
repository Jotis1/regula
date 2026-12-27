// The buttons in the three browsers: the focus while loading, the ones that are off and a group in a narrow box.
import { expect, hydrated, test } from "../fixtures";

test.beforeEach(async ({ page }) => {
	await page.goto("/visual/actions-test/");
	await hydrated(page.locator("astro-island"));
});

test("Button keeps the focus while it loads, and the form is not sent twice", async ({ page }) => {
	const save = page.getByRole("button", { name: "Guardar" });
	const google = page.getByRole("button", { name: "Entrar con Google" });
	const width = (await google.boundingBox())?.width;
	await save.focus();
	await page.keyboard.press("Enter");
	await expect(save).toHaveAttribute("aria-busy", "true");
	await expect(save).toBeFocused();
	expect((await google.boundingBox())?.width).toBeCloseTo(width ?? 0, 0);

	await page.keyboard.press("Enter");
	await page.getByRole("textbox", { name: "Concepto" }).press("Enter");
	await expect(page.locator("output")).toHaveText("Enviado 1");

	await save.focus();
	await page.getByRole("button", { name: "Terminar" }).dispatchEvent("click");
	await expect(save).not.toHaveAttribute("aria-busy");
	await expect(save).toBeFocused();
});

test("what is off does not react to the mouse, and the black SocialButton does", async ({ page }) => {
	// Without transitions, the colour is the final one from the first frame
	await page.emulateMedia({ reducedMotion: "reduce" });
	const look = (name: string) =>
		page
			.getByText(name, { exact: true })
			.or(page.getByRole("button", { name, exact: true }))
			.last();
	const background = async (name: string, over: boolean) => {
		const box = await look(name).boundingBox();
		await page.mouse.move(
			over && box ? box.x + box.width / 2 : 0,
			over && box ? box.y + box.height / 2 : 0,
		);
		return look(name).evaluate(async (el) => {
			const button = el.closest("a, button") as Element;
			await Promise.all(button.getAnimations().map((a) => a.finished.catch(() => {})));
			return getComputedStyle(button).backgroundColor;
		});
	};
	for (const name of ["Enlace desactivado", "Cerrar"])
		expect(await background(name, true), name).toBe(await background(name, false));
	expect(await background("Entrar con Apple", true)).not.toBe(await background("Entrar con Apple", false));
});

test("ButtonGroup scrolls inside a narrow box, with its texts on one line", async ({ page, browserName }) => {
	const box = page.locator("[data-narrow]");
	const group = box.getByRole("group", { name: "Periodo" });
	expect((await group.boundingBox())?.width).toBeLessThanOrEqual(260);
	const heights = await group
		.getByRole("button")
		.evaluateAll((all) => all.map((el) => el.scrollHeight <= el.clientHeight));
	expect(heights).not.toContain(false);

	const last = group.getByRole("button", { name: "Hoy" });
	await group.getByRole("button", { name: "24 horas" }).focus();
	// Safari skips the buttons with Tab, unless the person asks for it: Alt+Tab goes through all
	await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
	await expect(last).toBeFocused();
	await expect
		.poll(async () => {
			const [a, b] = [await last.boundingBox(), await group.boundingBox()];
			return a && b ? a.x >= b.x - 1 && a.x + a.width <= b.x + b.width + 1 : false;
		})
		.toBe(true);
});
