// ChartLegend en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { ChartLegend, type ChartLegendProps } from "@jotis-me/react";
import { prepared, type Tweak } from "../../lib/playground";

/** Centered: the legend takes the whole width of its place. */
export function Component(props: ChartLegendProps) {
	return (
		<div className="mx-auto w-fit">
			<ChartLegend {...props} />
		</div>
	);
}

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
