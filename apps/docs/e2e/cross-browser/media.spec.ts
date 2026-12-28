// VideoPlayer, MessageInput, Carousel, CodeSnippet and CompareSlider, in the three browsers.
import { fileURLToPath } from "node:url";
import type { Page } from "@playwright/test";
import { expect, hydrated, test } from "../fixtures";

const VIDEO = fileURLToPath(new URL("../media/vertical.webm", import.meta.url));

const open = async (page: Page, width = 800) => {
	await page.route("**/media-test/vertical.webm", (r) =>
		r.fulfill({ path: VIDEO, contentType: "video/webm" }),
	);
	await page.route("**/media-test/es.vtt", (r) =>
		r.fulfill({ contentType: "text/vtt", body: "WEBVTT\n\n00:00.000 --> 00:09.000\nHola\n" }),
	);
	await page.setViewportSize({ width, height: 800 });
	await page.goto("/visual/media-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
};
const at = (page: Page, name: string) => page.locator(`[data-case=${name}]`);

test.describe("VideoPlayer", () => {
	test("shows its duration, plays, puts the subtitles and hides its controls", async ({
		page,
		browserName,
	}) => {
		// biome-ignore lint/suspicious/noSkippedTests: it is about what the browser can play, not about the component
		test.skip(browserName === "webkit", "the WebKit of Playwright has no WebM on every system");
		await open(page);
		const video = at(page, "video");
		await expect(video.getByText(/\/ 0:0[78]/)).toBeVisible();
		await expect(video.locator("video")).toHaveCSS("object-fit", "contain");
		await video.getByRole("button", { name: "Subtítulos" }).click();
		await expect
			.poll(() =>
				video.locator("video").evaluate((v: HTMLVideoElement) => v.textTracks[0]?.cues?.length),
			)
			.toBe(1);
		await video.getByRole("button", { name: "Reproducir" }).click();
		const bar = video.locator("div.absolute");
		// The subtitles go over the controls
		const text = await video.getByText("Hola").boundingBox();
		const buttons = await video.getByRole("button", { name: "Pausa" }).boundingBox();
		expect((text?.y ?? 0) + (text?.height ?? 0)).toBeLessThanOrEqual(buttons?.y ?? 0);
		await expect(bar).toHaveCSS("opacity", "0", { timeout: 6000 });
		// The keyboard shows them again, and there they stay
		await page.keyboard.press("Tab");
		await expect(video.getByRole("slider", { name: "Posición" })).toBeFocused();
		await expect(bar).toHaveCSS("opacity", "1");
		await video.getByRole("button", { name: "Pausa" }).click();
	});

	test("says that the video did not load, also if it failed before React", async ({ page }) => {
		await open(page);
		await expect(at(page, "video-bad").getByRole("alert")).toBeVisible();
	});

	test("the large one has a bar to move on a phone, and nothing goes out", async ({ page }) => {
		for (const width of [320, 390, 800]) {
			await open(page, width);
			const video = at(page, "video-lg");
			for (const name of ["video", "video-lg"]) {
				const slider = at(page, name).getByRole("slider", { name: "Posición" });
				expect((await slider.boundingBox())?.width, `${name} ${width}`).toBeGreaterThan(20);
			}
			const right = (await video.boundingBox())?.width ?? 0;
			const over = await video
				.locator("button, span")
				.evaluateAll(
					(els, max) => els.filter((e) => e.getBoundingClientRect().right > max).length,
					right + 16,
				);
			expect(over).toBe(0);
		}
	});
});

test("MessageInput grows with the text up to eight lines, and goes back after sending", async ({ page }) => {
	await open(page);
	const field = at(page, "message").getByRole("textbox");
	const height = async () => (await field.boundingBox())?.height ?? 0;
	expect(await height()).toBeLessThan(56);
	await field.fill("uno\ndos\ntres\ncuatro");
	expect(await height()).toBe(96);
	await field.fill("linea\n".repeat(20));
	expect(await height()).toBe(192);
	// Without room for the text, the field moves
	expect(await field.evaluate((f) => f.scrollHeight > f.clientHeight)).toBe(true);
	await field.press("Enter");
	await expect(field).toHaveValue("");
	expect(await height()).toBeLessThan(56);
	// A long word is broken in the same place as in the field
	await field.fill("a".repeat(300));
	expect(await field.evaluate((f) => f.scrollHeight - f.clientHeight)).toBeLessThanOrEqual(1);
});

test("Carousel: dragging a link with the mouse moves the slide and does not open it", async ({ page }) => {
	await open(page);
	const carousel = at(page, "carousel");
	const link = carousel.getByRole("link").first();
	await link.scrollIntoViewIfNeeded();
	const box = await link.boundingBox();
	if (!box) throw new Error("not visible");
	const x = box.x + box.width / 2;
	const y = box.y + 30;
	await page.mouse.move(x, y);
	await page.mouse.down();
	await page.mouse.move(x - 60, y, { steps: 6 });
	await expect.poll(async () => Math.round(((await link.boundingBox())?.x ?? 0) - box.x)).toBe(-60);
	await page.mouse.move(x - 120, y, { steps: 6 });
	await page.mouse.up();
	await expect(carousel.getByRole("button", { name: "Ir a la página 2 de 3" })).toHaveAttribute(
		"aria-current",
		"true",
	);
	expect(new URL(page.url()).hash).toBe("");
	await carousel.getByRole("link", { name: "Diapositiva 2" }).click();
	await expect(page).toHaveURL(/#s2$/);
});

test("the strip marks the last one at the end, and has no dots when all fit", async ({ page }) => {
	await open(page, 1300);
	const strip = at(page, "strip");
	await strip.locator("ul").evaluate((e) => e.scrollTo({ left: 9999, behavior: "instant" }));
	await expect(strip.getByText("5 de 5")).toBeAttached();
	await expect(at(page, "strip-fits").getByText("1 de 1")).toBeHidden();
});

test("at 320 px the last tab of CodeSnippet can be reached, and the page does not move", async ({ page }) => {
	await open(page, 320);
	const tabs = at(page, "tabs");
	await tabs.getByRole("tab").first().click();
	await page.keyboard.press("ArrowLeft");
	const last = tabs.getByRole("tab", { name: "Dockerfile" });
	await expect(last).toBeFocused();
	await expect(last).toBeInViewport({ ratio: 1 });
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
	await expect(at(page, "title").getByText("Formulario.tsx")).toBeVisible();
	const box = await at(page, "compare").locator("> div").boundingBox();
	expect(Math.round(((box?.width ?? 0) * 9) / 16)).toBe(Math.round(box?.height ?? 0));
});
