"use client";

// The rows of a vertical navigation: those of `SidebarNav`, and those of the mobile menu that it shares with `HeaderNav`.
import { ChevronDown, ChevronUp } from "@untitledui/icons";
import { type ReactNode, useId, useState } from "react";
import { Badge } from "../components/Badge.js";
import { Kbd } from "../components/Kbd.js";
import type { SidebarNavItem } from "../components/SidebarNav.js";
import { Tooltip } from "../components/Tooltip.js";
import { cx } from "./cx.js";
import { DynIcon, iconSlot } from "./icon.js";
import { Link } from "./link.js";
import { FOLD, FOLD_INNER, FOLD_INNER_OPEN, FOLD_OPEN, folded } from "./motion.js";

export const ITEM =
	"flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-md font-semibold text-secondary no-underline [&_svg]:text-fg-quaternary";
export const LINK =
	"cursor-pointer transition-colors duration-100 hover:bg-primary_hover hover:text-secondary_hover focus-visible:shadow-focus-ring focus-visible:outline-none aria-[current=page]:bg-secondary_hover aria-[current=page]:text-secondary_hover aria-[current=page]:[&_svg]:text-fg-tertiary";
export const CURRENT =
	"aria-[current=page]:bg-secondary_hover aria-[current=page]:text-secondary_hover aria-[current=page]:[&_svg]:text-fg-tertiary";
export const EXPANDED =
	"aria-expanded:bg-secondary_hover aria-expanded:text-secondary_hover aria-expanded:[&_svg]:text-fg-tertiary";
export const SLIM_ITEM = "size-10 justify-center gap-0 p-2";

export type Leaf = Omit<SidebarNavItem, "children" | "defaultOpen">;
/** An item of any depth: the mobile menu of `HeaderNav` has up to three levels. */
export interface NavRow extends Omit<SidebarNavItem, "children"> {
	children?: NavRow[];
	/** What the row unfolds, instead of a list: the panel of an item of `HeaderNav`. */
	content?: ReactNode;
}
/** Where the current page is in an item: itself, the position of the child that has it, or nowhere. */
export const activeAt = (item: NavRow): "self" | number | undefined => {
	if (item.current) return "self";
	const at = item.children?.findIndex((child) => activeAt(child) !== undefined) ?? -1;
	return at < 0 ? undefined : at;
};
/** The items can change while the person searches: their position does not identify them. */
export const keyOf = (item: NavRow, i: number) =>
	typeof item.label === "string" ? `${item.href ?? ""} ${item.label}` : i;

/** If the submenu of an item is open. It opens when the current page comes to be inside, and never closes by itself. */
export function useOpen(item: NavRow) {
	const at = activeAt(item);
	const [open, setOpen] = useState(item.defaultOpen ?? at !== undefined);
	const [was, setWas] = useState(at);
	if (at !== was) {
		setWas(at);
		if (at !== undefined) setOpen(true);
	}
	return [open, setOpen] as const;
}

/** What goes inside a row: icon, name and what is on the right. With `slim`, the name only for screen readers. */
export function RowContent({
	item,
	slim,
	chevron,
}: {
	item: Leaf;
	slim?: boolean;
	/** `turning` is the one of the native mode: at the bottom, and it turns with the `details[open]` that contains it. */
	chevron?: "down" | "up" | "turning";
}) {
	if (slim) {
		return (
			<>
				{item.icon ? iconSlot(item.icon, 24) : null}
				<span className="sr-only">{item.label}</span>
			</>
		);
	}
	// The first of what goes on the right pushes the rest with `ml-auto`
	let pushed = false;
	const push = () => {
		const c = pushed ? undefined : "ml-auto";
		pushed = true;
		return c;
	};
	return (
		<>
			{item.icon ? iconSlot(item.icon, 20) : null}
			{item.label}
			{item.badge != null ? (
				<Badge size="sm" color="gray" className={push()}>
					{item.badge}
				</Badge>
			) : null}
			{item.shortcut ? <Kbd className={push()}>{item.shortcut}</Kbd> : null}
			{item.trailing ? <span className={cx("flex shrink-0", push())}>{item.trailing}</span> : null}
			{chevron ? (
				<DynIcon
					icon={chevron === "up" ? ChevronUp : ChevronDown}
					size={20}
					className={cx(
						push(),
						chevron === "turning" &&
							"transition-transform duration-100 group-open/disclosure:rotate-180 motion-reduce:transition-none",
					)}
				/>
			) : null}
		</>
	);
}

/** An item without a submenu: a link with `href`, text without it. In `slim` it has a tooltip with its name. */
export function Row({ item, slim }: { item: Leaf; slim?: boolean }) {
	const content = <RowContent item={item} slim={slim} />;
	const row = item.href ? (
		<Link
			href={item.href}
			target={item.target}
			aria-current={item.current ? "page" : undefined}
			className={cx(ITEM, LINK, slim && SLIM_ITEM)}
		>
			{content}
		</Link>
	) : (
		<span
			aria-current={item.current ? "page" : undefined}
			className={cx(ITEM, CURRENT, slim && SLIM_ITEM)}
		>
			{content}
		</span>
	);
	return slim ? (
		<Tooltip title={item.label} placement="right">
			{row}
		</Tooltip>
	) : (
		row
	);
}

/** A list of rows: with something inside, a row unfolds; without it, it goes to its page. */
export function Rows({ items, className }: { items: NavRow[]; className?: string }) {
	return (
		<ul className={cx("m-0 flex list-none flex-col gap-0.5 p-0", className)}>
			{items.map((item, i) => (
				<li key={keyOf(item, i)}>
					{item.children?.length || item.content ? <Disclosure item={item} /> : <Row item={item} />}
				</li>
			))}
		</ul>
	);
}

/** Item with a submenu that unfolds under it (`simple`, the ones with sections and the mobile menu). */
export function Disclosure({ item }: { item: NavRow }) {
	const [open, setOpen] = useOpen(item);
	const id = useId();
	return (
		<>
			<button
				type="button"
				aria-expanded={open}
				aria-controls={id}
				onClick={() => setOpen((o) => !o)}
				className={cx(ITEM, LINK, "aria-expanded:[&_svg]:text-fg-tertiary")}
			>
				<RowContent item={item} chevron={open ? "up" : "down"} />
			</button>
			<div id={id} {...folded(open)} className={cx(FOLD, open && FOLD_OPEN)}>
				<div className={cx(FOLD_INNER, open && FOLD_INNER_OPEN)}>
					{item.content ?? <Rows items={item.children ?? []} className="pt-0.5 pl-8" />}
				</div>
			</div>
		</>
	);
}
