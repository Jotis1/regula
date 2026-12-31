import { ChevronRight, SlashDivider } from "@untitledui/icons";
import { Fragment, type ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { DynIcon, type IconProp, iconSlot } from "../internal/icon.js";
import { Link } from "../internal/link.js";
import { Named } from "../internal/said.js";
import { say } from "../internal/say.js";

/** A step of the path, from the first to the page you are on. */
export interface BreadcrumbItem {
	/** The text of the step. */
	label: string;
	/** Where the step links to. The last step, the current page, has none. */
	href?: string;
	/** Icon instead of the text (the text stays for screen readers). Meant for the first one, `home-line`. */
	icon?: IconProp;
	/** Avatar or logo before the text, for `variant="account"` (the company logo, for example). */
	avatar?: ReactNode;
	/**
	 * A ready-made menu that takes the place of the text, to switch account:
	 * `<Dropdown variant="account-breadcrumb" items={[{ accounts: true }]} accounts={accounts} aria-label="Cuenta" />`.
	 */
	menu?: ReactNode;
}

export type BreadcrumbsDivider = "chevron" | "slash";
export type BreadcrumbsVariant = "text" | "text-line" | "button" | "account";

export interface BreadcrumbsProps {
	/**
	 * Path from the start. The last one is the current page, with no link except in `account`. In `text` and
	 * `text-line` it is painted in `text-brand-secondary`.
	 */
	items: BreadcrumbItem[];
	/**
	 * Separator between items.
	 * @default "chevron"
	 */
	divider?: BreadcrumbsDivider;
	/**
	 * How the path looks.
	 * - `text`: plain links, with the current page in the brand colour.
	 * - `text-line`: the same, between two lines that take the full width.
	 * - `button`: the same links, with the current page on a grey background, like a pressed button.
	 * - `account`: links in a darker text, with no colour for the current page. For steps with avatars and account menus.
	 * @default "text"
	 */
	variant?: BreadcrumbsVariant;
	/**
	 * Name of the navigation for screen readers.
	 * @default "Migas de pan"
	 */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const LIST_BASE =
	"m-0 flex flex-wrap list-none items-center p-0 font-body text-sm font-semibold wrap-anywhere";
const LIST: Record<BreadcrumbsVariant, string> = {
	text: "m-0 flex flex-wrap list-none items-center gap-2 p-0 font-body text-sm font-semibold wrap-anywhere text-quaternary [&_svg]:text-fg-quaternary",
	"text-line": `${LIST_BASE} gap-2 pl-2 text-quaternary max-md:gap-1.5 [&_svg]:text-fg-quaternary`,
	button: `${LIST_BASE} gap-1 text-quaternary max-md:gap-0.5 [&_svg]:text-fg-quaternary`,
	account: `${LIST_BASE} gap-2 text-primary max-md:gap-1.5 [&_svg]:text-fg-quaternary`,
};
const CRUMB = "inline-flex items-center rounded-md px-2 py-1";
const BUTTON_CRUMB = "inline-flex items-center rounded-md px-2 py-1";
const LINK =
	"text-inherit no-underline transition-colors duration-100 hover:bg-primary_hover hover:text-tertiary_hover focus-visible:shadow-focus-ring focus-visible:outline-none";

/** Navigation path above the page title. */
export function Breadcrumbs({
	items,
	divider = "chevron",
	variant = "text",
	className,
	...rest
}: BreadcrumbsProps) {
	const account = variant === "account";
	const button = variant === "button";
	const crumb = button ? BUTTON_CRUMB : CRUMB;
	return (
		<Named
			as="nav"
			aria-label={rest["aria-label"] ?? say("breadcrumbs")}
			className={
				cx(variant === "text-line" && "border-y border-secondary py-2", className) || undefined
			}
		>
			<ol className={LIST[variant]}>
				{items.map((item, i) => {
					const last = i === items.length - 1;
					const content =
						item.icon && !last ? (
							<>
								{iconSlot(item.icon, 20)}
								<span className="sr-only">{item.label}</span>
							</>
						) : (
							item.label
						);
					const current = button
						? cx(crumb, "bg-primary_hover text-tertiary_hover")
						: cx(crumb, "text-brand-secondary");
					const sameText = account ? cx(crumb, "text-primary", item.avatar && "gap-2") : crumb;
					let node: ReactNode;
					if (item.menu) {
						node = item.menu;
					} else if (last && !account) {
						node = (
							<span aria-current="page" className={current}>
								{item.label}
							</span>
						);
					} else if (item.href) {
						node = (
							<Link
								href={item.href}
								aria-current={last ? "page" : undefined}
								className={cx(sameText, LINK)}
							>
								{item.avatar}
								{content}
							</Link>
						);
					} else {
						node = (
							<span aria-current={last ? "page" : undefined} className={sameText}>
								{item.avatar}
								{content}
							</span>
						);
					}
					return (
						// biome-ignore lint/suspicious/noArrayIndexKey: the path is a fixed list; the labels can repeat
						<Fragment key={i}>
							{i > 0 ? (
								<li aria-hidden="true" className="flex">
									<DynIcon
										icon={divider === "slash" ? SlashDivider : ChevronRight}
										size={16}
									/>
								</li>
							) : null}
							<li className="flex">{node}</li>
						</Fragment>
					);
				})}
			</ol>
		</Named>
	);
}
