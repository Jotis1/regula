// Composition of the Figma `Color picker modal` (`12427:142023`): the palette picker in a dialog over the page, on
// desktop and on mobile. Only Regula components; it is not exported from the package.

import { BackgroundOverlay, ColorPicker } from "@jotis-me/react";
import type { ReactNode } from "react";

/** The canvas of each composition: the page behind with its overlay, as tall as it asks for. */
function Lienzo({ alto, children }: { alto: number; children: ReactNode }) {
	return (
		<div className="relative overflow-hidden rounded-xl" style={{ height: alto }}>
			{children}
		</div>
	);
}
// color-fijo: the saved colours of the Figma
const GUARDADOS = ["#16a34a", "#2563eb", "#4f46e5", "#9333ea", "#c026d3", "#db2777", "#dc2626", "#ea580c"];

/** The dialog: the overlay and, on top, the picker centred. */
function SelectorDeColor({ onClose }: { onClose: () => void }) {
	return (
		<div className="absolute inset-0 flex items-center justify-center p-4">
			<BackgroundOverlay blur />
			<div role="dialog" aria-label="Color" className="relative w-full max-w-[320px]">
				<ColorPicker
					type="palette"
					defaultValue="#4f46e5"
					swatches={GUARDADOS}
					onAddSwatch={() => {}}
					onClose={onClose}
					className="w-full"
				/>
			</div>
		</div>
	);
}

export function ColorPickerModalExample() {
	return (
		<Lienzo alto={560}>
			<SelectorDeColor onClose={() => {}} />
		</Lienzo>
	);
}

// The width of a phone (375 px), centred on the canvas
export function ColorPickerModalMobileExample() {
	return (
		<Lienzo alto={640}>
			<div className="relative mx-auto h-full w-[375px] overflow-hidden">
				<SelectorDeColor onClose={() => {}} />
			</div>
		</Lienzo>
	);
}
