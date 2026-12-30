"use client";

import { LogOut01, SearchLg, Star01 } from "@untitledui/icons";
import { type ReactNode, useContext, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { cx } from "../internal/cx.js";
import { controlClasses } from "../internal/field.js";
import type { IconProp } from "../internal/icon.js";
import { CloseMobileMenu, MobileMenu } from "../internal/mobile-menu.js";
import { FOLD_DETAILS, FOLD_DETAILS_INNER } from "../internal/motion.js";
import {
	activeAt,
	Disclosure,
	EXPANDED,
	ITEM,
	keyOf,
	LINK,
	Row,
	RowContent,
	Rows,
	SLIM_ITEM,
	useOpen,
} from "../internal/nav-rows.js";
import { Avatar } from "./Avatar.js";
import { AvatarLabel, type AvatarLabelProps } from "./AvatarLabel.js";
import { Badge } from "./Badge.js";
import { Button } from "./Button.js";
import { CloseButton } from "./CloseButton.js";
import { Dropdown, type DropdownProps } from "./Dropdown.js";
import { FeaturedIcon } from "./FeaturedIcon.js";
import { Input } from "./Input.js";
import { Kbd } from "./Kbd.js";
import { ProgressBar } from "./ProgressBar.js";
import { ProgressCircle } from "./ProgressCircle.js";
import { useMessages } from "./RegulaMessages.js";
import { Tooltip } from "./Tooltip.js";

/** An item of the menu, or a section with its pages. */
export interface SidebarNavItem {
	/** Icon shown before the label. */
	icon?: IconProp;
	/** The text of the item. */
	label: ReactNode;
	/** Where the item goes. Without it, the item only groups its children. */
	href?: string;
	/** `_blank` opens the link in another tab, and a screen reader says so. */
	target?: string;
	/** Current page: `bg-secondary_hover` background and `aria-current="page"`. */
	current?: boolean;
	/** Counter or notice on the right, in a grey `Badge`. */
	badge?: ReactNode;
	/** Keyboard shortcut on the right (`⌘1`), only shown. */
	shortcut?: string;
	/** Something at the end of the row, such as a `chevron-right` or `arrow-up-right`. */
	trailing?: ReactNode;
	/**
	 * Submenu, one level deep. In `simple` and the ones with sections it unfolds under the item (a button with
	 * `aria-expanded`, or a `<details>` with `disclosure="native"`); in `dual-tier` and `slim` the item chooses what
	 * the second panel shows.
	 */
	children?: Omit<SidebarNavItem, "children" | "defaultOpen">[];
	/** With `children`: starts open. By default it does if the item or one of its children is the current page. */
	defaultOpen?: boolean;
}

/** A group of items with an optional title, for `sections-dividers` and `sections-subheadings`. */
export interface SidebarNavSection {
	/** Heading of the section. */
	title?: ReactNode;
	/** The items in the section. */
	items: SidebarNavItem[];
}

/** The texts that the component brings, to replace or translate them. */
export interface SidebarNavLabels {
	/** Name of the navigation. @default "Principal" */
	nav: string;
	/** Placeholder and name of the search field, and text of its button with `onOpenSearch`. @default "Buscar" */
	search: string;
	/** Name of the log out button. @default "Cerrar sesión" */
	logout: string;
	/** Name of the button that opens the navigation on narrow screens (`responsive`). @default "Abrir menú" */
	menu: string;
}

/** Types of the Figma (`Sidebar navigation`, 1158:90768). */
export type SidebarNavVariant =
	"simple" | "dual-tier" | "slim" | "sections-dividers" | "sections-subheadings";

/** The account card: the `account-card-md` `Dropdown` (in `slim`, `account-avatar`) with its accounts and its menu. */
export type SidebarNavAccount = Omit<DropdownProps, "variant" | "trigger" | "triggerVariant">;

export interface SidebarNavProps {
	/**
	 * How the sections are laid out. `slim` and the `sections-*` ones are a box with a border: leave a margin around them.
	 * - `simple`: one column. The pages of a section unfold under it.
	 * - `dual-tier`: two columns: the pages of the chosen section open in a second panel.
	 * - `slim`: a narrow column of icons with their name in a tooltip, and the pages in a second panel.
	 * - `sections-dividers`: one column with groups (`sections`) separated by lines.
	 * - `sections-subheadings`: the same groups, separated only by their title, and the search behind a button.
	 * @default "simple"
	 */
	variant?: SidebarNavVariant;
	/** Brand at the top: text (in bold Bricolage Grotesque) or a node, such as an `AppIcon` with the name. */
	brand?: ReactNode;
	/** Compact brand for `slim`, where the name does not fit. Without it, `brand` cropped to a square. */
	mark?: ReactNode;
	/**
	 * Shows the search field under the brand (in `sections-subheadings`, a magnifying glass button next to it that
	 * reveals it, and in `slim`, nothing).
	 */
	search?: boolean;
	/** Called with the text of the search field when it changes. The app decides which items it passes. */
	onSearchChange?: (text: string) => void;
	/**
	 * With it, the search field is a button that looks like a field and opens the search of the app, usually a
	 * `CommandMenu`. It wins over `search`. In `slim` it is a magnifying glass. In the mobile menu, the menu closes first.
	 */
	onOpenSearch?: () => void;
	/** The keys that open the search, shown in its button: "Ctrl K". Only text: the app registers the shortcut. */
	searchShortcut?: string;
	/** The items of the navigation, when it has a single list. */
	items?: SidebarNavItem[];
	/** Groups with a title for `sections-dividers` and `sections-subheadings`. It replaces `items`. */
	sections?: SidebarNavSection[];
	/** Items fixed at the bottom, such as Settings. */
	footerItems?: Omit<SidebarNavItem, "badge">[];
	/** Featured card above the account: a node, such as the ones of `SidebarCards`. It does not show in `slim`. */
	featured?: ReactNode;
	/** Account card with a menu, at the foot. With `user` too, `account` wins. */
	account?: SidebarNavAccount;
	/** Details of the user at the foot, with the log out button if `onLogout` is passed. */
	user?: AvatarLabelProps;
	/** Called when the log out button in the details of the user is pressed (an addition to the guide). */
	onLogout?: () => void;
	/**
	 * Responsive design: below `lg` it paints a bar with the brand and a button that opens the menu in full screen, the
	 * same one as in `HeaderNav`. In it, all the types are a list whose items unfold.
	 */
	responsive?: boolean;
	/**
	 * With `responsive`: the menu starts open and in its place, without trapping the focus (previews and screenshots).
	 */
	defaultMenuOpen?: boolean;
	/** With `responsive`: whether the menu is open, held by the app. A link inside closes it on its own; a button does not. */
	menuOpen?: boolean;
	/** Called when the menu opens or closes. */
	onMenuOpenChange?: (open: boolean) => void;
	/**
	 * How the items with `children` unfold in `simple`, `sections-dividers` and `sections-subheadings`: `script` (a
	 * button with `aria-expanded`, with the state in React) or `native` (a `<details>` with its `<summary>`, which is
	 * painted on the server and opens and closes without JavaScript). In `dual-tier` and `slim` it is ignored. The
	 * filter of the search field is up to whoever uses the component.
	 * @default "script"
	 */
	disclosure?: "script" | "native";
	/** Texts the component brings, to replace them. */
	labels?: Partial<SidebarNavLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * The same with `disclosure="native"`: a `<details>` with its `<summary>`. It is painted on the server and opens and
 * closes without JavaScript; the browser announces the state of the `<summary>` on its own.
 */
function NativeDisclosure({ item }: { item: SidebarNavItem }) {
	const [open, setOpen] = useOpen(item);
	return (
		<details
			open={open}
			onToggle={(e) => setOpen(e.currentTarget.open)}
			className={cx("group/disclosure", FOLD_DETAILS)}
		>
			<summary
				className={cx(
					ITEM,
					LINK,
					"list-none [&::-webkit-details-marker]:hidden group-open/disclosure:[&_svg]:text-fg-tertiary",
				)}
			>
				<RowContent item={item} chevron="turning" />
			</summary>
			<div className={FOLD_DETAILS_INNER}>
				<ul className="m-0 flex list-none flex-col gap-0.5 p-0 pt-0.5 pl-8">
					{item.children?.map((child, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: fixed list; labels can be nodes
						<li key={i}>
							<Row item={child} />
						</li>
					))}
				</ul>
			</div>
		</details>
	);
}

type ItemKey = ReturnType<typeof keyOf>;

interface NavListProps {
	/** The items of the list. */
	items: SidebarNavItem[];
	/** Shows the narrow version: only icons. */
	slim?: boolean;
	/** `disclosure="native"` in a type with one column: the submenus are `<details>`. */
	native?: boolean;
	/** Two levels or narrow: the items with a submenu choose the second panel. */
	tiered?: { openKey: ItemKey | null; onToggle: (key: ItemKey) => void; panelId: string };
	/** Id of the title of the group, which names the list. */
	labelledBy?: string;
}

function NavList({ items, slim, native, tiered, labelledBy }: NavListProps) {
	return (
		<ul aria-labelledby={labelledBy} className="m-0 flex list-none flex-col gap-0.5 p-0">
			{items.map((item, i) => {
				const key = keyOf(item, i);
				let row: ReactNode;
				if (item.children?.length && tiered) {
					const button = (
						<button
							type="button"
							aria-expanded={tiered.openKey === key}
							aria-controls={tiered.panelId}
							onClick={() => tiered.onToggle(key)}
							className={cx(ITEM, LINK, EXPANDED, slim && SLIM_ITEM)}
						>
							<RowContent item={item} slim={slim} />
						</button>
					);
					row = slim ? (
						<Tooltip title={item.label} placement="right">
							{button}
						</Tooltip>
					) : (
						button
					);
				} else if (item.children?.length) {
					row = native ? <NativeDisclosure item={item} /> : <Disclosure item={item} />;
				} else {
					row = <Row item={item} slim={slim} />;
				}
				return <li key={key}>{row}</li>;
			})}
		</ul>
	);
}

/** The user card of `slim`: only the avatar, with the name for screen readers. */
function SlimUser({ user }: { user: AvatarLabelProps }) {
	const m = useMessages();
	const { name, supporting: _supporting, size: _size, status = "online", labels, ...avatar } = user;
	return (
		<span className="relative flex">
			<Avatar
				size="md"
				status={status}
				{...avatar}
				labels={{ status: status === "offline" ? m.offline : m.online, ...labels }}
			/>
			<span className="sr-only">{name}</span>
		</span>
	);
}

/** The search of the menu, when it is the one of the app that opens. */
function SearchButton({
	label,
	shortcut,
	slim,
	onOpen,
}: {
	label: string;
	shortcut?: string;
	slim?: boolean;
	onOpen: () => void;
}) {
	const closeMenu = useContext(CloseMobileMenu);
	const open = () => {
		closeMenu?.();
		onOpen();
	};
	if (slim)
		return (
			<Tooltip title={label} placement="right">
				<button
					type="button"
					aria-label={label}
					onClick={open}
					className={cx(ITEM, LINK, SLIM_ITEM, "flex-none border-0 bg-transparent")}
				>
					<SearchLg size={24} />
				</button>
			</Tooltip>
		);
	return (
		<button
			type="button"
			onClick={open}
			className={cx(
				controlClasses("md", false),
				"w-full flex-none cursor-pointer border-0 text-left font-body text-md text-placeholder hover:bg-primary_hover focus-visible:outline-none",
			)}
		>
			<SearchLg size={20} className="flex-none text-fg-quaternary" />
			<span className="min-w-0 flex-1 truncate">{label}</span>
			{shortcut ? (
				<span aria-hidden="true" className="flex flex-none">
					<Kbd variant="field">{shortcut}</Kbd>
				</span>
			) : null}
		</button>
	);
}

/** Side navigation of 296px of the apps of the suite: brand, search, sections, settings and user card. */
export function SidebarNav({
	variant = "simple",
	brand,
	mark,
	search: searchProp,
	onSearchChange,
	onOpenSearch,
	searchShortcut,
	items = [],
	sections,
	footerItems,
	featured,
	account,
	user,
	onLogout,
	responsive,
	defaultMenuOpen,
	menuOpen,
	onMenuOpenChange,
	disclosure = "script",
	labels,
	className,
}: SidebarNavProps) {
	const m = useMessages();
	const t = {
		nav: m.mainNav,
		search: m.search,
		logout: m.logout,
		menu: m.openMenu,
		...labels,
	};
	const search = searchProp && !onOpenSearch;
	const slim = variant === "slim";
	const tiered = slim || variant === "dual-tier";
	const sectioned = variant === "sections-dividers" || variant === "sections-subheadings";
	const native = disclosure === "native" && !tiered;
	const all = sectioned && sections ? sections.flatMap((s) => s.items) : items;
	const parents = all
		.map((item, i) => ({ item, key: keyOf(item, i), at: activeAt(item) }))
		.filter(({ item }) => item.children?.length);
	const [openKey, setOpenKey] = useState<ItemKey | null>(
		() => parents.find(({ item, at }) => item.defaultOpen ?? at !== undefined)?.key ?? null,
	);
	// The second panel goes to the one that has the current page, when the page changes
	const here = parents.find(({ at }) => at !== undefined);
	const place = here && `${here.key} ${here.at}`;
	const [wasPlace, setWasPlace] = useState(place);
	if (place !== wasPlace) {
		setWasPlace(place);
		if (here) setOpenKey(here.key);
	}
	const [searching, setSearching] = useState(false);
	const field = useRef<HTMLInputElement>(null);
	const panelId = useId();
	const bodyId = useId();
	const tier = tiered
		? { openKey, onToggle: (key: ItemKey) => setOpenKey((k) => (k === key ? null : key)), panelId }
		: undefined;
	const parent = tiered ? parents.find(({ key }) => key === openKey)?.item : undefined;

	const [query, setQuery] = useState("");
	/** The list, as each type has it. In the mobile menu all are the same: rows that unfold, one under another. */
	const listOf = (mobile?: boolean) =>
		sectioned && sections ? (
			<div
				className={cx(
					"flex flex-col gap-4",
					variant === "sections-dividers" &&
						"[&>*+*]:border-t [&>*+*]:border-secondary [&>*+*]:pt-4",
				)}
			>
				{sections.map((section, i) => {
					const headingId = `${bodyId}-${mobile ? "m" : "s"}${i}`;
					return (
						// biome-ignore lint/suspicious/noArrayIndexKey: fixed list; labels can be nodes
						<div key={i} className="flex flex-col gap-1">
							{section.title ? (
								<h2
									id={headingId}
									className="m-0 px-3 text-xs font-semibold uppercase text-quaternary"
								>
									{section.title}
								</h2>
							) : null}
							<NavList
								items={section.items}
								native={native && !mobile}
								labelledBy={section.title ? headingId : undefined}
							/>
						</div>
					);
				})}
			</div>
		) : (
			<NavList
				items={items}
				slim={slim && !mobile}
				native={native && !mobile}
				tiered={mobile ? undefined : tier}
			/>
		);

	const logout = onLogout ? (
		<Button hierarchy="tertiary" size="sm" iconOnly={LogOut01} label={t.logout} onClick={onLogout} />
	) : null;
	const accountOf = (narrow: boolean) =>
		account ? (
			<Dropdown
				{...account}
				variant={narrow ? "account-avatar" : "account-card-md"}
				label={account.label ?? t.nav}
				className={cx(!narrow && "w-full [&>button]:w-full", account.className)}
			/>
		) : user ? (
			narrow ? (
				<div className="flex flex-col items-center gap-2">
					<SlimUser user={user} />
					{logout}
				</div>
			) : (
				<div className="flex items-center justify-between gap-2 px-2 pt-6 shadow-[inset_0_1px_0_var(--border-secondary)]">
					<AvatarLabel size="md" status="online" {...user} />
					{logout}
				</div>
			)
		) : null;

	const brandBlock = brand ? (
		slim ? (
			<div className="flex size-10 flex-none items-center justify-center overflow-hidden font-display text-lg font-bold text-primary">
				{mark ?? brand}
			</div>
		) : (
			<div
				className={cx(
					"flex flex-none items-center gap-2 px-2 font-display text-lg font-bold text-primary",
					variant === "sections-subheadings" && search && "justify-between pr-0",
				)}
			>
				{variant === "sections-subheadings" && search ? (
					<span className="flex min-w-0 items-center gap-2">{brand}</span>
				) : (
					brand
				)}
				{variant === "sections-subheadings" && search ? (
					<Button
						hierarchy="tertiary"
						size="sm"
						iconOnly={SearchLg}
						label={t.search}
						aria-expanded={searching}
						onClick={() => {
							flushSync(() => setSearching(true));
							field.current?.focus();
						}}
					/>
				) : null}
			</div>
		)
	) : null;

	const behindButton = variant === "sections-subheadings";
	const searchField = (mobile?: boolean) => (
		<Input
			ref={mobile ? undefined : field}
			size="md"
			iconLeading={SearchLg}
			placeholder={t.search}
			aria-label={t.search}
			// The menu paints it again each time it opens: with what was typed, which the app keeps filtering by
			defaultValue={mobile ? query : undefined}
			onChange={(e) => {
				setQuery(e.target.value);
				onSearchChange?.(e.target.value);
			}}
			className="flex-none"
		/>
	);
	const searchButton = (narrow?: boolean) =>
		onOpenSearch ? (
			<SearchButton label={t.search} shortcut={searchShortcut} slim={narrow} onOpen={onOpenSearch} />
		) : null;
	const tierOne = (
		<>
			{brandBlock}
			{searchButton(slim)}
			{search && !slim && (!behindButton || searching) ? searchField() : null}
			{/* What does not fit scrolls here; the margin leaves room for the focus ring */}
			<div className="-m-1 min-h-24 overflow-y-auto p-1">{listOf()}</div>
			<div className={cx("mt-auto flex flex-none flex-col gap-6", slim && "items-center gap-4")}>
				{footerItems ? <NavList items={footerItems} slim={slim} native={native} /> : null}
				{featured && !slim ? featured : null}
				{accountOf(slim)}
			</div>
		</>
	);

	const panel = tiered ? (
		// biome-ignore lint/a11y/useSemanticElements: a fieldset would bring a border and a legend that would have to be removed; it is a group with a name
		<div
			id={panelId}
			role="group"
			aria-label={typeof parent?.label === "string" ? parent.label : undefined}
			hidden={!parent}
			className={cx(
				"flex w-64 flex-col gap-1 overflow-y-auto bg-primary px-4 py-6",
				// `slim` already has its own rounded border: a line would touch its corners
				!slim && "shadow-[inset_1px_0_0_var(--border-secondary)]",
			)}
		>
			{slim && parent ? (
				<h2 className="m-0 px-3 pb-1 text-md font-semibold text-brand-secondary">{parent.label}</h2>
			) : null}
			{parent?.children ? <NavList items={parent.children} /> : null}
		</div>
	) : null;

	const tierOneClass = cx(
		"flex h-full flex-col gap-6 overflow-y-auto bg-primary py-6",
		slim
			? "w-[68px] items-center rounded-2xl px-3 shadow-[inset_0_0_0_1px_var(--border-secondary)]"
			: "w-[296px] px-4",
		sectioned && "rounded-2xl shadow-[inset_0_0_0_1px_var(--border-secondary)]",
		variant === "simple" && "shadow-[inset_-1px_0_0_var(--border-secondary)]",
	);

	if (!tiered && !responsive) {
		// The usual one: a single column
		return (
			<nav
				aria-label={t.nav}
				className={cx(
					"flex h-full w-[296px] flex-col gap-6 overflow-y-auto bg-primary px-4 py-6 font-body",
					sectioned
						? "rounded-2xl shadow-[inset_0_0_0_1px_var(--border-secondary)]"
						: "shadow-[inset_-1px_0_0_var(--border-secondary)]",
					className,
				)}
			>
				{tierOne}
			</nav>
		);
	}

	return (
		<nav
			aria-label={t.nav}
			className={cx("flex h-full font-body", responsive ? "max-lg:flex-col" : null, className)}
		>
			{responsive ? (
				<MobileMenu
					brand={brand}
					label={t.nav}
					openLabel={t.menu}
					inline={defaultMenuOpen}
					open={menuOpen}
					onOpenChange={onMenuOpenChange}
					className="lg:hidden"
					barClassName="bg-primary shadow-[inset_0_-1px_0_var(--border-secondary)]"
				>
					{searchButton()}
					{search && !slim ? searchField(true) : null}
					<div>{listOf(true)}</div>
					{footerItems || (featured && !slim) || account || user ? (
						<div className="mt-auto flex flex-col gap-6">
							{footerItems ? <Rows items={footerItems} /> : null}
							{featured && !slim ? featured : null}
							{accountOf(false)}
						</div>
					) : null}
				</MobileMenu>
			) : null}
			<div className={cx("min-h-0 flex-1", responsive ? "hidden lg:flex" : "flex")}>
				<div className={tierOneClass}>{tierOne}</div>
				{panel}
			</div>
		</nav>
	);
}

// ---------------------------------------------------------------------------------------------------------------
// Featured cards (`Nav featured card`, 1157:90307)

interface CardBase {
	/** With it, the X appears at the top right. */
	onClose?: () => void;
	/** The texts that the card brings. */
	labels?: {
		/** Accessible name of the button that closes the card. @default "Cerrar aviso" */
		close?: string;
	};
	/** White card with an edge instead of the filled gray one. */
	outline?: boolean;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

function Card({ onClose, labels, outline, className, children }: CardBase & { children: ReactNode }) {
	const m = useMessages();
	return (
		<div
			className={cx(
				"relative flex flex-col gap-4 rounded-xl p-4 font-body",
				outline ? "border border-secondary bg-primary" : "bg-secondary",
				className,
			)}
		>
			{onClose ? (
				<CloseButton
					size="sm"
					label={labels?.close ?? m.closeNotice}
					onClick={onClose}
					className="absolute right-1 top-1"
				/>
			) : null}
			{children}
		</div>
	);
}

function CardText({ title, description }: { title?: ReactNode; description?: ReactNode }) {
	if (!title && !description) return null;
	return (
		<div className="flex flex-col gap-1 text-sm">
			{title ? <div className="pr-6 font-semibold text-primary">{title}</div> : null}
			{description ? <div className="text-tertiary">{description}</div> : null}
		</div>
	);
}

export interface SidebarProgressCardProps extends CardBase {
	/** The headline. */
	title: ReactNode;
	/** Supporting text under the title. */
	description?: ReactNode;
	/** From 0 to 100. */
	value: number;
	/**
	 * How the progress is seen.
	 * - `bar`: a bar under the text.
	 * - `circle`: a ring above the text.
	 */
	variant?: "bar" | "circle";
	/** The text buttons at the bottom, such as «Descartar» and «Mejorar plan». */
	actions?: ReactNode;
}

/** Card with progress (`Progress bar` and `Progress circle` of the Figma). */
function ProgressCard({
	title,
	description,
	value,
	variant = "bar",
	actions,
	...card
}: SidebarProgressCardProps) {
	const name = typeof title === "string" ? title : undefined;
	return (
		<Card {...card}>
			{variant === "circle" ? (
				<ProgressCircle value={value} size="xxs" shape="circle" aria-label={name} />
			) : null}
			<CardText title={title} description={description} />
			{variant === "bar" ? <ProgressBar value={value} valuePosition={false} aria-label={name} /> : null}
			{actions ? <div className="flex gap-3">{actions}</div> : null}
		</Card>
	);
}

export interface SidebarNoticeCardProps extends CardBase {
	/** At the top: a `FeaturedIcon`, an avatar, a group of avatars… */
	icon?: ReactNode;
	/** Image or video under the text, with rounded corners, as in the Figma. */
	media?: ReactNode;
	/** The headline. */
	title?: ReactNode;
	/** Supporting text under the title. */
	description?: ReactNode;
	/** Between the text and the buttons: a field, a list, a QR code… */
	children?: ReactNode;
	/** The text buttons at the bottom. */
	actions?: ReactNode;
}

/** Notice or invitation card: image or icon, text, free content and buttons. */
function NoticeCard({ icon, media, title, description, children, actions, ...card }: SidebarNoticeCardProps) {
	return (
		<Card {...card}>
			{icon}
			<CardText title={title} description={description} />
			{media ? <div className="overflow-hidden rounded-md">{media}</div> : null}
			{children}
			{actions ? <div className="flex gap-3">{actions}</div> : null}
		</Card>
	);
}

export interface SidebarUpgradeCardProps extends Omit<CardBase, "outline"> {
	/** Icon of the square at the top. */
	icon?: IconProp;
	/** The headline. */
	title: ReactNode;
	/** Label next to the title («20% OFF»). */
	badge?: ReactNode;
	/** Supporting text under the title. */
	description?: ReactNode;
	/** Text of the full-width button. */
	cta: ReactNode;
	/** Called when the button is pressed. */
	onCta?: () => void;
	/** Where the button goes. With it, the button is a link. */
	href?: string;
}

/** Invitation to upgrade the plan (`Upgrade CTA` of the Figma): white card with icon, label and main button. */
function UpgradeCard({
	icon = Star01,
	title,
	badge,
	description,
	cta,
	onCta,
	href,
	...card
}: SidebarUpgradeCardProps) {
	return (
		<Card {...card} outline>
			<FeaturedIcon icon={icon} variant="modern" color="gray" />
			<div className="flex flex-col gap-1 text-sm">
				<div className="flex items-center gap-1.5 font-semibold text-primary">
					{title}
					{badge ? (
						<Badge size="sm" color="gray">
							{badge}
						</Badge>
					) : null}
				</div>
				{description ? <div className="text-tertiary">{description}</div> : null}
			</div>
			{href ? (
				<Button hierarchy="primary" size="md" className="w-full" href={href}>
					{cta}
				</Button>
			) : (
				<Button hierarchy="primary" size="md" className="w-full" onClick={onCta}>
					{cta}
				</Button>
			)}
		</Card>
	);
}

/**
 * Templates of featured cards for `SidebarNav featured`. The rest of those in the Figma (cookies, referrals, support,
 * event, message, projects, free trial, QR) are made with `Notice` and its slots; see the page of the component. It is
 * an object and not three exports so as not to count as components of the catalogue.
 */
export const SidebarCards = {
	Progress: ProgressCard,
	Notice: NoticeCard,
	Upgrade: UpgradeCard,
};
