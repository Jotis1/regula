import { ArrowLeft } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Line } from "../internal/line.js";
import { Link } from "../internal/link.js";
import { said, say } from "../internal/say.js";
import { type BreadcrumbItem, Breadcrumbs } from "./Breadcrumbs.js";

/** The line below. Some `underline` tabs inside already draw one from side to side. */
const OwnLine = () => (
	<div className="group-has-[[data-tabs-line]]/header:hidden">
		<Line />
	</div>
);

export interface PageHeaderProps {
	/** Title of the page, in Bricolage Grotesque 30/38 semibold. */
	title: ReactNode;
	/**
	 * Heading level of the title. It only changes the tag, not the look: use another one when the header goes inside a
	 * page that already has its `<h1>`.
	 * @default 1
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** A sentence in `text-tertiary` under the title. */
	description?: ReactNode;
	/** Path above the title (`Breadcrumbs`). */
	breadcrumbs?: BreadcrumbItem[];
	/** Buttons on the right: the main action goes last. */
	actions?: ReactNode;
	/** What goes under the title, such as some `Tabs`. */
	children?: ReactNode;
	/**
	 * Bottom line in `border-secondary`.
	 * @default true
	 */
	divider?: boolean;
	/**
	 * Avatar next to the title (of a person or an account), such as an `Avatar`. With `banner`, it sits over its bottom
	 * edge; without it, it goes on the left of the title, as in Figma (`Page header`, `1239:122640`).
	 */
	avatar?: ReactNode;
	/** Cover band above everything: `true` paints the brand gradient; it also takes a node (an image). */
	banner?: boolean | ReactNode;
	/** Everything centred: breadcrumbs, avatar, title, description and actions. */
	centered?: boolean;
	/** On narrow screens, a "Volver" link in place of the breadcrumbs. */
	back?: { href: string; label?: string };
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Name of the path for screen readers. @default "Migas de pan" */
		breadcrumbs?: string;
	};
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Each crumb has 8px at its sides for its background: without them, the first one starts where the title. */
const CRUMBS = "-ml-2";

/** Header of an app page: breadcrumbs, title, description, actions and bottom line. */
export function PageHeader({
	title,
	description,
	breadcrumbs,
	actions,
	children,
	divider = true,
	avatar,
	banner,
	centered,
	back,
	labels,
	headingLevel = 1,
	className,
}: PageHeaderProps) {
	const Heading = `h${headingLevel}` as "h1";
	const hasBanner = !!banner;
	const crumbs = breadcrumbs ? (
		<div className={cx(back && "@max-md:hidden", centered && "flex justify-center")}>
			<Breadcrumbs
				items={breadcrumbs}
				aria-label={labels?.breadcrumbs}
				className={centered ? undefined : CRUMBS}
			/>
		</div>
	) : null;
	const backLink = back ? (
		<Link
			href={back.href}
			className={cx(
				"inline-flex w-fit items-center gap-1 rounded-sm text-sm font-semibold text-tertiary no-underline hover:text-tertiary_hover focus-visible:shadow-focus-ring focus-visible:outline-none @md:hidden [&_svg]:text-fg-quaternary",
				centered && "self-center",
			)}
		>
			<ArrowLeft size={16} />
			{said(back.label ?? say("back"))}
		</Link>
	) : null;
	const avatarNode = avatar ? (
		<div
			className={cx(
				"flex-none [&>*]:shadow-[0_0_0_4px_var(--bg-primary)]",
				hasBanner && "-mt-16 @max-md:-mt-12",
				centered && "self-center",
			)}
		>
			{avatar}
		</div>
	) : null;
	const text = (
		<div className={cx("min-w-0 wrap-anywhere", centered && "text-center")}>
			<Heading className="m-0 font-display text-display-sm font-semibold text-primary @max-md:text-display-xs text-balance">
				{title}
			</Heading>
			{description ? (
				<p className="mt-1 mb-0 text-md text-tertiary text-pretty">{description}</p>
			) : null}
		</div>
	);
	const actionsNode = actions ? (
		<div className={cx("flex flex-wrap items-center gap-3", centered && "justify-center")}>{actions}</div>
	) : null;
	return (
		<header className={cx("group/header @container flex w-full flex-col gap-5 font-body", className)}>
			{hasBanner ? (
				<div
					aria-hidden={banner === true ? "true" : undefined}
					className="h-40 overflow-hidden rounded-xl bg-[linear-gradient(180deg,var(--utility-brand-200),var(--utility-pink-200))] @max-md:h-28"
				>
					{banner === true ? null : banner}
				</div>
			) : null}
			<div className={cx("flex flex-col gap-5", hasBanner && "px-8 @max-md:px-4")}>
				{centered ? (
					<div className="flex flex-col items-center gap-4">
						{avatarNode}
						{crumbs}
						{backLink}
						{text}
						{actionsNode}
						{children ?? null}
					</div>
				) : (
					<>
						{/* Without a banner, the breadcrumbs go above the avatar row; with a banner, on its right, like the Figma */}
						{hasBanner ? null : crumbs}
						{hasBanner ? null : backLink}
						<div
							className={cx(
								"flex items-start gap-5",
								hasBanner && avatar && "@max-md:flex-col",
							)}
						>
							{avatarNode}
							<div className="flex min-w-0 flex-1 flex-col gap-3">
								{hasBanner ? crumbs : null}
								{hasBanner ? backLink : null}
								<div className="flex flex-wrap items-start justify-between gap-4 @max-md:flex-col">
									{text}
									{actionsNode}
								</div>
							</div>
						</div>
						{children ?? null}
					</>
				)}
				{divider ? <OwnLine /> : null}
			</div>
		</header>
	);
}
