// PieChart en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { prepared, type Tweak } from "../../lib/playground";

export { PieChart as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	data: {
		kind: "content",
		options: [
			prepared("Tres categorías", [
				{ name: "Hogar", value: 700 },
				{ name: "Ocio", value: 210 },
				{ name: "Otros", value: 374 },
			]),
			prepared("Ocho categorías", [
				{ name: "Hogar", value: 480 },
				{ name: "Comida", value: 310 },
				{ name: "Ocio", value: 170 },
				{ name: "Transporte", value: 120 },
				{ name: "Salud", value: 84 },
				{ name: "Ropa", value: 60 },
				{ name: "Regalos", value: 40 },
				{ name: "Libros", value: 20 },
			]),
			prepared("Sin datos", []),
		],
	},
	format: {
		kind: "content",
		options: [
			prepared("Euros", { style: "currency", currency: "EUR" }),
			prepared("Gigabytes", { style: "unit", unit: "gigabyte" }),
		],
	},
};
