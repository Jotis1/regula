// Accordion en el ejemplo interactivo (un fichero por componente: design D4).
import { prepared, type Tweak } from "../../lib/playground";

export { Accordion as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	items: {
		kind: "content",
		options: [
			prepared("Precios", [
				{ id: "a", title: "¿Hay prueba gratis?", content: "Sí, 30 días, sin tarjeta." },
				{
					id: "b",
					title: "¿Puedo cancelar cuando quiera?",
					content: "Sí, desde ajustes, sin permanencia.",
				},
				{ id: "c", title: "¿Hay descuento anual?", content: "Dos meses gratis al pagar el año." },
			]),
			prepared("Envíos", [
				{ id: "a", title: "¿Cuánto tarda el envío?", content: "De dos a cuatro días." },
				{ id: "b", title: "¿Puedo devolverlo?", content: "Sí, tienes 30 días." },
			]),
		],
	},
};
