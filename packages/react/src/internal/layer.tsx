"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { cx } from "./cx.js";
import { LAYER_PANEL } from "./layer-footer.js";
import { OVERLAY, OVERLAY_POSITION } from "./overlay.js";
import { useReturnFocus } from "./return-focus.js";

export interface LayerProps {
	/** When it becomes `false`, the layer leaves with its last image and is then unmounted. */
	open: boolean;
	/** Inside its container (relative position) and without trapping the focus: for previews. It is not animated. */
	contained?: boolean;
	/** Without it, neither Escape nor a click outside closes the layer. */
	onClose?: () => void;
	/** Classes of the backdrop, besides the common ones (placement of the panel). */
	overlayClassName: string;
	overlayStyle?: CSSProperties;
	panelClassName: string;
	panelStyle?: CSSProperties;
	/** Where the panel comes in from and where it goes out to. */
	from: keyof typeof FROM;
	/** Name of the dialog, if its title does not give it. */
	label?: string;
	/** Id of the title that names the dialog. */
	labelledBy?: string;
	describedBy?: string;
	children: ReactNode;
}

// The backdrop and the panel last the same: React Aria waits for the animation of the backdrop, not for the one of the
// panel
const TIMING =
	"motion-safe:duration-260 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)] motion-safe:group-data-exiting/layer:duration-160";
const FROM = {
	center: `group-data-entering/layer:translate-y-2 group-data-entering/layer:scale-97 group-data-exiting/layer:translate-y-2 group-data-exiting/layer:scale-97 motion-safe:transition-[translate,scale] ${TIMING}`,
	// The search dialog, which is opened many times: 160 ms on entering too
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
 * Dialog layer common to Modal, Slideout, CommandMenu and the modal DatePicker. Over the page it uses React Aria:
 * trapped focus, Escape and a click outside close it, the focus goes back to whoever opened it and the page does not
 * scroll underneath. With `contained` it is a non-modal dialog inside its container; Escape and a click on the backdrop
 * still close it.
 */
export function Layer(props: LayerProps) {
	const { open } = props;
	// While it leaves, the last thing that was open is shown: the app usually empties its data at the same time as it
	// closes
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
		// Opened again halfway through the exit: the focus goes back inside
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
			// biome-ignore lint/a11y/noStaticElementInteractions: a click on the backdrop closes; with the keyboard, Escape in the panel
			// biome-ignore lint/a11y/useKeyWithClickEvents: a click on the backdrop closes; with the keyboard, Escape in the panel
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
			{/* The panel is the Dialog; Modal only places it */}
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
