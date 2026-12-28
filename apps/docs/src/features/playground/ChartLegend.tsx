// ChartLegend en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { prepared, type Tweak } from "../../lib/playground";

export { ChartLegend as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	series: {
		kind: "content",
		options: [
			prepared("Dos series", [{ name: "Gastos" }, { name: "Presupuesto" }]),
			prepared("Cinco series", [
				{ name: "Hogar" },
				{ name: "Comida" },
				{ name: "Ocio" },
				{ name: "Transporte" },
				{ name: "Salud" },
			]),
			prepared("Con sus colores", [
				{ name: "Pagado", color: "var(--utility-green-600)" },
				{ name: "Pendiente", color: "var(--utility-yellow-500)" },
			]),
		],
	},
};
