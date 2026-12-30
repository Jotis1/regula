"use client";

import { Check, ChevronRight, DotsGrid, File04, Folder, Minus } from "@untitledui/icons";
import { lazy, type ReactElement, type ReactNode, type RefObject, Suspense, useMemo, useRef } from "react";
import {
	Button as AriaButton,
	Checkbox as AriaCheckbox,
	TreeItem as AriaTreeItem,
	type DragAndDropHooks,
	I18nProvider,
	type Key,
	Tree,
	TreeItemContent,
} from "react-aria-components";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import type { DropPosition } from "../internal/tree-drag.js";
import { useControllable } from "../internal/use-controllable.js";
import { useRowFold } from "../internal/use-row-fold.js";
import { useMessages } from "./RegulaMessages.js";

const TreeDrag = lazy(() => import("../internal/tree-drag.js").then((m) => ({ default: m.TreeDrag })));

/** An item of the tree, with the ones inside it. */
export interface TreeItem {
	/** Identifies the item in the selection and in the expanded list. */
	id: string;
	/** The text of the item. */
	label: ReactNode;
	/**
	 * 16px icon (20px with `size="md"`). By default, `folder` if it has `children` and `file-04` if not. Also a node,
	 * such as an `Avatar` `xs`.
	 */
	icon?: IconProp;
	/** Detail on the right, such as the size of the file. */
	meta?: ReactNode;
	/** The items nested under this one. */
	children?: TreeItem[];
	/** Text for the keyboard search if `label` is not text. */
	textValue?: string;
}

/** A change of place: what moves and where it was dropped. */
export interface TreeMove {
	/** The item that moves, with everything inside it. */
	item: TreeItem;
	/** The item it was dropped on or next to. */
	target: TreeItem;
	/** `inside` only for an item with `children`, even if the list is empty. */
	position: DropPosition;
}

