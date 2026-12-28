// Countdown, chat and long texts of Stream, in the three browsers.
import type { Page } from "@playwright/test";
import { expect, hydrated, test } from "../fixtures";

const open = async (page: Page, width = 800) => {
	await page.setViewportSize({ width, height: 900 });
	await page.goto("/visual/stream-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
};
const at = (page: Page, name: string) => page.locator(`[data-case=${name}]`);
const left = async (page: Page, name: string) => {
	const [m, s] = (await at(page, name).getByRole("timer").innerText()).split(":").map(Number);
	return (m as number) * 60 + (s as number);
};

test.describe("StreamCountdown", () => {
	test("shows the time of now over the one that was written with the page, and ends once", async ({
		page,
	}) => {
		await open(page);
		await expect(at(page, "countdown-past").getByRole("timer")).toHaveText("00:00");
		await expect(at(page, "countdown-past").locator("output")).toHaveText("1");
	});

	test("goes down in a page that is painted all the time, and does not fall behind if it is blocked", async ({
		page,
	}) => {
		await open(page);
		await expect.poll(() => left(page, "countdown-busy")).toBeLessThan(59);
		const before = await left(page, "countdown-blocked");
		await page.evaluate(() => {
			const until = Date.now() + 4000;
			while (Date.now() < until);
		});
		await expect
			.poll(() => left(page, "countdown-blocked"), { timeout: 1500 })
			.toBeLessThanOrEqual(before - 4);
	});
});

test.describe("ChatBox", () => {
	test("starts at the newest message, and the focus brings the oldest one into view", async ({ page }) => {
		await open(page);
		const log = at(page, "chat-many").getByRole("log");
		const inside = (name: string) =>
			log.getByRole("button", { name }).evaluate((el) => {
				const box = (el.closest("[role=log]") as HTMLElement).getBoundingClientRect();
				const r = el.getBoundingClientRect();
				return r.top >= box.top && r.bottom <= box.bottom;
			});
		expect(await inside("Mensaje número 29")).toBe(true);
		expect(await inside("Mensaje número 0")).toBe(false);
		await log.getByRole("button", { name: "Mensaje número 0" }).focus();
		await expect.poll(() => inside("Mensaje número 0")).toBe(true);
	});

	test("a name does not turn the text around, and a long one ends in dots next to its badges", async ({
		page,
	}) => {
		await open(page, 360);
		const log = at(page, "chat-odd").getByRole("log");
		for (const said of ["hola a todos", "se ha suscrito"]) {
			const [first, last] = await log.getByText(said).evaluate((el) => {
				const text = document.createTreeWalker(el, NodeFilter.SHOW_TEXT).nextNode() as Text;
				return [0, text.length - 1].map((i) => {
					const range = document.createRange();
					range.setStart(text, i);
					range.setEnd(text, i + 1);
					return range.getBoundingClientRect().left;
				});
			});
			expect(first).toBeLessThan(last as number);
		}
		const name = log.locator("bdi", { hasText: "unapalabralarguisima" });
		expect(await name.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
		const badge = await log.getByRole("img", { name: "Moderador" }).boundingBox();
		const box = await name.boundingBox();
		expect((box?.y ?? 0) + (box?.height ?? 0)).toBeGreaterThan(badge?.y ?? 0);
		expect(box?.y ?? 0).toBeLessThan((badge?.y ?? 0) + (badge?.height ?? 0));
	});
});

test("an image that failed before React leaves its text or its icon", async ({ page }) => {
	await open(page);
	await expect(at(page, "chat-odd").getByText("mira gatoHype qué bien")).toBeVisible();
	await expect(at(page, "images").locator("img")).toHaveCount(0);
	await expect(at(page, "images").getByRole("img", { name: "Fan" })).toBeVisible();
});

test("on a phone nothing goes out of its box", async ({ page }) => {
	await open(page, 360);
	const out = await at(page, "fits").evaluate((group) =>
		[...group.children].flatMap((card) => {
			const right = card.getBoundingClientRect().right;
			return [...card.querySelectorAll("*")].flatMap((el) => {
				if (el.closest("[aria-hidden=true]")) return [];
				const range = document.createRange();
				range.selectNodeContents(el);
				return range.getBoundingClientRect().right > right + 0.5 || right > innerWidth
					? [`${card.className.slice(0, 40)}: ${el.textContent?.slice(0, 40)}`]
					: [];
			});
		}),
	);
	expect(out).toEqual([]);
});
