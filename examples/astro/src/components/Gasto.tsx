// A figure that moves when the period changes. It is an island: without a directive, the figure is seen but does not
// move.
import { AnimatedNumber, ButtonGroup, MetricCard } from "@jotis-me/react";
import { useState } from "react";

const GASTO: Record<string, number> = { mes: 184.6, año: 1246.35 };

export function Gasto() {
	const [periodo, setPeriodo] = useState("mes");
	return (
		<div className="flex flex-col items-start gap-3">
			<ButtonGroup
				aria-label="Gasto de"
				value={periodo}
				onChange={setPeriodo}
				items={[
					{ value: "mes", label: "Mes" },
					{ value: "año", label: "Año" },
				]}
			/>
			<MetricCard
				label="Gasto"
				value={
					<AnimatedNumber
						value={GASTO[periodo] ?? 0}
						format={{ style: "currency", currency: "EUR" }}
					/>
				}
			/>
		</div>
	);
}
