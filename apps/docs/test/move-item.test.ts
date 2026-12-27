import type { TreeItem } from "@jotis-me/react";
import { describe, expect, it } from "vitest";
import { moveItem } from "../src/lib/move-item";

const a: TreeItem = { id: "a", label: "a" };
const b: TreeItem = { id: "b", label: "b" };
const empty: TreeItem = { id: "empty", label: "empty", children: [] };
const items: TreeItem[] = [{ id: "folder", label: "folder", children: [a, b] }, empty];
const shape = (list: TreeItem[]): unknown[] =>
	list.map((i) => (i.children ? [i.id, shape(i.children)] : i.id));

describe("moveItem", () => {
	it.each([
		[
			"inside",
			empty,
			[
				["folder", ["b"]],
				["empty", ["a"]],
			],
		],
		[
			"after",
			b,
			[
				["folder", ["b", "a"]],
				["empty", []],
			],
		],
		["before", empty, [["folder", ["b"]], "a", ["empty", []]]],
	] as const)("puts the item %s", (position, target, expected) => {
		expect(shape(moveItem(items, { item: a, target, position }))).toEqual(expected);
	});
});
