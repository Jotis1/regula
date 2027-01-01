import { expect, test } from "@playwright/test";

const sample = "[data-prose-sample]";

test.beforeEach(async ({ page }) => {
	await page.goto("/start/typography/");
});

test("the guide shows the scale and a Markdown with its result", async ({ page }) => {
	await expect(page.locator("[data-type-scale] > li")).toHaveCount(13);
	await expect(page.locator(sample).getByRole("heading", { name: "Cómo cerramos octubre" })).toHaveCSS(
		"font-size",
		"24px",
	);
	await expect(page.locator(sample).getByRole("table")).toBeVisible();
});

test("a class on a tag wins, and not-prose leaves what it holds alone", async ({ page }) => {
	const seen = await page.locator(sample).evaluate((box) => {
		box.insertAdjacentHTML(
			"beforeend",
			'<h2 class="mt-14">Otro</h2><div class="not-prose"><ul><li>Uno</li></ul></div>',
		);
		const list = box.querySelector(".not-prose ul") as Element;
		return [
			getComputedStyle([...box.querySelectorAll("h2")].at(-1) as Element).marginTop,
			getComputedStyle(list).listStyleType,
			getComputedStyle(list).paddingLeft,
		];
	});
	expect(seen).toEqual(["56px", "none", "0px"]);
});

test("an app changes the color of each piece of a long text, and nothing else moves", async ({ page }) => {
	const colors = () =>
		page.locator(sample).evaluate((box) => {
			box.querySelector("[data-own]")?.remove();
			box.insertAdjacentHTML(
				"beforeend",
				"<div data-own><h3>T</h3><ul><li>Uno</li></ul><ol><li>Uno</li></ol><p>a <strong>b</strong> <a href='#x'>c</a> <code>d</code></p><blockquote>e</blockquote><hr></div>",
			);
			const of = (tag: string, pseudo?: string) =>
				getComputedStyle(box.querySelector(`[data-own] ${tag}`) as Element, pseudo);
			return {
				body: of("p").color,
				headings: of("h3").color,
				bold: of("strong").color,
				links: of("a").color,
				bullets: of("ul > li", "::marker").color,
				counters: of("ol > li", "::marker").color,
				quotes: of("blockquote").color,
				"quote-borders": of("blockquote").borderLeftColor,
				code: of("code").color,
				borders: of("hr").borderTopColor,
			};
		});
	const before = await colors();
	// Without variables, the marks have the color of the text
	expect([before.bullets, before.counters]).toEqual([before.body, before.body]);
	for (const [i, name] of Object.keys(before).entries()) {
		await page
			.locator(sample)
			.evaluate((el, n) => el.setAttribute("style", n), `--prose-${name}: rgb(1, 2, ${i})`);
		const own = `rgb(1, 2, ${i})`;
		// The marks follow the text unless they have their own
		const marks = name === "body" ? { bullets: own, counters: own } : {};
		expect(await colors(), name).toEqual({ ...before, ...marks, [name]: own });
	}
});

test("every button has the hand, also one without classes, unless it is off or says otherwise", async ({
	page,
}) => {
	const seen = await page.evaluate(() => {
		document.body.insertAdjacentHTML(
			"beforeend",
			"<div data-hand><button>a</button><details><summary>b</summary></details><div role='button'>c</div><button disabled>d</button><button aria-disabled='true'>e</button><button class='cursor-pointer' disabled>f</button></div>",
		);
		return [...document.querySelectorAll("[data-hand] :is(button, summary, [role=button])")].map(
			(el) => getComputedStyle(el).cursor,
		);
	});
	expect(seen).toEqual(["pointer", "pointer", "pointer", "default", "default", "pointer"]);
});
