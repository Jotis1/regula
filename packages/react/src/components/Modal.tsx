"use client";

import { type ReactNode, useId } from "react";
import { cx } from "../internal/cx.js";
import type { IconProp } from "../internal/icon.js";
import { Layer } from "../internal/layer.js";
import { LayerActions, LayerBody } from "../internal/layer-parts.js";
import type { StatusColor } from "./Badge.js";
import { CloseButton } from "./CloseButton.js";
import { FeaturedIcon, type FeaturedIconVariant } from "./FeaturedIcon.js";
import { useMessages } from "./RegulaMessages.js";

export interface ModalProps {
	/**
	 * Visible. When it changes to `false` it leaves with its animation: to see it, keep it mounted and change `open`.
	 * @default true
	 */
	open?: boolean;
	/** Question or task. The confirm button repeats its verb ("Delete", not "OK"). */
	title: ReactNode;
	/** Supporting text under the title. */
	description?: ReactNode;
	/** Featured icon above the title (a 48px `FeaturedIcon`). */
	icon?: IconProp;
	/** Colour of the icon. By default, `brand` (`error` if it is `destructive`). */
	color?: StatusColor;
	/**
	 * The shape around the icon, as in `FeaturedIcon`.
	 * - `light`: a circle with a tint of the colour. The usual one.
	 * - `gradient`: a solid circle with the icon in white, inside two tinted rings.
	 * - `dark`: a square of the solid colour, with the icon in white. The one that stands out most.
	 * - `modern`: a neutral square with a border and a light relief, like a key. It has no colour.
	 * - `modern-neue`: the same neutral square inside a second frame, with more shadow. It has no colour.
	 * - `outline`: the icon with no background, inside two thin rings that fade outwards.
	 * @default "light"
	 */
	iconVariant?: FeaturedIconVariant;
	/** Confirms a destructive action: icon in `error`. */
	destructive?: boolean;
	/**
	 * `stacked`: icon on top and buttons of equal width. `horizontal`: icon on the left and buttons on the right.
	 * @default "stacked"
	 */
	layout?: "stacked" | "horizontal";
	/** Buttons of the footer: usually a secondary `Button` + a primary one. Only one main action. */
	actions?: ReactNode;
	/** Content, such as a short form. */
	children?: ReactNode;
	/** Closes with the X, Escape or a click outside. Without it there is no X and the modal cannot be dismissed. */
	onClose?: () => void;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Accessible name of the close button. @default "Cerrar" */
		close?: string;
	};
	/**
	 * Maximum width.
	 * @default 480
	 */
	width?: number | string;
	/** Centred header (`stacked`): icon, title and description in the middle, like several types in Figma. */
	align?: "left" | "center";
	/** Above the header: a photo, a carousel or a video, at the full width of the panel with its margin. */
	media?: ReactNode;
	/** On the left of the footer, opposite the buttons: "Do not show again", "Need help?", "Copy link"... */
	footerStart?: ReactNode;
	/** Lines under the header and above the footer, for modals with a lot of content. */
	divider?: boolean;
	/** Rendered inside its container (relative position) instead of over the whole page, without trapping the focus. */
	contained?: boolean;
}

/** Diálogo sobre la página para confirmar o completar una tarea corta sin salir de ella. Un modal, una decisión. */
export function Modal({
	open = true,
	title,
	description,
	icon,
	color,
	iconVariant = "light",
	destructive,
	layout = "stacked",
	actions,
	children,
	onClose,
	labels,
	width,
	contained,
	align,
	media,
	footerStart,
	divider,
}: ModalProps) {
	const m = useMessages();
	const id = useId();
	const horizontal = layout === "horizontal";
	const center = align === "center" && !horizontal;
	const extended = Boolean(align || media || footerStart || divider);
	// The title starts next to the X, unless there is an icon or a photo over it
	const besideClose = onClose && !media && (horizontal || !icon);
	return (
		<Layer
			open={open}
			from="center"
			contained={contained}
			onClose={onClose}
			overlayClassName="items-center justify-center"
			panelClassName={cx(
				"relative flex w-full max-w-[var(--width-sm)] flex-col rounded-2xl bg-primary_alt font-body shadow-xl",
				// Only over the page: a preview has no window to fit in
				!contained && "max-h-full",
				// Too low for the header and the footer to stay: all of it scrolls
				"[@media(max-height:30rem)]:overflow-y-auto",
				!actions && "pb-6",
			)}
			panelStyle={width !== undefined ? { maxWidth: width } : undefined}
			labelledBy={`${id}-title`}
			describedBy={description ? `${id}-desc` : undefined}
		>
			{media ? <div className="shrink-0 px-6 pt-6">{media}</div> : null}
			<div
				className={cx(
					"flex shrink-0 gap-4 px-6 pt-6",
					horizontal ? "flex-row" : "flex-col",
					center && "items-center text-center",
					divider && "pb-5 shadow-[inset_0_-1px_0_var(--border-secondary)]",
				)}
			>
				{icon ? (
					<FeaturedIcon
						icon={icon}
						color={color ?? (destructive ? "error" : "brand")}
						size="lg"
						variant={iconVariant}
					/>
				) : null}
				<div className="min-w-0 wrap-break-word">
					<h2
						id={`${id}-title`}
						className={cx(
							"m-0 text-lg font-semibold text-primary text-balance",
							besideClose && (center ? "px-9" : "pr-9"),
						)}
					>
						{title}
					</h2>
					{description ? (
						<p id={`${id}-desc`} className="mt-1 mb-0 text-sm text-tertiary text-pretty">
							{description}
						</p>
					) : null}
				</div>
			</div>
			{children ? (
				// The 4px at the bottom are for the focus ring of the last field
				<LayerBody
					labelledBy={`${id}-title`}
					className="-mb-1 min-h-0 px-6 pt-5 pb-1 [@media(max-height:30rem)]:shrink-0"
				>
					{children}
				</LayerBody>
			) : null}
			{actions && !extended ? (
				<div className="shrink-0 px-6 pt-8 pb-6">
					<LayerActions className={horizontal ? "justify-end [&>*]:flex-none" : "[&>*]:flex-1"}>
						{actions}
					</LayerActions>
				</div>
			) : null}
			{actions && extended ? (
				<div
					className={cx(
						"flex shrink-0 flex-wrap-reverse items-center gap-3 px-6 pb-6",
						// Sin contenido entre medias basta la raya de la cabecera
						divider && children
							? "mt-6 pt-6 shadow-[inset_0_1px_0_var(--border-secondary)]"
							: divider
								? "pt-6"
								: "pt-8",
					)}
				>
					{footerStart ? (
						<div className="mr-auto flex items-center gap-3">{footerStart}</div>
					) : null}
					<LayerActions
						className={
							footerStart
								? "ml-auto justify-end [&>*]:flex-none"
								: horizontal
									? "flex-1 justify-end [&>*]:flex-none"
									: "flex-1 [&>*]:flex-1"
						}
					>
						{actions}
					</LayerActions>
				</div>
			) : null}
			{onClose ? (
				<CloseButton
					label={labels?.close ?? m.close}
					onClick={onClose}
					className="absolute top-4 right-4"
				/>
			) : null}
		</Layer>
	);
}
