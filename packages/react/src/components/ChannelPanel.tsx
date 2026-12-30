import { type ReactNode, useId } from "react";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { keyText, STREAM_ROOT, stableKeys, TABULAR } from "../internal/stream.js";
import { Button, type ButtonHierarchy } from "./Button.js";

/** A row of the panel: a name and its value. */
export interface ChannelPanelRow {
	/** What the row measures, such as `Followers`. */
	label: ReactNode;
	/** Its value. */
	value: ReactNode;
}

/** The link or button at the end of the panel. */
export interface ChannelPanelAction {
	/** The text of the action. */
	label: ReactNode;
	/** Where the action goes. Without it, the action is a button. */
	href?: string;
	/** Icon after the text. */
	icon?: IconProp;
	/** How much the button stands out, as in `Button`. @default "secondary" */
	hierarchy?: ButtonHierarchy;
	/** Without `href`, what the button does (an extension of the guide). */
	onClick?: () => void;
}

export interface ChannelPanelProps {
	/** In Bricolage Grotesque 24/32 semibold. */
	title: ReactNode;
	/** Icon shown next to the title. */
	icon?: IconProp;
	/** Paragraphs; no more than four lines each. */
	children?: ReactNode;
	/** Rows of data: schedule, short rules or links. */
	rows?: ChannelPanelRow[];
	/** A single action, at full width. */
	action?: ChannelPanelAction;
	/**
	 * Twitch asks for a width of 320px (export at 640px, 2x).
	 * @default 320
	 */
	width?: number | string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Panel de 320px para la página del canal de Twitch, siempre en oscuro. */
export function ChannelPanel({ title, icon, children, rows, action, width, className }: ChannelPanelProps) {
	const titleId = useId();
	const keys = stableKeys(rows ?? [], (r) => `${keyText(r.label)}|${keyText(r.value)}`);
	return (
		<section
			aria-labelledby={titleId}
			className={cx(
				STREAM_ROOT,
				"max-w-full rounded-xl border border-secondary bg-primary_alt p-6",
				width == null && "w-[320px]",
				className,
			)}
			style={width == null ? undefined : { width }}
		>
			<header className="flex items-center gap-3">
				{icon ? (
					<span className="inline-flex size-9 flex-none items-center justify-center rounded-lg bg-tertiary text-fg-secondary">
						{iconSlot(icon, 20)}
					</span>
				) : null}
				<h3
					id={titleId}
					className="m-0 min-w-0 font-display text-display-xs font-semibold wrap-anywhere text-primary text-balance"
				>
					{title}
				</h3>
			</header>
			{children ? (
				<div className="mt-3 text-md wrap-anywhere text-secondary [&_p]:mb-2 [&_p]:last:mb-0">
					{children}
				</div>
			) : null}
			{rows?.length ? (
				<dl className="mt-1 mb-0">
					{rows.map((r, i) => (
						<div
							key={keys[i]}
							className="flex justify-between gap-4 border-t border-secondary py-3 text-md first:border-t-0 last:pb-0"
						>
							<dt className="text-tertiary">{r.label}</dt>
							<dd
								className={cx(
									TABULAR,
									"m-0 text-right font-medium wrap-anywhere text-primary",
								)}
							>
								{r.value}
							</dd>
						</div>
					))}
				</dl>
			) : null}
			{action ? (
				<div className="mt-4">
					{action.href ? (
						<Button
							hierarchy={action.hierarchy ?? "secondary"}
							size="md"
							href={action.href}
							iconTrailing={action.icon}
							className="w-full"
						>
							{action.label}
						</Button>
					) : (
						<Button
							hierarchy={action.hierarchy ?? "secondary"}
							size="md"
							iconTrailing={action.icon}
							onClick={action.onClick}
							className="w-full"
						>
							{action.label}
						</Button>
					)}
				</div>
			) : null}
		</section>
	);
}
