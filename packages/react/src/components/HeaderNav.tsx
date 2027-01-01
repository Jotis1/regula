"use client";

import { ChevronDown, ChevronUp } from "@untitledui/icons";
import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react";
import { Button as AriaButton, Dialog, DialogTrigger } from "react-aria-components";
import { cx } from "../internal/cx.js";
import { Floating } from "../internal/floating.js";
import { DynIcon, type IconProp } from "../internal/icon.js";
import { Link } from "../internal/link.js";
import { MobileMenu } from "../internal/mobile-menu.js";
import { activeAt, type NavRow, Rows } from "../internal/nav-rows.js";
import { RAISED } from "../internal/raised.js";
import { revealOnScrollUp as startReveal } from "../internal/reveal-on-scroll-up.js";
import { Badge } from "./Badge.js";
import { useMessages } from "./RegulaMessages.js";

// The package does not depend on the types of Node: the bundler of the app replaces `process.env.NODE_ENV`
declare const process: { env: { NODE_ENV?: string } } | undefined;

export type HeaderNavVariant = "simple" | "dual-tier" | "tabs" | "centered" | "underline";

export type HeaderNavMenu = "dropdown" | "full-width";

/** A large menu of the header, for a public website. */
export interface HeaderNavPanel {
	/** The columns of the panel: `NavMenu.Section` with `NavMenu.Item`, or `NavMenu.Card`. */
	columns: ReactNode[];
	/** Header of the panel (title and description), above the columns. It does not show in the mobile menu. */
	header?: ReactNode;
	/** A separate column with a `bg-secondary_alt` background: the featured card, posts, videos or links. */
	aside?: ReactNode;
	/** The separate column goes on the left, with no background at full width: the categories of a blog. */
	asideLeft?: boolean;
	/** Footer with a `bg-secondary_alt` background: links or buttons. */
	footer?: ReactNode;
	/**
	 * Width of the panel under its button: `sm` (336 px) - `md` (640) - `lg` (768) - `xl` (800). Not used at full
	 * width.
	 * @default "sm"
	 */
	width?: "sm" | "md" | "lg" | "xl";
}

interface HeaderNavItemBase {
	/** The text of the item. */
	label: ReactNode;
	/** Current page or section: `aria-current="page"`. In the mobile menu only the page is marked. */
	current?: boolean;
	/** Counter on the right, in a grey `Badge`. */
	badge?: ReactNode;
	/** Icon of the mobile menu (20px). It is not painted on desktop. */
	icon?: IconProp;
}

/** An item of the bar: a link, a section with its pages, or a button that opens a panel. */
export type HeaderNavItem = HeaderNavItemBase &
	(
		| {
				/** Where the link goes. A section with `children` can do without it: on a wide screen it goes to its first page. */
				href?: string;
				/** `_blank` opens the link in another tab, and a screen reader says so. */
				target?: string;
				/**
				 * Subsections. In `dual-tier`, `tabs` and `centered`, those of the current section go in a second row;
				 * in the mobile menu, the section unfolds. There, a subsection can have its own: up to three levels.
				 */
				children?: HeaderNavItem[];
				panel?: undefined;
		  }
		| {
				/** A large menu: the item is a button that opens it, instead of a link. */
				panel: HeaderNavPanel;
				href?: undefined;
				target?: undefined;
				children?: undefined;
		  }
	);

/** The texts that the component brings, to replace or translate them. */
export interface HeaderNavLabels {
	/** Name of the main navigation. @default "Principal" */
	nav: string;
	/** Name of the second navigation row. @default "Subsecciones" */
	subnav: string;
	/** Name of the button that opens the mobile menu. @default "Abrir menú" */
	openMenu: string;
	/** Name of the button that closes it. @default "Cerrar menú" */
	closeMenu: string;
}

/** What the menu of a narrow screen adds. */
export interface HeaderNavMobile {
	/**
	 * A section that is not in the header, such as the account settings: in the mobile menu it shows below the others,
	 * set apart and open. Pass it only on its own pages, like its `SidebarNav`.
	 */
	section?: Pick<HeaderNavItem, "label" | "icon"> & { children: HeaderNavItem[] };
	/** Links fixed to the bottom of the menu, such as Settings or Support. */
	footerItems?: HeaderNavItem[];
	/** The last thing in the menu. Without it, `account` shows. */
	footer?: ReactNode;
}

