import { DotsVertical } from "@untitledui/icons";
import { isValidElement, type ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Line } from "../internal/line.js";
import { saidLabel, say } from "../internal/say.js";
import { Avatar, type AvatarProps } from "./Avatar.js";
import { Badge, type BadgeColor } from "./Badge.js";
import { Button } from "./Button.js";

export interface CardHeaderProps {
	/** Title of the card (`text-lg` semibold). */
	title: ReactNode;
	/**
	 * Heading level of the title. It only changes the tag, not the look.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Badge next to the title, such as "12 active". */
	badge?: ReactNode;
	/**
	 * Colour of the badge.
	 * @default "brand"
	 */
	badgeColor?: BadgeColor;
	/** A sentence in `text-tertiary` under the title. */
	description?: ReactNode;
	/** Buttons on the right, or below if they do not fit: the main action goes last. */
	actions?: ReactNode;
	/**
	 * Menu of the card: a node, such as a `Dropdown` with `trigger`, instead of the three-dot button of `onMenu`.
	 * `false` hides that button (an extension of the guide, as in `MetricCard`).
	 */
	menu?: boolean | ReactNode;
	/** Paints the three-dot button, and is called when it is pressed. */
	onMenu?: () => void;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Accessible name of the button with three dots. @default "Más opciones" */
		menu?: string;
	};
	/** Avatar of 48px on the left, for the cards of people (props of `Avatar`). */
	avatar?: AvatarProps;
	/**
	 * Bottom line in `border-secondary`.
	 * @default true
	 */
	divider?: boolean;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Header of a card, to put inside `Card`: title with an optional badge, description, actions and menu, with a bottom
 * line. It paints no background: the background is the card's, and so it does not cover its border (often an inner
 * shadow, which goes under the children) or its radius.
 */
export function CardHeader({
	title,
	badge,
	badgeColor = "brand",
	description,
	actions,
	menu,
	onMenu,
	labels,
	avatar,
	className,
	headingLevel = 3,
	divider = true,
}: CardHeaderProps) {
	const Heading = `h${headingLevel}` as "h1";
	return (
		<div
			data-card-part={divider ? "header" : "plain-header"}
			className={cx("flex flex-col gap-[calc(var(--card-pad,1.5rem)-0.25rem)] font-body", className)}
		>
			<div
				className={cx(
					"flex items-start gap-4 px-(--card-pad,1.5rem) pt-[calc(var(--card-pad,1.5rem)-0.25rem)]",
					!divider && "pb-[calc(var(--card-pad,1.5rem)-0.25rem)]",
				)}
			>
				{avatar ? <Avatar size="lg" {...avatar} /> : null}
				{/* The title asks for 192px: if the buttons leave it less, they go to their own row */}
				<div className="flex min-w-0 flex-1 flex-wrap items-start gap-4">
					<div className="flex min-w-0 flex-1 basis-48 flex-col gap-0.5 wrap-anywhere">
						<Heading className="m-0 flex flex-wrap items-center gap-x-2 text-lg font-semibold text-primary text-balance">
							{title}
							{badge != null ? (
								<Badge size="sm" color={badgeColor}>
									{badge}
								</Badge>
							) : null}
						</Heading>
						{description ? (
							<p className="m-0 text-sm text-tertiary text-pretty">{description}</p>
						) : null}
					</div>
					{actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
				</div>
				{menu === true || (menu === undefined && onMenu) ? (
					<Button
						hierarchy="tertiary"
						size="sm"
						iconOnly={DotsVertical}
						label={saidLabel(labels?.menu ?? say("moreOptions"))}
						onClick={onMenu}
					/>
				) : isValidElement(menu) ? (
					menu
				) : null}
			</div>
			{divider ? <Line /> : null}
		</div>
	);
}
