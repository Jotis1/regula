// DataList en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { prepared, type Tweak } from "../../lib/playground";

export { DataList as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	items: {
		kind: "content",
		options: [
			prepared("Un plan, con un dato que falta", [
				{ label: "Plan", value: "Pro" },
				{ label: "Próximo cobro", value: "3 ene 2027" },
				{ label: "NIF", value: null },
			]),
			prepared("Los importes de un pedido", [
				{ label: "Dos camisetas", value: "38,00 €" },
				{ label: "Envío", value: "4,95 €" },
				{ label: "Descuento", value: "-5,00 €" },
				{ label: "Total", value: "37,95 €" },
			]),
			prepared("Los datos de una persona", [
				{ label: "Nombre", value: "Arthur Dent" },
				{ label: "Correo", value: "arthur@jotis.me" },
				{ label: "Dirección", value: "Calle de la Luna, 42, 3.º izquierda, 28004 Madrid" },
			]),
		],
	},
};
