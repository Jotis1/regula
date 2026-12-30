// Página de servidor que usa componentes interactivos: ButtonGroup ya lleva "use client"; el Modal va en un
// envoltorio de cliente porque su estado (abierto o cerrado) no puede vivir en el servidor. Un icono que va de una página
// de servidor a un componente de cliente se pasa como nodo (`<Clock />`): un componente (`Clock`) es una función y no cruza.
import { AnimatedNumber, BarChart, ButtonGroup, MetricCard } from "@jotis-me/react";
import { Clock } from "@untitledui/icons";
import { BorrarGasto } from "./borrar-gasto";
import { Gasto } from "./gasto";
import { Ir } from "./ir";
import { Tema } from "./tema";

export default function Page() {
	return (
		<main id="contenido" className="flex flex-col gap-6">
			<h1 className="font-display text-display-sm font-semibold">Componentes interactivos</h1>
			<ButtonGroup
				aria-label="Periodo"
				defaultValue="m"
				items={[
					{ value: "a", label: "12 meses" },
					{ value: "m", label: "7 días" },
					{ value: "d", label: "24 horas", icon: <Clock size={16} /> },
				]}
			/>
			{/* `format` como objeto: una función no puede pasar del servidor al cliente */}
			<BarChart
				aria-label="Gasto por categoría y mes"
				categories={["Ago", "Sep", "Oct"]}
				series={[
					{ name: "Hogar", data: [1700, 1700, 1700] },
					{ name: "Ocio", data: [190, 170, 210] },
				]}
				format={{ style: "currency", currency: "EUR" }}
			/>
			<MetricCard
				label="Ahorro"
				value={<AnimatedNumber value={1284.5} format={{ style: "currency", currency: "EUR" }} />}
			/>
			<Gasto />
			<Tema />
			<Ir />
			<div>
				<BorrarGasto />
			</div>
		</main>
	);
}
