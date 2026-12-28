// ActivityFeed en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { prepared, type Tweak } from "../../lib/playground";

export { ActivityFeed as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	items: {
		kind: "content",
		options: [
			prepared("Avisos", [
				{ author: "Arthur Dent", time: "Hace 2 h", text: "Ha pagado el alquiler", unread: true },
				{ author: "Ford Prefect", time: "Ayer", text: "Ha añadido una factura", online: true },
				{ author: "Trillian Astra", time: "Lunes", text: "Ha cambiado el presupuesto de octubre" },
			]),
			prepared("Con archivo, etiquetas y cita", [
				{
					author: "Ford Prefect",
					time: "Hace 5 min",
					text: "Ha subido un recibo",
					supporting: { type: "file", name: "Recibo de octubre.pdf", size: "240 KB" },
				},
				{
					author: "Arthur Dent",
					time: "Hace 2 h",
					text: "Ha etiquetado un gasto",
					supporting: { type: "tags", tags: ["Hogar", "Fijo"] },
				},
				{
					author: "Trillian Astra",
					time: "Ayer",
					text: "Ha comentado el alquiler",
					supporting: { type: "text", text: "Este mes sube 20 €, ya está avisado." },
				},
			]),
			prepared("Una conversación", [
				{
					author: "Trillian Astra",
					handle: "@trillian",
					time: "10:24",
					text: "¿Quién paga la cena del viernes?",
					online: true,
				},
				{
					author: "Ford Prefect",
					handle: "@ford",
					time: "10:26",
					text: "La pago yo y lo repartimos luego.",
					unread: true,
				},
			]),
		],
	},
};
