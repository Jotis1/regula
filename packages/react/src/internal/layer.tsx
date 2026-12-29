"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { cx } from "./cx.js";
import { LAYER_PANEL } from "./layer-footer.js";
import { OVERLAY, OVERLAY_POSITION } from "./overlay.js";
import { useReturnFocus } from "./return-focus.js";

export interface LayerProps {
	/** Al pasar a `false`, la capa se va con su última imagen y luego se desmonta. */
	open: boolean;
	/** Dentro de su contenedor (posición relativa) y sin atrapar el foco: para vistas previas. No se anima. */
	contained?: boolean;
	/** Sin él, ni Escape ni el clic fuera cierran la capa. */
	onClose?: () => void;
	/** Clases del fondo, además de las comunes (colocación del panel). */
	overlayClassName: string;
	overlayStyle?: CSSProperties;
	panelClassName: string;
	panelStyle?: CSSProperties;
	/** De dónde entra el panel y hacia dónde sale. */
	from: keyof typeof FROM;
	/** Nombre del diálogo, si no lo da su título. */
	label?: string;
	/** Id del título que da nombre al diálogo. */
	labelledBy?: string;
	describedBy?: string;
	children: ReactNode;
}

// El fondo y el panel duran lo mismo: React Aria espera a la animación del fondo, no a la del panel
const TIMING =
	"motion-safe:duration-260 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)] motion-safe:group-data-exiting/layer:duration-160";
const FROM = {
	center: `group-data-entering/layer:translate-y-2 group-data-entering/layer:scale-97 group-data-exiting/layer:translate-y-2 group-data-exiting/layer:scale-97 motion-safe:transition-[translate,scale] ${TIMING}`,
	// El buscador, que se abre muchas veces: 160 ms también al entrar
	quick: `group-data-entering/layer:scale-97 group-data-exiting/layer:scale-97 motion-safe:transition-[scale] ${TIMING} motion-safe:duration-160`,
	right: `group-data-entering/layer:translate-x-full group-data-exiting/layer:translate-x-full motion-safe:transition-[translate] ${TIMING}`,
	left: `group-data-entering/layer:-translate-x-full group-data-exiting/layer:-translate-x-full motion-safe:transition-[translate] ${TIMING}`,
	// The mobile menu unfolds the whole layer: see `UNFOLD`
	menu: "",
	bottom: `group-data-entering/layer:translate-y-full group-data-exiting/layer:translate-y-full motion-safe:transition-[translate] ${TIMING}`,
};
const FADE =
	"group/layer data-entering:opacity-0 data-exiting:pointer-events-none data-exiting:opacity-0 motion-safe:transition-opacity motion-safe:duration-260 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)] motion-safe:data-exiting:duration-160";

/**
 * The mobile menu: no backdrop. It unfolds down from its bar, which is there from the first moment, over the bar of the page.
 */
const UNFOLD =
	"group/layer fixed inset-0 z-50 flex [clip-path:inset(0)] data-entering:[clip-path:inset(0_0_calc(100%-var(--spacing)*14)_0)] data-exiting:pointer-events-none data-exiting:[clip-path:inset(0_0_calc(100%-var(--spacing)*14)_0)] motion-safe:transition-[clip-path] motion-safe:duration-260 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)] motion-safe:data-exiting:duration-160";

/**
 * Capa de diálogo común a Modal, Slideout, CommandMenu y el DatePicker modal. Sobre la página usa React Aria: foco
 * atrapado, Escape y clic fuera cierran, el foco vuelve a quien la abrió y la página no se desplaza debajo. Con
 * `contained` es un diálogo no modal dentro de su contenedor; Escape y el clic en el fondo siguen cerrándolo.
 */
export function Layer(props: LayerProps) {
	const { open } = props;
	// Mientras se va, se ve lo último que hubo abierto: la app suele vaciar sus datos a la vez que cierra
	const last = useRef(props);
	const panel = useRef<HTMLElement>(null);
	if (open) last.current = props;
	const {
		contained,
		onClose,
		overlayClassName,
		overlayStyle,
		panelClassName,
		panelStyle,
		from,
		label,
		labelledBy,
		describedBy,
		children,
	} = open ? props : last.current;

	useReturnFocus(panel, open);
	useEffect(() => {
		// Abierta otra vez a mitad de la salida: el foco vuelve dentro
		const el = panel.current;
		if (!open || !el) return;
		// Over another layer, that one takes the focus back from the field, and React Aria leaves it in the panel
		const start = el.querySelector<HTMLElement>("[data-autofocus]");
		if (start && document.activeElement === el) start.focus({ preventScroll: true });
		else if (!el.contains(document.activeElement)) (start ?? el).focus({ preventScroll: true });
	}, [open]);

	if (contained) {
		if (!open) return null;
		return (
			// biome-ignore lint/a11y/noStaticElementInteractions: el clic en el fondo cierra; con teclado, Escape en el panel
			// biome-ignore lint/a11y/useKeyWithClickEvents: el clic en el fondo cierra; con teclado, Escape en el panel
			<div
				className={cx(OVERLAY, OVERLAY_POSITION(true), overlayClassName)}
				onClick={(e) => {
					if (e.target === e.currentTarget) onClose?.();
				}}
			>
				<div
					role="dialog"
					aria-label={label}
					aria-labelledby={labelledBy}
					aria-describedby={describedBy}
					className={panelClassName}
					style={panelStyle}
					onKeyDown={(e) => {
						if (e.key === "Escape" && onClose) {
							e.stopPropagation();
							onClose();
						}
					}}
				>
					{children}
				</div>
			</div>
		);
	}
	return (
		<ModalOverlay
			isOpen={open}
			isDismissable={!!onClose}
			isKeyboardDismissDisabled={!onClose}
			onOpenChange={(next) => {
				if (!next) onClose?.();
			}}
			className={
				from === "menu"
					? cx(UNFOLD, overlayClassName)
					: cx(
							OVERLAY,
							OVERLAY_POSITION(false),
							FADE,
							from === "quick" && "motion-safe:duration-160",
							overlayClassName,
						)
			}
			style={overlayStyle}
		>
			{/* El panel es el Dialog; Modal solo lo coloca */}
			<Modal className="contents">
				<Dialog
					ref={panel}
					{...{ [LAYER_PANEL]: "" }}
					aria-label={label}
					aria-labelledby={labelledBy}
					aria-describedby={describedBy}
					className={cx(FROM[from], panelClassName, "outline-none")}
					style={panelStyle}
				>
					{children}
				</Dialog>
			</Modal>
		</ModalOverlay>
	);
}