export interface HeaderNavProps {
	/**
	 * How the sections are laid out. The second row has the pages (`children`) of the current section.
	 * - `simple`: one row, with the current section on a grey background.
	 * - `dual-tier`: a second row with the pages of the section and the search.
	 * - `tabs`: the second row looks like tabs, with a line under the current page.
	 * - `centered`: the sections in the middle of the bar, and the second row centred too.
	 * - `underline`: one row, with a line under the current section. For a documentation site.
	 * @default "simple"
	 */
	variant?: HeaderNavVariant;
	/** The brand, on the left: an `AppIcon` with the name, for example. */
	brand: ReactNode;
	/** The sections. With `children`, they have subsections. */
	items: HeaderNavItem[];
	/** Search: in the second row of `dual-tier` and at the top of the mobile menu. */
	search?: ReactNode;
	/** Buttons and icons on the right. */
	actions?: ReactNode;
	/**
	 * `actions` in the mobile row too (below 1024px), between the brand and the menu button or `mobileBar`: for buttons
	 * that must not get lost on mobile, such as the theme one. It is painted twice in the HTML (the CSS shows one), so
	 * what goes in `actions` must not have a fixed `id`. With `"menu"` they go at the foot of the menu, at full width:
	 * for buttons with text, such as "Sign in" and "Get started".
	 */
	mobileActions?: boolean | "menu";
	/** What goes in the corner: a `Dropdown` with the account, a sign-in button... */
	account?: ReactNode;
	/** The mobile menu (with the header under 1024px wide): one more section, footer links and its last piece. */
	mobile?: HeaderNavMobile;
	/**
	 * What goes on the right of the mobile row. If given, it replaces the built-in menu button and menu: the mobile
	 * menu is then up to whoever uses the component (for example, a website with its own full-screen navigation).
	 */
	mobileBar?: ReactNode;
	/**
	 * The content takes the full width, with the usual 32px of padding, instead of being centred at 1280px. Use it when
	 * the brand has to line up with a side navigation.
	 */
	fullWidth?: boolean;
	/** The header floats in a box with a border and a shadow, away from the edges of the page. */
	floating?: boolean;
	/**
	 * It hides when you scroll down the page and comes back when you scroll up a little. While it is in view, its
	 * height goes in the CSS variable `--header-nav-height` of `<html>`, so that whatever sticks to the top makes room
	 * for it. It is for the header of the page: only one, and with no container of its own that scrolls.
	 */
	revealOnScrollUp?: boolean;
	/**
	 * Where the items with `panel` open: `dropdown` under their button - `full-width` across the full width of the
	 * header.
	 * @default "dropdown"
	 */
	menu?: HeaderNavMenu;
	/** The label of an item with `panel` that starts open, inline and without focus: for previews and screenshots. */
	previewItem?: string;
	/** Texts for assistive technology, to translate. */
	labels?: Partial<HeaderNavLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const WRAP = "mx-auto w-full max-w-[var(--container-max-width-desktop)] px-8";
const WRAP_FULL = "w-full px-8";
const BORDER = "shadow-[inset_0_-1px_0_var(--border-secondary)]";

const PILL =
	"inline-flex items-center gap-2 rounded-md px-3 py-2 font-semibold text-secondary no-underline transition-colors duration-100 hover:bg-primary_hover hover:text-secondary_hover focus-visible:shadow-focus-ring focus-visible:outline-none aria-[current=page]:bg-primary_hover aria-[current=page]:text-secondary_hover";
const LINE =
	"inline-flex h-16 items-center gap-2 px-0.5 font-semibold text-tertiary no-underline transition-colors duration-100 hover:text-primary focus-visible:rounded-md focus-visible:shadow-focus-ring focus-visible:outline-none aria-[current=page]:text-primary aria-[current=page]:shadow-[inset_0_-2px_0_var(--fg-brand-primary_alt)]";
const TAB =
	"inline-flex items-center gap-2 px-1 pt-3 pb-3 font-semibold text-quaternary no-underline transition-colors duration-100 hover:text-secondary focus-visible:rounded-sm focus-visible:shadow-focus-ring focus-visible:outline-none aria-[current=page]:text-brand-secondary aria-[current=page]:shadow-[inset_0_-2px_0_var(--fg-brand-primary_alt)] aria-[current=page]:focus-visible:shadow-[inset_0_-2px_0_var(--fg-brand-primary_alt),var(--focus-ring-shadow)]";

/** The bar of the header in a box, with `floating`. */
const WRAP_FLOATING = "w-full px-6";
const PANEL_WIDTH = { sm: "w-84", md: "w-160", lg: "w-192", xl: "w-200" };

/** Where a section goes on a wide screen: its page, or the first one inside. */
const hrefOf = (item: HeaderNavItem): string | undefined => {
	if (item.href) return item.href;
	for (const child of item.children ?? []) {
		const href = hrefOf(child);
		if (href) return href;
	}
	return undefined;
};

function PanelBody({ panel, menu }: { panel: HeaderNavPanel; menu: HeaderNavMenu }) {
	const full = menu === "full-width";
	const aside = panel.aside ? (
		<div
			className={cx(
				"min-w-0 shrink-0 bg-secondary_alt p-5",
				full ? "w-98 rounded-2xl" : "w-76",
				full && panel.asideLeft && "w-60 bg-transparent p-0",
			)}
		>
			{panel.aside}
		</div>
	) : null;
	return (
		<div className="flex flex-col">
			<div className={full ? cx(WRAP, "flex gap-8 py-8") : "flex"}>
				{panel.asideLeft ? aside : null}
				<div className={cx("flex min-w-0 flex-1 flex-col gap-5", !full && "p-3")}>
					{panel.header ? <div className={full ? "" : "px-3 pt-2"}>{panel.header}</div> : null}
					<div
						className="grid min-w-0 flex-1 gap-x-8 gap-y-4"
						style={{ gridTemplateColumns: `repeat(${panel.columns.length}, minmax(0, 1fr))` }}
					>
						{panel.columns.map((column, i) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: columnas fijas
							<div key={i} className="min-w-0">
								{column}
							</div>
						))}
					</div>
				</div>
				{panel.asideLeft ? null : aside}
			</div>
			{panel.footer ? (
				<div className={full ? cx(WRAP, "pb-8") : undefined}>
					<div
						className={cx(
							"flex flex-wrap items-center justify-between gap-4 bg-secondary_alt",
							full ? "rounded-2xl px-8 py-5" : "border-t border-secondary px-5 py-4",
						)}
					>
						{panel.footer}
					</div>
				</div>
			) : null}
		</div>
	);
}

