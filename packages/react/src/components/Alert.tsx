import { AlertCircle, AlertTriangle, CheckCircle, InfoCircle } from "@untitledui/icons";
import type { ReactNode } from "react";
import { ACTIONS_WRAP } from "../internal/actions.js";
import { cx } from "../internal/cx.js";
import type { IconComponent, IconProp } from "../internal/icon.js";
import { asText, say } from "../internal/say.js";
import type { StatusColor } from "./Badge.js";
import { CloseButton } from "./CloseButton.js";
import { FeaturedIcon } from "./FeaturedIcon.js";

export interface AlertProps {
	/**
	 * The colour goes only on the icon: the text stays in `text-secondary` / `text-tertiary`.
	 * @default "gray"
	 */
	color?: StatusColor;
	/** The headline. */
	title: ReactNode;
	/** Supporting text under the title. */
	description?: ReactNode;
	/** `link-gray` + `link-color` buttons. */
	actions?: ReactNode;
	/** Shows the X to dismiss it. */
	onClose?: () => void;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Name of the X. @default "Descartar" */
		close?: string;
	};
	/**
	 * Its own icon. By default, one that depends on the colour (`alert-circle` for error, `check-circle` for success…).
	 */
	icon?: IconProp;
	/**
	 * Where it sits on the page.
	 * - `floating`: a card with a border and rounded corners, among the content.
	 * - `full`: from side to side, with no rounded corners and only a line below. For the top of a page or a panel.
	 * @default "floating"
	 */
	variant?: "floating" | "full";
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const ICON: Record<StatusColor, IconComponent> = {
	gray: InfoCircle,
	brand: InfoCircle,
	error: AlertCircle,
	warning: AlertTriangle,
	success: CheckCircle,
};

/**
 * Parts that only `Notification` uses: what goes in the place of the icon, the time next to the title and what goes
 * under the text.
 */
export interface AlertBodyExtras {
	/** Content shown in the place of the icon, such as an avatar. */
	lead?: ReactNode;
	/** When it happened, shown next to the title. */
	time?: ReactNode;
	/** Extra content under the description, such as a thumbnail or a link. */
	extra?: ReactNode;
}

/** Classes and content common to Alert and Notification. */
export function alertBody({
	color = "gray",
	title,
	description,
	actions,
	onClose,
	labels,
	icon,
	lead,
	time,
	extra,
}: AlertProps & AlertBodyExtras) {
	return (
		<>
			{lead === undefined ? (
				<FeaturedIcon icon={icon ?? ICON[color]} color={color} size="md" variant="outline" />
			) : (
				lead
			)}
			<div
				className={cx(
					"flex min-w-0 flex-1 flex-col gap-3 pr-8 wrap-break-word",
					// A title on its own is one line against a 40px icon: centred, or it floats at the top
					!description && !actions && !extra && "self-center",
				)}
			>
				<div>
					{time ? (
						<div className="flex flex-wrap items-baseline gap-x-2">
							<div className="min-w-0 text-sm font-semibold text-secondary">{title}</div>
							<div className="text-sm text-quaternary">{time}</div>
						</div>
					) : (
						<div className="text-sm font-semibold text-secondary">{title}</div>
					)}
					{description ? <div className="mt-1 text-sm text-tertiary">{description}</div> : null}
				</div>
				{extra}
				{actions ? <div className={cx("flex gap-x-3 gap-y-2", ACTIONS_WRAP)}>{actions}</div> : null}
			</div>
			{onClose ? (
				<CloseButton
					label={labels?.close ?? asText(say("dismiss"))}
					onClick={onClose}
					className="absolute top-2 right-2"
				/>
			) : null}
		</>
	);
}

/** Classes shared by `Alert` and `Notification`: the box, the gap between icon and text, and the surface. */
export const ALERT_BASE = "relative flex gap-4 p-4 font-body bg-primary_alt";

/**
 * Notice on the page about something that affects what the user is looking at.
 * Errors are announced as `alert`; the rest, as `status`.
 */
export function Alert(props: AlertProps) {
	const { color = "gray", variant = "floating", className } = props;
	return (
		<div
			role={color === "error" ? "alert" : "status"}
			className={cx(
				ALERT_BASE,
				variant === "full"
					? "rounded-none shadow-[inset_0_-1px_0_var(--border-primary)]"
					: "rounded-xl shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)]",
				className,
			)}
		>
			{alertBody(props)}
		</div>
	);
}
