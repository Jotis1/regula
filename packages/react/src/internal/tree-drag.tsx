import type { ReactElement } from "react";
import { type DragAndDropHooks, DropIndicator, type Key, useDragAndDrop } from "react-aria-components";

export type DropPosition = "before" | "after" | "inside";

interface TreeDragProps {
	/** Whether something can go inside the item. */
	isFolder: (id: Key) => boolean;
	onMove: (id: Key, target: Key, position: DropPosition) => void;
	children: (hooks: DragAndDropHooks) => ReactElement;
}

/** Dragging for `TreeView`. It weighs 28 kB, so the tree only loads it when it has `onMove`. */
export function TreeDrag({ isFolder, onMove, children }: TreeDragProps) {
	const { dragAndDropHooks } = useDragAndDrop({
		// The rest of the row is for choosing
		pointerDragSource: "handle",
		getItems: (keys) => [...keys].map((key) => ({ "text/plain": String(key) })),
		// Only a folder takes something inside, and nothing drops on the empty part of the tree
		getDropOperation: (target) =>
			target.type === "item" && (target.dropPosition !== "on" || isFolder(target.key))
				? "move"
				: "cancel",
		onMove: ({ keys, target }) => {
			const [id] = keys;
			if (id !== undefined)
				onMove(id, target.key, target.dropPosition === "on" ? "inside" : target.dropPosition);
		},
		renderDropIndicator: (target) => (
			<DropIndicator
				target={target}
				className="h-0 outline-none data-drop-target:shadow-[0_0_0_1px_var(--border-brand)]"
			/>
		),
	});
	return children(oneAtATime(dragAndDropHooks));
}

/**
 * React Aria drags every chosen row along with the one that is held, and in the advanced tree the chosen rows are the
 * checked ones. Here only the row that is held moves.
 */
function oneAtATime(hooks: DragAndDropHooks): DragAndDropHooks {
	const useAll = hooks.useDraggableCollectionState;
	if (!useAll) return hooks;
	return {
		...hooks,
		useDraggableCollectionState: (props) =>
			useAll({
				...props,
				selectionManager: Object.create(props.selectionManager, {
					isSelected: { value: () => false },
				}),
			}),
	};
}