interface PanelPlace {
	/** Under its button or as wide as the header. */
	menu: HeaderNavMenu;
	/** The header: what a full-width panel hangs from. */
	headerRef: RefObject<HTMLElement | null>;
	/** The label of the item that starts open in its place. */
	previewItem?: string;
}

/** An item with `panel`: a button, and its menu in a popover. */
function PanelItem({
	item,
	panel,
	linkClass,
	menu,
	headerRef,
	previewItem,
}: PanelPlace & { item: HeaderNavItem; panel: HeaderNavPanel; linkClass: string }) {
	const [open, setOpen] = useState(false);
	const full = menu === "full-width";
	const panelClass = cx(
		RAISED,
		"overflow-hidden whitespace-normal font-body outline-none",
		full
			? "shadow-[var(--shadow-lg),inset_0_1px_0_var(--border-secondary)]"
			: cx(
					"rounded-xl shadow-[var(--shadow-lg),inset_0_0_0_1px_var(--border-secondary_alt)]",
					PANEL_WIDTH[panel.width ?? "sm"],
				),
	);
	const name = typeof item.label === "string" ? item.label : undefined;
	const content = (up: boolean) => (
		<>
			<ItemContent item={item} />
			<DynIcon icon={up ? ChevronUp : ChevronDown} size={16} className="-ml-1 text-fg-quaternary" />
		</>
	);
	if (previewItem !== undefined && previewItem === name)
		return (
			<>
				<span className={linkClass}>{content(true)}</span>
				{/* The preview: the panel in place, under its button or as wide as the header */}
				<div className={cx("absolute z-10", full ? "inset-x-0 top-full" : "top-full mt-1")}>
					<div className={panelClass}>
						<PanelBody panel={panel} menu={menu} />
					</div>
				</div>
			</>
		);
	return (
		<DialogTrigger isOpen={open} onOpenChange={setOpen}>
			<AriaButton
				aria-current={item.current ? "page" : undefined}
				className={cx("cursor-pointer border-0 bg-transparent font-body", linkClass)}
			>
				{content(open)}
			</AriaButton>
			<Floating
				triggerRef={full ? headerRef : undefined}
				placement={full ? "bottom" : "bottom start"}
				offset={full ? 0 : 12}
				className={cx(
					"z-40 outline-none",
					full ? "w-[var(--trigger-width)]" : "max-w-[calc(100vw-32px)]",
				)}
			>
				<Dialog aria-label={name} className={panelClass}>
					<PanelBody panel={panel} menu={menu} />
				</Dialog>
			</Floating>
		</DialogTrigger>
	);
}

