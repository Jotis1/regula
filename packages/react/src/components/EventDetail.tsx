"use client";

import { Edit01, MarkerPin01, Trash01 } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { type BadgeColor, COLOR } from "./Badge.js";
import { ButtonUtility } from "./ButtonUtility.js";
import { CloseButton } from "./CloseButton.js";
import { useMessages } from "./RegulaMessages.js";

/** A group of the detail, set apart from the others by the space around it. */
export interface EventDetailSection {
	/** What the group is, for a screen reader: "Personas", "Archivos". It is not seen. */
	name: string;
	/** A text over the group, only when it says something the group does not: "Van 3 de 4". */
	label?: ReactNode;
	/** What the group holds. */
	content: ReactNode;
}

export interface EventDetailProps {
	/** What the event is called. */
	title: ReactNode;
	/** The icon of the kind of event. Decorative: what it says has to be in the title too. */
	icon?: IconProp;
	/**
	 * Colour of the icon, the one of the event in the calendar.
	 * @default "gray"
	 */
	color?: BadgeColor;
	/** When it starts, as `09:30`: the largest text. Without it, the day takes its place. */
	time?: ReactNode;
	/** When it ends. It goes next to `time`. */
	endTime?: ReactNode;
	/** The day, written out, under the time. */
	date?: ReactNode;
	/** Where it is, next to a pin. It can be a link to the map. */
	place?: ReactNode;
	/** A picture over the title, at full width. */
	media?: ReactNode;
	/** The main thing to do with the event, such as joining the call. */
	actions?: ReactNode;
	/** Shows the button to edit, and is called when it is pressed. */
	onEdit?: () => void;
	/** Shows the button to delete, and is called when it is pressed. */
	onDelete?: () => void;
	/** Shows the X, and is called when it is pressed. */
	onClose?: () => void;
	/** The rest of the event, in groups: people, files, tasks. */
	sections?: EventDetailSection[];
	/**
	 * Level of the heading of the title. It does not change how it looks.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Texts the component brings, to replace them. */
	labels?: { edit?: string; delete?: string; close?: string; to?: string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** One event, with the pieces it has: when it is comes first, and what a piece says needs no label. */
export function EventDetail({
	title,
	icon,
	color = "gray",
	time,
	endTime,
	date,
	place,
	media,
	actions,
	onEdit,
	onDelete,
	onClose,
	sections = [],
	headingLevel = 3,
	labels,
	className,
}: EventDetailProps) {
	const m = useMessages();
	const t = { edit: m.editEvent, delete: m.deleteEvent, close: m.close, to: m.timeTo, ...labels };
	const Heading = `h${headingLevel}` as "h3";
	return (
		<div className={cx("flex min-w-0 flex-col gap-7 p-5 font-body text-sm text-secondary", className)}>
			<div className="flex min-w-0 flex-col gap-4">
				{icon || onEdit || onDelete || onClose ? (
					<div className="flex items-center gap-1">
						{icon ? (
							<span
								aria-hidden="true"
								className={cx(
									"inline-flex size-8 flex-none items-center justify-center rounded-lg",
									COLOR[color].badge,
								)}
							>
								{iconSlot(icon, 18)}
							</span>
						) : null}
						<div className="-mr-2 ml-auto flex items-center">
							{onEdit ? (
								<ButtonUtility
									icon={Edit01}
									label={t.edit}
									hierarchy="tertiary"
									onClick={onEdit}
								/>
							) : null}
							{onDelete ? (
								<ButtonUtility
									icon={Trash01}
									label={t.delete}
									hierarchy="tertiary"
									onClick={onDelete}
								/>
							) : null}
							{onClose ? <CloseButton label={t.close} onClick={onClose} /> : null}
						</div>
					</div>
				) : null}
				{media}
				<div className="wrap-anywhere">
					<Heading className="m-0 text-md font-semibold text-secondary">{title}</Heading>
					{time ? (
						<p className="m-0 mt-1 text-display-sm font-bold text-primary tabular-nums">
							{time}
							{endTime ? (
								<>
									{" "}
									<span className="text-xl font-medium text-tertiary">{t.to}</span>{" "}
									{endTime}
								</>
							) : null}
						</p>
					) : null}
					{date ? (
						<p
							className={cx(
								"m-0 font-semibold text-primary",
								time ? "mt-0.5 text-md" : "mt-1 text-xl",
							)}
						>
							{date}
						</p>
					) : null}
				</div>
				{place ? (
					<div className="flex items-start gap-2 font-semibold wrap-anywhere">
						<MarkerPin01
							size={20}
							aria-hidden="true"
							className="-ml-0.5 flex-none text-fg-quaternary"
						/>
						{place}
					</div>
				) : null}
				{actions}
			</div>
			{sections.map(({ name, label, content }) => (
				<section key={name} aria-label={name} className="flex min-w-0 flex-col gap-3">
					{label ? <p className="m-0 font-semibold text-primary">{label}</p> : null}
					{content}
				</section>
			))}
		</div>
	);
}
