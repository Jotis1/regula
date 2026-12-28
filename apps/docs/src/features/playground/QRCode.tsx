// QRCode en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { prepared, type Tweak } from "../../lib/playground";

export { QRCode as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	value: {
		kind: "content",
		options: [
			prepared("Una web", "https://regula.jotis.me"),
			prepared("Una red wifi", "WIFI:T:WPA;S:Casa de Arthur;P:toalla42;;"),
			prepared("Un correo", "mailto:hola@jotis.me?subject=Hola"),
			{
				label: "Un texto que no cabe",
				value: "Regula ".repeat(500),
				code: '"Regula ".repeat(500)',
			},
		],
	},
};
