import { Button, ImageViewer, QRCode } from "@jotis-me/react";
import { Star01 } from "@untitledui/icons";
import { useState } from "react";
import { PHOTOS } from "../photos";
import { row } from "./actions";

export function ImageViewerExample() {
	const [open, setOpen] = useState(false);
	return (
		<div className="flex flex-col items-start gap-4">
			<div className="relative h-100 w-full overflow-hidden rounded-xl">
				<ImageViewer contained open onClose={() => {}} images={PHOTOS} />
			</div>
			<Button hierarchy="secondary" onClick={() => setOpen(true)}>
				Abrir a pantalla completa
			</Button>
			<ImageViewer open={open} onClose={() => setOpen(false)} images={PHOTOS} />
		</div>
	);
}

export function QRCodeExample() {
	return (
		<div className={row}>
			<QRCode value="https://regula.jotis.me" label="QR para abrir Regula" />
			<QRCode value="https://regula.jotis.me" label="QR con icono para abrir Regula" icon={Star01} />
			<QRCode value="https://regula.jotis.me" label="QR pequeño para abrir Regula" size={96} />
			<QRCode value={"a".repeat(5000)} label="QR de un texto que no cabe" />
		</div>
	);
}
