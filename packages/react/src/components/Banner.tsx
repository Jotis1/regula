"use client";

import { type ReactNode, useEffect, useState } from "react";
import { ACTIONS_WRAP } from "../internal/actions.js";
import { cx } from "../internal/cx.js";
import type { IconProp } from "../internal/icon.js";
import { Button } from "./Button.js";
import { CloseButton } from "./CloseButton.js";
import { FeaturedIcon } from "./FeaturedIcon.js";
import { Input } from "./Input.js";
import { useMessages } from "./RegulaMessages.js";

/** The email field of a banner. */
export interface BannerEmail {
	/** What the empty field reads. @default "Tu correo" */
	placeholder?: string;
	/** Text under the field, such as "You can unsubscribe whenever you want." */
	hint?: ReactNode;
	/** Called with the address when the form is submitted. */
	onSubmit?: (value: string) => void;
}

/** The texts that the component brings, to replace or translate them. */
export interface BannerLabels {
	/** The units of the countdown, under each figure. */
	countdownUnits: { days: string; hours: string; minutes: string; seconds: string };
	/** What screen readers read in the countdown. */
	countdown: (days: number, hours: number, minutes: number, seconds: number) => string;
	/** Name of the X. @default "Cerrar aviso" */
	close: string;
	/** The button of the email field. @default "Suscribirme" */
	submit: string;
}

