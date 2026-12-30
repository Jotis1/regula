// Compositions of BarChart: what is selected in one chart changes what another one tells.
import { BarChart, PieChart } from "@jotis-me/react";
import { useState } from "react";

const EUR = { style: "currency", currency: "EUR" } as const;
const MESES = ["May", "Jun", "Jul", "Ago", "Sep", "Oct"];
const GASTOS = [
	{ name: "Hogar", data: [700, 700, 700, 700, 700, 700] },
	{ name: "Ocio", data: [220, 260, 150, 190, 170, 210] },
	{ name: "Transporte", data: [120, 140, 90, 85, 70, 95] },
];

/** When months are selected in the bars, the breakdown is that of those months. */
export function ConnectedChartsExample() {
	const [meses, setMeses] = useState<number[]>([]);
	const reparto = GASTOS.map(({ name, data }) => ({
		name,
		value: data.reduce((suma, v, i) => (meses.length && !meses.includes(i) ? suma : suma + v), 0),
	}));
	return (
		<div className="flex flex-wrap items-start gap-10">
			<div className="min-w-[300px] flex-[2]">
				<BarChart
					categories={MESES}
					series={GASTOS}
					format={EUR}
					selected={meses}
					onSelect={setMeses}
					aria-label="Gasto por categoría y mes"
				/>
			</div>
			<div className="min-w-[300px] flex-1">
				<PieChart
					size={160}
					data={reparto}
					format={EUR}
					aria-label="Reparto de los meses seleccionados"
				/>
			</div>
		</div>
	);
}
