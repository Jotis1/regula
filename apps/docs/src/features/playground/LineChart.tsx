// LineChart en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { prepared, type Tweak } from "../../lib/playground";

export { LineChart as Component } from "@jotis-me/react";

const EXPENSES = { name: "Gastos", data: [1240, 1060, 1284, 1190, 1420, 1150] };

export const tweaks: Record<string, Tweak> = {
	series: {
		kind: "content",
		options: [
			prepared("Gastos y presupuesto", [
				EXPENSES,
				{ name: "Presupuesto", data: [1100, 1200, 1200, 1200, 1300, 1300] },
			]),
			prepared("Solo gastos", [EXPENSES]),
			prepared("Cuatro categorías", [
				{ name: "Hogar", data: [700, 700, 720, 720, 740, 740] },
				{ name: "Comida", data: [380, 340, 410, 360, 460, 390] },
				{ name: "Ocio", data: [190, 120, 210, 160, 320, 140] },
				{ name: "Transporte", data: [60, 90, 70, 80, 50, 85] },
			]),
			prepared("Con un mes sin datos", [
				{ name: "Gastos", data: [1240, 1060, null, 1190, 1420, 1150] },
			]),
			prepared("Sin datos", []),
		],
	},
	format: {
		kind: "content",
		options: [
			prepared("Euros", { style: "currency", currency: "EUR" }),
			prepared("Kilómetros", { style: "unit", unit: "kilometer" }),
		],
	},
};
