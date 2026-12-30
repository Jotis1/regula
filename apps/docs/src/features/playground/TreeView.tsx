// TreeView in the interactive example (one file per component: design D4). The icons by file type are nodes and the
// starting point only carries JSON, so they are set here. With `onMove`, the list really changes.
import { type TreeItem, TreeView } from "@jotis-me/react";
import { FileIcon } from "@untitledui/file-icons";
import { type ComponentProps, useState } from "react";
import { moveItem } from "../../lib/move-item";
import type { Tweak } from "../../lib/playground";

const TYPES = { pdf: "pdf", png: "png", xlsx: "xlsx", zip: "zip" } as const;

const withIcons = (items: TreeItem[]): TreeItem[] =>
	items.map((item) => {
		if (item.children) return { ...item, children: withIcons(item.children) };
		const type = TYPES[String(item.label).split(".").pop() as keyof typeof TYPES];
		return type && !item.icon ? { ...item, icon: <FileIcon type={type} size={24} /> } : item;
	});

function MovableTree({ items: given, onMove, ...props }: ComponentProps<typeof TreeView>) {
	const [items, setItems] = useState(() => withIcons(given));
	return (
		<TreeView
			{...props}
			items={items}
			onMove={onMove && ((move) => setItems((current) => moveItem(current, move)))}
		/>
	);
}

export { MovableTree as Component };

export const tweaks: Record<string, Tweak> = {
	onMove: {
		kind: "content",
		options: [
			{
				label: "Mover con el asa",
				value: () => {},
				code: "({ item, target, position }) => console.log(item.id, target.id, position)",
			},
		],
	},
};
