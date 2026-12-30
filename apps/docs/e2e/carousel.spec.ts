// Carousel with real swiping: the touch emulation of Chromium sends touch events (which the browser turns into pointer
// events), and the carousel changes slide with a drag of 48px or more.
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

test.use({ hasTouch: true, viewport: { width: 800, height: 700 } });

const open = async (page: Page) => {
	await page.goto("/visual/carousel/");
	// Really hydrated: without the React props attached to the arrow, swiping does nothing
	await page.waitForFunction(() => {
		const button = document.querySelector(
			"[aria-roledescription=carrusel] button[aria-label^=Diapositiva]",
		);
		return !!button && window.islandReady(button);
	});
	return page.getByRole("region", { name: "Novedades", exact: true });
};

const swipe = async (page: Page, from: { x: number; y: number }, dx: number) => {
	const cdp = await page.context().newCDPSession(page);
	const touch = (type: "touchStart" | "touchMove" | "touchEnd", x: number) =>
		cdp.send("Input.dispatchTouchEvent", {
			type,
			touchPoints: type === "touchEnd" ? [] : [{ x, y: from.y }],
		});
	await touch("touchStart", from.x);
	for (let i = 1; i <= 6; i++) await touch("touchMove", from.x + (dx * i) / 6);
	await touch("touchEnd", from.x + dx);
};

test("deslizar el dedo a la izquierda pasa a la siguiente y a la derecha vuelve; un arrastre corto no", async ({
	page,
}) => {
	const carousel = await open(page);
	const dots = carousel.getByRole("button", { name: /Ir a la página/ });
	const box = (await carousel.boundingBox()) as { x: number; y: number; width: number; height: number };
	const middle = { x: box.x + box.width / 2, y: box.y + 60 };
	await expect(dots.nth(0)).toHaveAttribute("aria-current", "true");

	await swipe(page, middle, -30); // 30px: it does not reach the threshold
	await expect(dots.nth(0)).toHaveAttribute("aria-current", "true");

	await swipe(page, middle, -120);
	await expect(dots.nth(1)).toHaveAttribute("aria-current", "true");
	await expect(carousel.getByText("Categoriza solo")).toBeVisible();

	await swipe(page, middle, 120);
	await expect(dots.nth(0)).toHaveAttribute("aria-current", "true");
	await expect(carousel.getByText("Importa tus extractos")).toBeVisible();
});

test("las flechas y los puntos funcionan también con toques; la que no se ve no se puede enfocar", async ({
	page,
}) => {
	const carousel = await open(page);
	await carousel.getByRole("button", { name: "Diapositiva siguiente" }).tap();
	await expect(carousel.getByText("Categoriza solo")).toBeVisible();
	// The content of the hidden slides is inert: it is not found by role
	await expect(carousel.getByRole("group", { name: "1 de 3" })).toHaveCount(0);
	await carousel.getByRole("button", { name: "Ir a la página 3 de 3" }).tap();
	await expect(carousel.getByText("Comparte informes")).toBeVisible();
});
