// The names of the props of every component (NAM-004 and NAM-005): the same thing has the same name everywhere.
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { propsOf } from "../src/lib/props";
import known from "./fixtures/prop-names.json" with { type: "json" };

const dir = join(import.meta.dirname, "../../../packages/react/src/components");
const PROPS = readdirSync(dir)
	.filter((f) => f.endsWith(".tsx"))
	.map((f) => f.replace(".tsx", ""))
	.flatMap((component) =>
		propsOf(join(dir, `${component}.tsx`), component).map((p) => ({ component, ...p })),
	);

/** Names that Regula has dropped, and the good one. The rest of the texts end in `Label` or `Text`, and go in `labels`. */
const DROPPED: Record<string, string> = {
	appearance: "variant",
	display: "variant",
	arrowStyle: "arrowVariant",
	iconStyle: "iconVariant",
	chartStyle: "chartVariant",
	progressStyle: "progressVariant",
	selectedValue: "value",
	segmentValue: "segment",
	onSegment: "onSegmentChange",
	onSearch: "onSearchChange",
	prev: "previous",
	formatOptions: "format",
	formatValue: "format",
	supportingText: "supporting",
	trailing: "iconTrailing",
	closeLabel: "labels.close",
	removeLabel: "labels.remove",
	menuLabel: "labels.menu",
	searchPlaceholder: "labels.searchPlaceholder",
	emptyLabel: "labels.noResults",
	emptyText: "labels.noResultsHint",
	submitLabel: "labels.submit",
	requiredLabel: "labels.required",
};

/** Texts about the content of the app, with none by default: they stay as props. */
const OWN_TEXT = ["triggerLabel", "progressLabel", "countdownLabel", "valueText", "axisLabels"];

describe("names of the props", () => {
	it("no component brings back a dropped name", () => {
		expect(
			PROPS.filter((p) => Object.hasOwn(DROPPED, p.name)).map(
				(p) => `${p.component}.${p.name} is called \`${DROPPED[p.name]}\` in Regula (NAM-005)`,
			),
		).toEqual([]);
	});

	it("a new name is added to the list on purpose", () => {
		const names = new Set(PROPS.map((p) => p.name));
		expect(
			[...names].filter((n) => !known.includes(n)),
			"New prop names. Look in NAM-005 for one that already means this. If there is none, add it to test/fixtures/prop-names.json",
		).toEqual([]);
		expect(
			known.filter((n) => !names.has(n)),
			"No component has these names any more: take them out of test/fixtures/prop-names.json",
		).toEqual([]);
	});

	it("a text that the component brings goes in labels", () => {
		expect(
			PROPS.filter(
				(p) => /[a-z](Labels?|Placeholder|Text|Message)$/.test(p.name) && !OWN_TEXT.includes(p.name),
			).map((p) => `${p.component}.${p.name}`),
			"The texts that a component brings are changed in `labels` (NAM-005)",
		).toEqual([]);
	});

	it("no value is a number of a catalogue", () => {
		expect(
			PROPS.flatMap((p) =>
				[...p.type.matchAll(/"((?:[a-z][\w-]*-)?[01]\d)"/g)].map(
					(m) => `${p.component}.${p.name}: ${m[1]}`,
				),
			),
			"A value says what it is (NAM-004)",
		).toEqual([]);
	});
});
