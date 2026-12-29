import { colors } from "@jotis-me/tokens";
import { describe, expect, it } from "vitest";
import { contrast, MIN } from "../src/lib/contrast";
import { CONTRAST_EXCEPTIONS } from "../src/lib/contrast-exceptions";

type Name = keyof typeof colors;
const names = (pattern: RegExp, but = /^$/) =>
	(Object.keys(colors) as Name[]).filter((n) => pattern.test(n) && !but.test(n));

/** Every pair the system puts together, with the ratio AA asks for. */
const pairs: [Name, Name | "white", number][] = [];
const add = (tokens: Name[], grounds: (Name | "white")[], min: number) => {
	for (const t of tokens) for (const g of grounds) pairs.push([t, g, min]);
};
const text = names(/^text-/, /_on-brand$|^text-white$|^text-editor-icon/);
add(text, ["bg-primary", "bg-primary_alt", "bg-secondary", "bg-tertiary"], MIN.text);
add(names(/^text-.*_on-brand$/), ["bg-brand-section", "bg-brand-section_subtle"], MIN.text);
add(names(/^fg-|^text-editor-icon/, /^fg-white$/), ["bg-primary"], MIN.icon);
// `border-secondary` and `border-tertiary` only separate: AA does not ask anything of them
add(["border-primary", "border-brand", "border-error", "border-error_subtle"], ["bg-primary"], MIN.icon);
add(["focus-ring", "focus-ring-error", "toggle-border"], ["bg-primary"], MIN.icon);
add(names(/^bg-(brand|error|warning|success)-solid/), ["white"], MIN.text);
for (const state of ["error", "warning", "success"] as const) {
	add([`text-${state}-primary`], [`bg-${state}-primary`], MIN.text);
	add([`featured-icon-light-fg-${state}`], [`bg-${state}-secondary`], MIN.icon);
}
for (const n of names(/^utility-.*-700$/)) add([n], [n.replace("700", "50") as Name], MIN.text);
// The series of a chart, in the order of COL-007
add(
	["utility-brand-600", "utility-pink-500", "utility-sky-500", "utility-orange-500", "utility-purple-400"],
	["bg-primary"],
	MIN.icon,
);

const ratios = (name: Name, on: Name | "white") =>
	(["light", "dark"] as const).map((theme) =>
		contrast(colors[name][theme], on === "white" ? "#ffffff" : colors[on][theme]),
	);
const isBelow = ([name, on, min]: (typeof pairs)[number]) =>
	ratios(name, on).some((r) => r !== undefined && r < min);
const listed = (name: Name, on: Name | "white") =>
	CONTRAST_EXCEPTIONS.some((e) => e.name === name && e.on === on);

describe("the list of what is below AA", () => {
	it("has every pair below AA", () => {
		const missing = pairs
			.filter(isBelow)
			// Listed over bg-primary, it is known to be low on any other neutral background
			.filter(
				([n, on]) =>
					!listed(n, on) &&
					!(listed(n, "bg-primary") && /^bg-(primary|secondary|tertiary)/.test(on)),
			)
			.map(([n, on]) => `${n} on ${on}: ${ratios(n, on).join(" / ")}`);
		expect(missing).toEqual([]);
	});

	it("has nothing that reaches AA, and nothing twice", () => {
		const low = pairs.filter(isBelow).map(([n, on]) => `${n} on ${on}`);
		const keys = CONTRAST_EXCEPTIONS.map((e) => `${e.name} on ${e.on}`);
		expect(keys.filter((k) => !low.includes(k))).toEqual([]);
		expect(new Set(keys).size).toBe(keys.length);
	});
});