function ItemContent({ item }: { item: HeaderNavItem }) {
	return (
		<>
			{item.label}
			{item.badge != null ? (
				<Badge size="sm" color="gray">
					{item.badge}
				</Badge>
			) : null}
		</>
	);
}

function NavLinks({
	items,
	label,
	className,
	linkClass,
	gap = "gap-1",
	place,
}: {
	items: HeaderNavItem[];
	label: string;
	className?: string;
	linkClass: string;
	gap?: string;
	place: PanelPlace;
}) {
	const preview = place.previewItem !== undefined;
	return (
		// What does not fit scrolls inside the row; the margin leaves room for the focus ring
		<nav
			aria-label={label}
			className={cx(
				"-m-1 min-w-0 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
				preview && "overflow-visible",
				className,
			)}
		>
			<ul className={cx("m-0 flex w-max list-none items-center whitespace-nowrap p-0", gap)}>
				{items.map((item, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: fixed list; labels can be nodes
					<li key={i} className={preview && place.menu === "dropdown" ? "relative" : undefined}>
						{item.panel ? (
							<PanelItem item={item} panel={item.panel} linkClass={linkClass} {...place} />
						) : (
							<Link
								href={hrefOf(item)}
								target={item.target}
								aria-current={item.current ? "page" : undefined}
								className={linkClass}
							>
								<ItemContent item={item} />
							</Link>
						)}
					</li>
				))}
			</ul>
		</nav>
	);
}

/** A panel inside the mobile menu: one column under another, and then the rest. */
function MobilePanel({ panel, label }: { panel: HeaderNavPanel; label: ReactNode }) {
	const box = useRef<HTMLDivElement>(null);
	// The row above already says the name: the first title goes when it only repeats it. It is read from the page because a
	// column that comes from a server component arrives already painted.
	useEffect(() => {
		const title = box.current?.firstElementChild?.querySelector("h3");
		const bar = title?.parentElement;
		if (!title || !bar) return;
		const repeated = title.textContent === label;
		title.hidden = repeated;
		bar.hidden = repeated && bar.childElementCount === 1;
	});
	return (
		<div ref={box} data-nav-rows="" className="flex flex-col gap-2 pt-0.5 pb-2 pl-8">
			{panel.columns.map((column, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: columnas fijas
				<div key={i}>{column}</div>
			))}
			{panel.aside ? <div className="rounded-lg border border-secondary p-3">{panel.aside}</div> : null}
			{panel.footer ? (
				<div className="flex flex-wrap items-center gap-4 px-3 py-2">{panel.footer}</div>
			) : null}
		</div>
	);
}

/**
 * An item as a row of the mobile menu. A section unfolds, so its own page has to be in the list: if none of the links
 * inside goes to it, it is added the first.
 */
function rowOf(item: HeaderNavItem, goTo: (name: string) => string, level = 1): NavRow {
	const { label, icon, badge, href, target, current } = item;
	if (item.panel)
		return {
			label,
			icon,
			badge,
			defaultOpen: false,
			content: <MobilePanel panel={item.panel} label={label} />,
		};
	if (!item.children?.length) return { label, icon, badge, href, target, current };
	if (level > 2 && typeof process !== "undefined" && process.env.NODE_ENV !== "production")
		console.warn("[regula] HeaderNav: the mobile menu has three levels at most.");
	const children = item.children.map((child) => rowOf(child, goTo, level + 1));
	// The section is the current page only when nothing inside is
	const here = current && children.every((child) => activeAt(child) === undefined);
	const own = href ? children.find((child) => child.href === href) : undefined;
	if (own) own.current ||= here;
	else if (href)
		children.unshift({
			label: typeof label === "string" ? goTo(label) : label,
			href,
			target,
			current: here,
		});
	return { label, icon, badge, children, defaultOpen: current || undefined };
}

/**
 * The top bar of an app or of a public site: the brand, the sections, the actions and the account, in five types.
 * Desktop and mobile are both in the HTML and the CSS chooses by the width of the header itself (1024px, a container
 * query, which at full screen is the `lg` of the page); below that there is a bar with a button that opens the menu,
 * the same one as that of `SidebarNav`.
 */
