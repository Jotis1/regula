// BackgroundOverlay en el ejemplo interactivo: un fichero por componente para que cada pagina cargue solo el suyo (design D4).
// It covers its container: here, a photo with a title over the veil. The code shows only the overlay.
import { BackgroundOverlay, type BackgroundOverlayProps } from "@jotis-me/react";
import { HARBOUR } from "../visual/photos";

export function Component(props: BackgroundOverlayProps) {
	return (
		<div className="relative grid size-full place-items-center overflow-hidden">
			<img src={HARBOUR} alt="" className="absolute inset-0 size-full object-cover" />
			<BackgroundOverlay {...props} />
			<p className="relative m-0 px-4 text-center font-display text-display-xs font-semibold text-white">
				Un verano en el puerto
			</p>
		</div>
	);
}
