// The frame recorder catches the three jumps of the first motion mock-up, and does not complain when they are fixed.
import { expect, test } from "./fixtures";
import { jumps, record } from "./frames";

const CASES = [
	{
		name: "a gap outside the fold is left for the end",
		watch: "#below",
		html: (bad: boolean) => `
			<style>#f{display:grid;grid-template-rows:1fr;transition:grid-template-rows 260ms cubic-bezier(.2,.7,.2,1)}
			#f>div{overflow:hidden}#f.off{grid-template-rows:0fr}</style>
			<div id="f" style="${bad ? "margin-bottom:12px" : ""}"><div><p style="height:80px;margin:0 0 ${bad ? 0 : 12}px">x</p></div></div>
			<p id="below" style="margin:0">below</p>`,
		act: () => {
			const f = document.getElementById("f") as HTMLElement;
			f.classList.add("off");
			Promise.all(f.getAnimations().map((a) => a.finished)).then(() => f.remove());
		},
	},
	{
		name: "a mark that vanishes",
		watch: "#mark",
		html: (bad: boolean) => `
			<style>#mark{width:10px;height:10px;background:red;transition:opacity 160ms}#mark.off{opacity:${bad ? 1 : 0}}</style>
			<div id="mark"></div>`,
		act: () => {
			const mark = document.getElementById("mark") as HTMLElement;
			mark.classList.add("off");
			setTimeout(() => mark.remove(), 220);
		},
	},
	{
		name: "a width that changes after arriving",
		watch: "#knob",
		html: (bad: boolean) => `
			<style>#knob{width:24px;height:20px;background:red;transition:translate 200ms cubic-bezier(.2,.7,.2,1)${bad ? "" : ",width 200ms cubic-bezier(.2,.7,.2,1)"}}
			#knob.on{translate:20px}#knob.thin{width:20px}</style>
			<div id="knob"></div>`,
		act: () => {
			const knob = document.getElementById("knob") as HTMLElement;
			knob.classList.add("on");
			setTimeout(() => knob.classList.add("thin"), 230);
		},
	},
];

for (const { name, watch, html, act } of CASES)
	test(name, async ({ page }) => {
		for (const bad of [true, false]) {
			await page.setContent(html(bad));
			const rec = await record(page, watch, () => page.evaluate(act));
			if (bad) expect(jumps(rec)).not.toEqual([]);
			else expect(jumps(rec)).toEqual([]);
		}
	});

test("a mark that vanishes is still caught with the 60 ms of the choices", async ({ page }) => {
	const { watch, html, act } = CASES[1] as (typeof CASES)[number];
	await page.setContent(html(true));
	expect(jumps(await record(page, watch, () => page.evaluate(act)), 60)).not.toEqual([]);
});