export function HeaderNav({
	variant = "simple",
	brand,
	items,
	search,
	actions,
	mobileActions,
	account,
	mobile,
	mobileBar,
	fullWidth,
	floating,
	revealOnScrollUp,
	menu = "dropdown",
	previewItem,
	labels,
	className,
}: HeaderNavProps) {
	const m = useMessages();
	const wrap = floating ? WRAP_FLOATING : fullWidth ? WRAP_FULL : WRAP;
	const headerRef = useRef<HTMLElement>(null);
	const place = { menu, headerRef, previewItem };
	useEffect(
		() => (revealOnScrollUp && headerRef.current ? startReveal(headerRef.current) : undefined),
		[revealOnScrollUp],
	);
	const l: HeaderNavLabels = {
		nav: labels?.nav ?? m.mainNav,
		subnav: labels?.subnav ?? m.subsections,
		openMenu: labels?.openMenu ?? m.openMenu,
		closeMenu: labels?.closeMenu ?? m.closeMenu,
	};
	const centered = variant === "centered";
	const sub = items.find((item) => item.current && item.children?.length)?.children;
	const second = variant !== "simple" && variant !== "underline" && sub ? sub : undefined;
	const underline = variant === "underline";
	const footer = mobile?.footer ?? account;
	const menuActions = mobileActions === "menu" ? actions : undefined;
	const atBottom = mobile?.footerItems?.length || menuActions || footer;
	const empty = mobileBar || !(items.length || search || mobile?.section || atBottom);
	const rows = (list: HeaderNavItem[]) => <Rows items={list.map((item) => rowOf(item, m.goTo))} />;

	const right = (
		<div className={cx("flex items-center gap-3", centered && "justify-end")}>
			{actions}
			{account}
		</div>
	);

	const bar = (
		<>
			{/* Desktop */}
			<div className="@max-5xl:hidden">
				<div className={cx(variant !== "tabs" && second && BORDER)}>
					<div
						className={cx(
							wrap,
							"h-16 items-center gap-8",
							centered ? "grid grid-cols-[1fr_auto_1fr]" : "flex",
						)}
					>
						<div className="flex flex-none items-center">{brand}</div>
						<NavLinks
							items={items}
							label={l.nav}
							place={place}
							linkClass={underline ? cx(LINE, "text-sm") : cx(PILL, "text-md")}
							gap={underline ? "gap-6" : undefined}
							className={centered ? "" : "flex-1"}
						/>
						{right}
					</div>
				</div>
				{second ? (
					<div>
						<div
							className={cx(
								wrap,
								"flex items-center gap-8",
								variant === "tabs" ? "h-11" : "h-16",
								centered && "justify-center",
							)}
						>
							<NavLinks
								items={second}
								label={l.subnav}
								place={place}
								linkClass={cx(
									variant === "tabs" ? TAB : PILL,
									variant === "tabs" ? "text-md" : "text-sm",
								)}
								gap={variant === "tabs" ? "gap-3" : undefined}
								className={variant === "dual-tier" ? "flex-1" : ""}
							/>
							{variant === "dual-tier" && search ? (
								<div className="w-[320px] flex-none">{search}</div>
							) : null}
						</div>
					</div>
				) : null}
			</div>

			{/* Mobile */}
			<MobileMenu
				brand={brand}
				label={l.nav}
				openLabel={l.openMenu}
				closeLabel={l.closeMenu}
				actions={
					(mobileActions === true && actions != null) || mobileBar ? (
						<>
							{mobileActions === true ? actions : null}
							{mobileBar}
						</>
					) : null
				}
				className="@5xl:hidden"
			>
				{empty ? null : (
					<>
						{search}
						{items.length || mobile?.section ? (
							<div className="flex flex-col gap-4">
								{items.length ? rows(items) : null}
								{mobile?.section ? (
									<div className={cx(items.length && "border-t border-secondary pt-4")}>
										<Rows
											items={[{ ...rowOf(mobile.section, m.goTo), defaultOpen: true }]}
										/>
									</div>
								) : null}
							</div>
						) : null}
						{atBottom ? (
							<div className="mt-auto flex flex-col gap-6">
								{mobile?.footerItems?.length ? rows(mobile.footerItems) : null}
								{menuActions ? (
									<div className="flex flex-col-reverse gap-3 *:w-full">{menuActions}</div>
								) : null}
								{footer}
							</div>
						) : null}
					</>
				)}
			</MobileMenu>
		</>
	);

	return (
		<header
			ref={headerRef}
			className={cx(
				"@container relative w-full font-body",
				floating ? "px-4 pt-3" : cx("bg-primary", BORDER),
				className,
			)}
		>
			{floating ? (
				<div className="mx-auto max-w-[var(--container-max-width-desktop)] rounded-2xl bg-primary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-secondary)]">
					{bar}
				</div>
			) : (
				bar
			)}
		</header>
	);
}
