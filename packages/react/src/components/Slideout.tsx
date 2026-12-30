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
	 * Visible. Al pasar a `false` se va con su animación: para verla, déjalo montado y cambia `open`.
	 * @default true
	 */
	open?: boolean;
	/** The headline. */
	title: ReactNode;
	/** Supporting text under the title. */
	description?: ReactNode;
	/** Contenido: detalle o formulario. Se desplaza si no cabe. */
	children?: ReactNode;
	/** Botones del pie, alineados a la derecha. */
	actions?: ReactNode;
	/** Icono destacado (`modern`, gris) a la izquierda del título, como varios tipos del Figma. */
	icon?: IconProp;
	/** A la izquierda del pie, frente a los botones: «Guardar filtro», «Código para incrustar», «¿Vas?»… */
	footerStart?: ReactNode;
	/** Cierra con la X, Escape o un clic fuera. Sin él no hay X y el panel no se puede descartar. */
	onClose?: () => void;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Accessible name of the close button. @default "Cerrar" */
		close?: string;
	};
	/**
	 * Ancho máximo del panel.
	 * @default 400
	 */
	width?: number | string;
	/**
	 * Lado del que sale el panel: a la derecha, a la izquierda o desde abajo, como hoja
	 * a todo el ancho con el alto de su contenido hasta el 85 % de la pantalla (`width` no se aplica).
	 * @default "right"
	 */
	side?: "right" | "left" | "bottom";
	/** Se pinta dentro de su contenedor (posición relativa) en vez de sobre toda la página, sin atrapar el foco. */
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