export interface TreeViewProps {
	/** More than four levels is a bad sign. */
	items: TreeItem[];
	/** Ids of the open folders (controlled). */
	open?: string[];
	/** Ids of the folders open at the start. */
	defaultOpen?: string[];
	/** Called with the ids of all the open folders when one opens or closes. */
	onOpenChange?: (ids: string[]) => void;
	/** Item selected at the start (uncontrolled). */
	defaultSelected?: string;
	/** Selected item (controlled). */
	selected?: string;
	/** Called when an item is chosen with a click, Enter or Space. */
	onSelect?: (item: TreeItem) => void;
	/**
	 * Size of the rows: `sm` (the usual one) or `md` (taller and `text-md`), as in the Figma file (`Tree view`,
	 * `12451:566966`).
	 * @default "sm"
	 */
	size?: "sm" | "md";
	/**
	 * What the rows do. In `advanced`, the arrow opens and closes a folder, and a press on the row checks it.
	 * - `default`: for browsing: a press chooses the row, and opens or closes the folder.
	 * - `advanced`: for choosing several: each row has a checkbox, and the one of a folder checks all that is inside.
	 * @default "default"
	 */
	variant?: "default" | "advanced";
	/** Checked leaves (controlled), in `advanced`. Folders are checked by themselves, according to their leaves. */
	checked?: string[];
	/** Leaves checked at the start (uncontrolled). */
	defaultChecked?: string[];
	/** Called with the checked leaves. */
	onCheckedChange?: (ids: string[]) => void;
	/**
	 * Lets people move the items: each row gets a handle that works with the mouse, touch and the keyboard. The tree only
	 * tells you what was moved and where: change `items` yourself. The dragging code loads only with this prop.
	 */
	onMove?: (move: TreeMove) => void;
	/** Name of the tree for screen readers. */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

function find(items: TreeItem[], id: Key): TreeItem | undefined {
	for (const it of items) {
		if (it.id === id) return it;
		const inner = it.children && find(it.children, id);
		if (inner) return inner;
	}
	return undefined;
}

/** Leaves (items without children) of an item, or the item itself if it is a leaf. */
function leaves(item: TreeItem): string[] {
	return item.children?.length ? item.children.flatMap(leaves) : [item.id];
}

/** The open folders, which unfold and fold as they change. */
function useExpanded(
	box: RefObject<HTMLElement | null>,
	open: string[] | undefined,
	defaultOpen: string[] = [],
	onOpenChange?: (ids: string[]) => void,
) {
	const [ids, setIds] = useControllable(open, defaultOpen, onOpenChange);
	const expanded = useMemo(() => new Set<Key>(ids), [ids]);
	const fold = useRowFold(box, expanded);
	const setExpanded = (next: Set<Key>) => {
		fold(next);
		setIds([...next].map(String));
	};
	return [expanded, setExpanded] as const;
}

/**
 * Draws the tree, with dragging once its code arrives. Until then, and without `onMove`, it is the plain tree. The names
 * that React Aria gives its controls go in the language of Regula, not in that of the browser.
 */
function Movable({
	items,
	onMove,
	children,
}: Pick<TreeViewProps, "items" | "onMove"> & { children: (hooks?: DragAndDropHooks) => ReactElement }) {
	const { locale } = useMessages();
	const plain = <I18nProvider locale={locale}>{children()}</I18nProvider>;
	if (!onMove) return plain;
	return (
		<Suspense fallback={plain}>
			<I18nProvider locale={locale}>
				<TreeDrag
					isFolder={(id) => !!find(items, id)?.children}
					onMove={(id, targetId, position) => {
						const item = find(items, id);
						const target = find(items, targetId);
						if (item && target) onMove({ item, target, position });
					}}
				>
					{children}
				</TreeDrag>
			</I18nProvider>
		</Suspense>
	);
}

/** Outlines the folder that something is about to drop into. */
const DROP =
	"data-drop-target:bg-secondary_hover data-drop-target:shadow-[inset_0_0_0_2px_var(--border-brand)]";

function Handle({ name }: { name: string }) {
	const m = useMessages();
	return (
		<AriaButton
			slot="drag"
			aria-label={m.moveItem(name)}
			className="inline-flex flex-none cursor-grab touch-none rounded-sm border-0 bg-transparent p-0 opacity-0 outline-none group-data-hovered:opacity-100 data-focus-visible:opacity-100 data-focus-visible:shadow-focus-ring pointer-coarse:opacity-100"
		>
			<DotsGrid size={16} />
		</AriaButton>
	);
}

const Chevron = ({ open }: { open: boolean }) => (
	<span
		className={cx(
			"inline-flex motion-safe:transition-[rotate] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]",
			open && "rotate-90",
		)}
	>
		<ChevronRight size={16} />
	</span>
);

/** Opens and closes a folder without choosing it. */
const Toggle = ({ open }: { open: boolean }) => (
	<AriaButton
		slot="chevron"
		className="relative inline-flex w-4 flex-none cursor-pointer rounded-sm border-0 bg-transparent p-0 outline-none before:absolute before:-inset-1 before:content-[''] data-focus-visible:shadow-focus-ring"
	>
		<Chevron open={open} />
	</AriaButton>
);

const nameOf = (item: TreeItem) => item.textValue ?? (typeof item.label === "string" ? item.label : item.id);

/**
 * Expandable tree of folders and files, with level guides.
 * Click, Enter or space choose the item and open or close the folder; the arrows move the focus without choosing (→ ←
 * open and close).
 */
export function TreeView(props: TreeViewProps) {
	return props.variant === "advanced" ? <AdvancedTreeView {...props} /> : <ClassicTreeView {...props} />;
}

// The `sm` row is the usual one, letter by letter; `md` only changes the height and the font
const ROW_SM =
	"group relative flex cursor-pointer items-center gap-2 rounded-md py-1.5 pr-2 text-sm font-semibold text-tertiary outline-none data-focus-visible:shadow-focus-ring data-hovered:bg-primary_hover data-hovered:text-secondary data-selected:bg-secondary_hover data-selected:text-secondary [&_svg]:text-fg-quaternary data-selected:[&_svg]:text-fg-tertiary";
const ROW_MD = ROW_SM.replace("py-1.5", "py-2").replace("text-sm", "text-md");

function ClassicTreeView({
	items,
	open,
	defaultOpen,
	onOpenChange,
	defaultSelected,
	selected,
	onSelect,
	onMove,
	size = "sm",
	className,
	...rest
}: TreeViewProps) {
	const [current, setCurrent] = useControllable<string | undefined>(selected, defaultSelected);
	const box = useRef<HTMLDivElement>(null);
	const [expanded, setExpanded] = useExpanded(box, open, defaultOpen, onOpenChange);
	const md = size === "md";
	const step = md ? 28 : 24;

	const choose = (id: Key, toggle: boolean) => {
		const item = find(items, id);
		if (!item) return;
		if (toggle && item.children?.length) {
			const next = new Set(expanded);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			setExpanded(next);
		}
		setCurrent(item.id);
		onSelect?.(item);
	};

	const render = (list: TreeItem[], movable: boolean): ReactNode =>
		list.map((item) => {
			const kids = !!item.children?.length;
			return (
				<AriaTreeItem
					key={item.id}
					id={item.id}
					textValue={nameOf(item)}
					onPress={() => choose(item.id, true)}
					style={({ level }) => ({ paddingLeft: 8 + (level - 1) * step })}
					className={cx(md ? ROW_MD : ROW_SM, movable && DROP)}
				>
					<TreeItemContent>
						{({ level, isExpanded }) => (
							<>
								{level > 1 ? (
									<span aria-hidden="true">
										{Array.from({ length: level - 1 }, (_, k) => (
											<i
												// biome-ignore lint/suspicious/noArrayIndexKey: one guide per level, fixed
												key={k}
												className="absolute -top-0.5 -bottom-0.5 w-px bg-[var(--border-secondary)]"
												style={{ left: 19 + k * step }}
											/>
										))}
									</span>
								) : null}
								{kids ? <Toggle open={isExpanded} /> : <span className="w-4 flex-none" />}
								{iconSlot(item.icon ?? (item.children ? Folder : File04), md ? 20 : 16)}
								<span className="min-w-0 flex-1 truncate">{item.label}</span>
								{item.meta != null ? (
									<span className="text-xs font-medium text-quaternary group-data-selected:text-tertiary">
										{item.meta}
									</span>
								) : null}
								{movable ? <Handle name={nameOf(item)} /> : null}
							</>
						)}
					</TreeItemContent>
					{kids ? render(item.children as TreeItem[], movable) : null}
				</AriaTreeItem>
			);
		});

	// A single root element: React Aria leaves a template and hidden markers next to the tree
	return (
		<div ref={box} className={cx("relative", className)}>
			<Movable items={items} onMove={onMove}>
				{(hooks) => (
					<Tree
						dragAndDropHooks={hooks}
						aria-label={rest["aria-label"]}
						selectionMode="single"
						selectionBehavior="toggle"
						disallowEmptySelection
						selectedKeys={current ? [current] : []}
						// The selection is handled by the clicks and Enter or space (onPress of each row); React Aria only renders
						// it
						onSelectionChange={() => {}}
						expandedKeys={expanded}
						onExpandedChange={setExpanded}
						className="flex flex-col gap-0.5 font-body outline-none"
					>
						{render(items, !!hooks)}
					</Tree>
				)}
			</Movable>
		</div>
	);
}

function AdvancedTreeView({
	items,
	open,
	defaultOpen,
	onOpenChange,
	size = "sm",
	checked: checkedProp,
	defaultChecked = [],
	onCheckedChange,
	onMove,
	className,
	...rest
}: TreeViewProps) {
	const [checked, setChecked] = useControllable<string[]>(checkedProp, defaultChecked, onCheckedChange);
	const box = useRef<HTMLDivElement>(null);
	const [expanded, setExpanded] = useExpanded(box, open, defaultOpen, onOpenChange);
	const md = size === "md";
	const step = md ? 28 : 24;
	const on = new Set(checked);
	const stateOf = (item: TreeItem): boolean | "mixed" => {
		const l = leaves(item);
		const n = l.filter((id) => on.has(id)).length;
		return n === 0 ? false : n === l.length ? true : "mixed";
	};
	// React Aria keeps as selected the items that are fully checked (leaves and complete folders)
	const selectedKeys = new Set<Key>();
	const walk = (list: TreeItem[]) => {
		for (const it of list) {
			if (stateOf(it) === true) selectedKeys.add(it.id);
			if (it.children) walk(it.children);
		}
	};
	walk(items);

	const onSelectionChange = (keys: "all" | Set<Key>) => {
		if (keys === "all") return;
		const added = [...keys].find((k) => !selectedKeys.has(k));
		const removed = [...selectedKeys].find((k) => !keys.has(k));
		const toggledId = added ?? removed;
		const item = toggledId !== undefined ? find(items, toggledId) : undefined;
		if (!item) return;
		const l = leaves(item);
		// A half-checked folder is checked whole when pressed
		const turnOn = added !== undefined;
		setChecked(turnOn ? [...new Set([...checked, ...l])] : checked.filter((id) => !l.includes(id)));
	};

	const render = (list: TreeItem[], movable: boolean, parentLast: boolean[] = []): ReactNode =>
		list.map((item, idx) => {
			const kids = !!item.children?.length;
			const state = stateOf(item);
			const last = idx === list.length - 1;
			return (
				<AriaTreeItem
					key={item.id}
					id={item.id}
					textValue={nameOf(item)}
					style={({ level }) => ({ paddingLeft: 8 + (level - 1) * step })}
					className={cx(
						"group relative flex cursor-pointer items-center gap-2 rounded-md pr-2 font-medium text-secondary outline-none data-focus-visible:shadow-focus-ring data-hovered:bg-primary_hover [&_svg]:text-fg-quaternary",
						state !== false && "bg-secondary_hover",
						movable && DROP,
						md ? "py-2 text-md" : "py-1.5 text-sm",
					)}
				>
					<TreeItemContent>
						{({ level, isExpanded }) => (
							<>
								{level > 1 ? (
									<span aria-hidden="true">
										{Array.from({ length: level - 1 }, (_, k) => (
											<i
												// biome-ignore lint/suspicious/noArrayIndexKey: one connector per level, fixed
												key={k}
												className={cx(
													"absolute w-px bg-[var(--border-primary)]",
													k === level - 2 && last
														? "-top-0.5 h-1/2"
														: "-top-0.5 -bottom-0.5",
													k < level - 2 && parentLast[k + 1] && "hidden",
												)}
												style={{ left: 15 + k * step }}
											/>
										))}
										<i
											className="absolute top-1/2 h-px w-2 bg-[var(--border-primary)]"
											style={{ left: 15 + (level - 2) * step }}
										/>
									</span>
								) : null}
								{kids ? <Toggle open={isExpanded} /> : <span className="w-4 flex-none" />}
								<AriaCheckbox
									slot="selection"
									isIndeterminate={state === "mixed"}
									className="group/check flex flex-none cursor-pointer outline-none"
								>
									{({ isSelected, isIndeterminate, isFocusVisible }) => (
										<span
											className={cx(
												"flex size-4 items-center justify-center rounded-[4px] text-fg-white [&_svg]:text-fg-white",
												isSelected || isIndeterminate
													? "bg-brand-solid"
													: "bg-primary shadow-[inset_0_0_0_1px_var(--border-primary)]",
												isFocusVisible && "shadow-focus-ring",
											)}
										>
											{isIndeterminate ? (
												<Minus size={12} />
											) : isSelected ? (
												<Check size={12} />
											) : null}
										</span>
									)}
								</AriaCheckbox>
								{iconSlot(item.icon ?? (item.children ? Folder : File04), md ? 20 : 16)}
								<span className="min-w-0 flex-1 truncate">{item.label}</span>
								{item.meta != null ? (
									<span className="text-xs font-medium text-quaternary group-data-selected:text-tertiary">
										{item.meta}
									</span>
								) : null}
								{movable ? <Handle name={nameOf(item)} /> : null}
							</>
						)}
					</TreeItemContent>
					{kids ? render(item.children as TreeItem[], movable, [...parentLast, last]) : null}
				</AriaTreeItem>
			);
		});

	return (
		<div ref={box} className={cx("relative", className)}>
			<Movable items={items} onMove={onMove}>
				{(hooks) => (
					<Tree
						dragAndDropHooks={hooks}
						aria-label={rest["aria-label"]}
						selectionMode="multiple"
						selectionBehavior="toggle"
						// By default, Escape would uncheck everything
						escapeKeyBehavior="none"
						selectedKeys={selectedKeys}
						onSelectionChange={onSelectionChange}
						expandedKeys={expanded}
						onExpandedChange={setExpanded}
						className="flex flex-col gap-0.5 font-body outline-none"
					>
						{render(items, !!hooks)}
					</Tree>
				)}
			</Movable>
		</div>
	);
}
