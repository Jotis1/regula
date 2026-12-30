// Templates of the HeaderNav menus (design: «paneles con plantillas exportadas»). They are exported together in the
// `NavMenu` object (`NavMenu.Item`, `NavMenu.Section`, `NavMenu.Card`), like `SidebarCards`.
import type { ReactNode } from "react";
import { cx } from "./cx.js";
import { type IconProp, iconSlot } from "./icon.js";
import { Link } from "./link.js";
import { PHOTO_FILL } from "./photo.js";

// Inside the mobile menu (`data-nav-rows`, in `HeaderNav`) the items look like any other row of it (`nav-rows.tsx`): one menu,
// one style. It is CSS and not a context because these templates also work in a server component.
const ROW =
	"in-data-nav-rows:items-center in-data-nav-rows:rounded-md in-data-nav-rows:px-3 in-data-nav-rows:py-2 in-data-nav-rows:text-md in-data-nav-rows:font-semibold in-data-nav-rows:text-secondary in-data-nav-rows:hover:bg-primary_hover in-data-nav-rows:hover:text-secondary_hover";
const ROW_ICON =
	"in-data-nav-rows:size-5 in-data-nav-rows:bg-transparent in-data-nav-rows:p-0 in-data-nav-rows:text-fg-quaternary in-data-nav-rows:shadow-none in-data-nav-rows:[&_svg]:size-5";

export interface NavMenuItemProps {
	href: string;
	/** `_blank` opens the link in another tab, and a screen reader says so. */
	target?: string;
	title: ReactNode;
	/** One or two lines under the title. They do not appear in the mobile menu. */
	description?: ReactNode;
	/** Icon of 24 in the brand color: a component or a node. */
	icon?: IconProp;
	/**
	 * `plain` the icon on its own - `boxed` inside a box of 40 with a border (the four-column menus of the Figma).
	 * @default "plain"
	 */
	iconVariant?: "plain" | "boxed";
	/** After the title, such as «¡Contratamos!» or «Nuevo». */
	badge?: ReactNode;
	className?: string;
}

/**
 * Item of a `HeaderNav` menu (Figma `_Nav menu item`): icon, title and description, or only the title as a short link.
 * It is a link with the `bg-primary_hover` background on hover.
 */
export function NavMenuItem({
	href,
	target,
	title,
	description,
	icon,
	iconVariant = "plain",
	badge,
	className,
}: NavMenuItemProps) {
	const short = !description && !icon;
	return (
		<Link
			href={href}
			target={target}
			className={cx(
				"flex gap-3 rounded-lg font-body no-underline transition-colors duration-100 hover:bg-primary_hover focus-visible:shadow-focus-ring focus-visible:outline-none",
				short
					? "px-0 py-1.5 text-md font-semibold text-tertiary hover:bg-transparent hover:text-tertiary_hover"
					: "p-3",
				ROW,
				className,
			)}
		>
			{icon ? (
				iconVariant === "boxed" ? (
					<span
						className={cx(
							"flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-fg-secondary shadow-[var(--shadow-xs-skeuomorphic),inset_0_0_0_1px_var(--border-primary)]",
							ROW_ICON,
						)}
					>
						{iconSlot(icon, 20)}
					</span>
				) : (
					<span className={cx("flex shrink-0 pt-0.5 text-fg-brand-primary", ROW_ICON)}>
						{iconSlot(icon, 24)}
					</span>
				)
			) : null}
			{short ? (
				title
			) : (
				<span className="flex min-w-0 flex-col gap-1">
					<span className="flex flex-wrap items-center gap-2 text-md font-semibold text-primary in-data-nav-rows:text-inherit">
						{title}
						{badge}
					</span>
					{description ? (
						<span className="text-sm text-tertiary in-data-nav-rows:hidden">{description}</span>
					) : null}
				</span>
			)}
		</Link>
	);
}

export interface NavMenuSectionProps {
	/** Title of the column, in the brand color. */
	title?: ReactNode;
	/** Link to the right of the title («Todos los tutoriales»). */
	action?: ReactNode;
	children: ReactNode;
	className?: string;
}

/** A column of a menu: its title and the items, in a list. */
export function NavMenuSection({ title, action, children, className }: NavMenuSectionProps) {
	return (
		<section className={cx("flex min-w-0 flex-col gap-2 font-body in-data-nav-rows:gap-0.5", className)}>
			{title || action ? (
				<div className="flex items-center justify-between gap-3 in-data-nav-rows:px-3 in-data-nav-rows:py-1">
					{title ? (
						<h3 className="m-0 text-sm font-semibold text-brand-secondary in-data-nav-rows:font-medium in-data-nav-rows:text-quaternary">
							{title}
						</h3>
					) : (
						<span />
					)}
					{action}
				</div>
			) : null}
			<div className="flex flex-col gap-0.5">{children}</div>
		</section>
	);
}

export interface NavMenuCardProps {
	href?: string;
	/** `_blank` opens the link in another tab, and a screen reader says so. */
	target?: string;
	/** The image or the drawing of the card (the package does not bring photos). */
	media?: ReactNode;
	title: ReactNode;
	description?: ReactNode;
	/** Actions under the text: «Descartar», «Ver vídeo»… */
	actions?: ReactNode;
	/**
	 * `vertical` the image at the top (the featured card) - `horizontal` the image on the left (posts and videos).
	 * @default "vertical"
	 */
	layout?: "vertical" | "horizontal";
	className?: string;
}

/**
 * Card of a `HeaderNav` menu (Figma `_Nav menu card`): a piece of news, a blog post or a video, with its image. With
 * `href`, the title is the link.
 */
export function NavMenuCard({
	href,
	target,
	media,
	title,
	description,
	actions,
	layout = "vertical",
	className,
}: NavMenuCardProps) {
	const horizontal = layout === "horizontal";
	return (
		<article
			className={cx(
				"relative flex gap-3 rounded-lg font-body",
				horizontal ? "flex-row items-start p-2 hover:bg-primary_hover" : "flex-col",
				className,
			)}
		>
			{media ? (
				<div
					className={cx(
						"relative shrink-0 overflow-hidden rounded-md bg-tertiary",
						PHOTO_FILL,
						horizontal ? "h-20 w-34" : "aspect-[3/2] w-full",
					)}
				>
					{media}
				</div>
			) : null}
			<div className="flex min-w-0 flex-col gap-1">
				<p className="m-0 line-clamp-2 text-sm font-semibold text-primary">
					{href ? (
						<Link
							href={href}
							target={target}
							className="text-inherit no-underline after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:shadow-focus-ring"
						>
							{title}
						</Link>
					) : (
						title
					)}
				</p>
				{description ? <p className="m-0 line-clamp-2 text-sm text-tertiary">{description}</p> : null}
				{actions ? <div className="relative mt-2 flex items-center gap-3">{actions}</div> : null}
			</div>
		</article>
	);
}

/** The templates of the `HeaderNav` menus. */
export const NavMenu = { Item: NavMenuItem, Section: NavMenuSection, Card: NavMenuCard };
