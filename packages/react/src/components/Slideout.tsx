"use client";

import { type ReactNode, useId } from "react";
import { cx } from "../internal/cx.js";
import type { IconProp } from "../internal/icon.js";
import { Layer } from "../internal/layer.js";
import { LayerActions, LayerBody } from "../internal/layer-parts.js";
import { CloseButton } from "./CloseButton.js";
import { FeaturedIcon } from "./FeaturedIcon.js";
import { useMessages } from "./RegulaMessages.js";

export interface SlideoutProps {
	/**
	 * Visible. When it changes to `false` it leaves with its animation: to see it, keep it mounted and change `open`.
	 * @default true
	 */
	open?: boolean;
	/** The headline. */
	title: ReactNode;
	/** Supporting text under the title. */
	description?: ReactNode;
	/** Content: a detail or a form. It scrolls if it does not fit. */
	children?: ReactNode;
	/** Buttons of the footer, aligned to the right. */
	actions?: ReactNode;
	/** Featured icon (`modern`, grey) to the left of the title, as in several types of the Figma. */
	icon?: IconProp;
	/** On the left of the footer, opposite the buttons: "Save filter", "Embed code", "Are you going?"… */
	footerStart?: ReactNode;
	/** Closes with the X, Escape or a click outside. Without it there is no X and the panel cannot be dismissed. */
	onClose?: () => void;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Accessible name of the close button. @default "Cerrar" */
		close?: string;
	};
	/**
	 * Maximum width of the panel.
	 * @default 400
	 */
	width?: number | string;
	/**
	 * Side the panel comes out of: from the right, from the left or from the bottom, as a full-width sheet as tall as
	 * its content up to 85% of the screen (`width` does not apply).
	 * @default "right"
	 */
	side?: "right" | "left" | "bottom";
	/** Rendered inside its container (relative position) instead of over the whole page, without trapping the focus. */
	contained?: boolean;
}

/**
 * Panel lateral derecho para ver o editar el detalle de un elemento sin perder la lista de fondo.
 * Más de tres campos, o comparar con la lista: slideout. Para confirmar una decisión, `Modal`.
 */
export function Slideout({
	open = true,
	title,
	description,
	children,
	actions,
	icon,
	footerStart,
	onClose,
	labels,
	width,
	side = "right",
	contained,
}: SlideoutProps) {
	const m = useMessages();
	const id = useId();
	const bottom = side === "bottom";
	return (
		<Layer
			open={open}
			from={side}
			contained={contained}
			onClose={onClose}
			overlayClassName={
				bottom
					? "items-end justify-center p-0"
					: side === "left"
						? "items-stretch justify-start p-0"
						: "items-stretch justify-end p-0"
			}
			panelClassName={
				bottom
					? "flex max-h-[85dvh] w-full flex-col rounded-t-2xl bg-primary_alt font-body shadow-[var(--shadow-xl),inset_0_1px_0_var(--border-secondary_alt)]"
					: cx(
							"flex h-full w-full max-w-[400px] flex-col bg-primary_alt font-body",
							side === "left"
								? "shadow-[var(--shadow-xl),inset_-1px_0_0_var(--border-secondary_alt)]"
								: "shadow-[var(--shadow-xl),inset_1px_0_0_var(--border-secondary_alt)]",
						)
			}
			panelStyle={!bottom && width !== undefined ? { maxWidth: width } : undefined}
			labelledBy={`${id}-title`}
			describedBy={description ? `${id}-desc` : undefined}
		>
			{bottom ? (
				<div
					aria-hidden="true"
					className="mx-auto mt-2 h-1 w-9 shrink-0 rounded-full bg-quaternary"
				/>
			) : null}
			<div className={icon ? "flex gap-4 p-6" : "flex gap-2 p-6"}>
				{icon ? <FeaturedIcon icon={icon} color="gray" size="lg" variant="modern" /> : null}
				<div className="min-w-0 flex-1 wrap-break-word">
					<h2 id={`${id}-title`} className="m-0 text-lg font-semibold text-primary text-balance">
						{title}
					</h2>
					{description ? (
						<p id={`${id}-desc`} className="mt-1 mb-0 text-sm text-tertiary text-pretty">
							{description}
						</p>
					) : null}
				</div>
				{onClose ? (
					<CloseButton label={labels?.close ?? m.close} onClick={onClose} className="-mt-2 -mr-2" />
				) : null}
			</div>
			<LayerBody
				labelledBy={`${id}-title`}
				className={cx("flex flex-1 flex-col gap-6 px-6 pb-6", bottom && "min-h-0")}
			>
				{children}
			</LayerBody>
			{actions && !footerStart ? (
				<div className="px-6 py-4 shadow-[inset_0_1px_0_var(--border-secondary)]">
					<LayerActions className="justify-end [&>*]:flex-none">{actions}</LayerActions>
				</div>
			) : null}
			{footerStart ? (
				<div className="flex flex-wrap-reverse items-center gap-3 px-6 py-4 shadow-[inset_0_1px_0_var(--border-secondary)]">
					<div className="mr-auto flex items-center gap-3">{footerStart}</div>
					{actions ? (
						<LayerActions className="ml-auto justify-end [&>*]:flex-none">{actions}</LayerActions>
					) : null}
				</div>
			) : null}
		</Layer>
	);
}
