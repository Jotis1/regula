import type { TreeItem, TreeMove } from "@jotis-me/react";

/** The tree after a move: `TreeView` only says what was moved and where, and the list is the app's. */
export function moveItem(items: TreeItem[], { item, target, position }: TreeMove): TreeItem[] {
	return items.flatMap((it) => {
		if (it.id === item.id) return [];
		const here = it.id === target.id;
		const children = it.children && [
			...moveItem(it.children, { item, target, position }),
			...(here && position === "inside" ? [item] : []),
		];
		const next = children ? { ...it, children } : it;
		if (!here || position === "inside") return [next];
		return position === "before" ? [item, next] : [next, item];
	});
}