export interface BannerProps {
	/** The headline. */
	title: ReactNode;
	/** Supporting text under the title. */
	description?: ReactNode;
	/** Featured icon of 48px: `modern` in the default theme and `light` in `brand`. */
	icon?: IconProp;
	/** Buttons shown next to the text. */
	actions?: ReactNode;
	/** Email field of 360px with a button, to collect subscriptions. */
	email?: BannerEmail;
	/** Target date of a countdown (days, hours, minutes and seconds). */
	countdown?: Date;
	/** Freezes the clock of the countdown at this date (screenshots and previews). */
	now?: Date;
	/**
	 * `default`: `bg-secondary`. `brand`: `bg-brand-section_subtle` with `on-brand` texts.
	 * @default "default"
	 */
	theme?: "default" | "brand";
	/**
	 * Where it sits on the page.
	 * - `floating`: a card with rounded corners and a shadow, apart from the edges.
	 * - `full`: from side to side, against the top edge, with no rounded corners.
	 * @default "floating"
	 */
	variant?: "floating" | "full";
	/** One line, centred and without an icon. */
	slim?: boolean;
	/** Shows the X. A banner can always be dismissed, unless the notice really blocks something. */
	onClose?: () => void;
	/** Name of the region. By default, the title if it is text, or "Aviso". */
	"aria-label"?: string;
	/** The texts that the component brings, to replace or translate them. */
	labels?: Partial<BannerLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const pad2 = (n: number) => String(n).padStart(2, "0");

function Countdown({
	to,
	now,
	brand,
	labels,
}: {
	to: Date;
	now?: Date;
	brand: boolean;
	labels?: Partial<BannerLabels>;
}) {
	const m = useMessages();
	const [tick, setTick] = useState(() => Date.now());
	useEffect(() => {
		if (now) return;
		const t = setInterval(() => setTick(Date.now()), 1000);
		return () => clearInterval(t);
	}, [now]);
	const s = Math.max(0, Math.floor((to.getTime() - (now ? now.getTime() : tick)) / 1000));
	const days = Math.floor(s / 86400);
	const hours = Math.floor((s % 86400) / 3600);
	const minutes = Math.floor((s % 3600) / 60);
	const seconds = s % 60;
	const units = labels?.countdownUnits ?? m.countdownUnits;
	const parts: [string, number][] = [
		[units.days, days],
		[units.hours, hours],
		[units.minutes, minutes],
		[units.seconds, seconds],
	];
	return (
		<div
			role="timer"
			// Without `now`, server and browser can be a second apart
			suppressHydrationWarning
			aria-label={(labels?.countdown ?? m.countdown)(days, hours, minutes, seconds)}
			className="flex shrink-0 gap-2"
		>
			{parts.map(([unit, n]) => (
				<div
					key={unit}
					aria-hidden="true"
					className={cx(
						"flex min-w-12 flex-col items-center rounded-lg px-1.5 py-1",
						brand
							? "bg-fg-white/10 shadow-[inset_0_0_0_1px_var(--border-brand_alt)]"
							: "bg-primary shadow-[inset_0_0_0_1px_var(--border-secondary)]",
					)}
				>
					<span
						suppressHydrationWarning
						className={cx(
							"text-lg font-semibold tabular-nums",
							brand ? "text-primary_on-brand" : "text-primary",
						)}
					>
						{pad2(n)}
					</span>
					<span
						className={cx(
							"text-xs font-medium",
							// In brand, white and not tertiary_on-brand: on the cell the latter gave 4.4:1
							// (the user's decision)
							brand ? "text-primary_on-brand" : "text-tertiary",
						)}
					>
						{unit}
					</span>
				</div>
			))}
		</div>
	);
}

/**
 * Full-width or floating notice to announce something to the whole app: news, maintenance, email capture, countdown.
 * One at a time. In little space it stacks and hides the icon.
 */
export function Banner({
	title,
	description,
	icon,
	actions,
	email,
	countdown,
	now,
	theme = "default",
	variant = "floating",
	slim,
	onClose,
	labels,
	className,
	...rest
}: BannerProps) {
	const m = useMessages();
	const brand = theme === "brand";
	const [value, setValue] = useState("");
	const mail = email ? { placeholder: m.yourEmail, ...email } : null;

	return (
		<section
			aria-label={rest["aria-label"] ?? (typeof title === "string" ? title : m.notice)}
			className={cx(
				// It stacks by the width it has, not by the window's
				"@container w-full font-body",
				brand ? "bg-brand-section_subtle" : "bg-secondary",
				variant === "floating"
					? cx(
							"rounded-xl",
							brand
								? "shadow-[inset_0_0_0_1px_var(--border-brand_alt),var(--shadow-lg)]"
								: "shadow-[inset_0_0_0_1px_var(--border-secondary_alt),var(--shadow-lg)]",
						)
					: brand
						? "shadow-[inset_0_-1px_0_var(--border-brand_alt)]"
						: "shadow-[inset_0_-1px_0_var(--border-secondary_alt)]",
				className,
			)}
		>
			<div
				className={cx(
					"relative flex items-center gap-4 @max-[720px]:flex-wrap",
					// In little space the banner stacks (the narrow one keeps its padding and its centred X, as in the
					// guide)
					!slim && "@max-[720px]:p-4",
					variant === "full"
						? "mx-auto max-w-[var(--container-max-width-desktop)] px-8 py-3"
						: "p-3",
					// On both sides, so that the text stays in the middle
					slim && cx("justify-center py-3", onClose ? "px-12" : "px-4"),
				)}
			>
				{icon && !slim ? (
					<FeaturedIcon
						icon={icon}
						variant={brand ? "light" : "modern"}
						size="lg"
						color={brand ? "brand" : "gray"}
						className="@max-[720px]:hidden"
					/>
				) : null}
				<div
					className={cx(
						"flex min-w-0 flex-wrap gap-x-1.5 text-sm wrap-anywhere",
						slim ? "flex-initial" : "flex-1 @max-[720px]:basis-[calc(100%-48px)]",
						// The X is over the corner when it stacks
						!slim && onClose && "@max-[720px]:pr-8",
					)}
				>
					<span className={cx("font-semibold", brand ? "text-primary_on-brand" : "text-secondary")}>
						{title}
					</span>
					{description ? (
						<span className={brand ? "text-tertiary_on-brand" : "text-tertiary"}>
							{description}
						</span>
					) : null}
				</div>
				{countdown ? <Countdown labels={labels} to={countdown} now={now} brand={brand} /> : null}
				{mail ? (
					<form
						className="flex w-[360px] max-w-full shrink-0 flex-wrap gap-3 @max-[720px]:w-full"
						onSubmit={(e) => {
							e.preventDefault();
							mail.onSubmit?.(value);
						}}
					>
						<Input
							type="email"
							required
							size="sm"
							placeholder={mail.placeholder}
							aria-label={mail.placeholder}
							value={value}
							onChange={(e) => setValue(e.target.value)}
							className="min-w-0 flex-1"
						/>
						<Button type="submit" size="sm" hierarchy={brand ? "secondary" : "primary"}>
							{labels?.submit ?? m.subscribe}
						</Button>
						{mail.hint ? (
							<p
								className={cx(
									"m-0 w-full text-xs",
									brand ? "text-tertiary_on-brand" : "text-tertiary",
								)}
							>
								{mail.hint}
							</p>
						) : null}
					</form>
				) : null}
				{actions ? (
					<div
						className={cx(
							"flex gap-3",
							ACTIONS_WRAP,
							slim ? "min-w-0 justify-center" : "shrink-0 @max-[720px]:w-full",
						)}
					>
						{actions}
					</div>
				) : null}
				{onClose ? (
					<CloseButton
						label={labels?.close ?? m.closeNotice}
						onClick={onClose}
						className={cx(
							"shrink-0",
							slim
								? "absolute top-1/2 right-2 -translate-y-1/2"
								: "@max-[720px]:absolute @max-[720px]:top-2 @max-[720px]:right-2",
							brand &&
								"text-tertiary_on-brand hover:bg-fg-white/10 hover:text-primary_on-brand",
						)}
					/>
				) : null}
			</div>
		</section>
	);
}
