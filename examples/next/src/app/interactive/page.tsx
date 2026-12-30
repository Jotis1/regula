// Server page that uses interactive components: ButtonGroup already has "use client"; the Modal goes in a client
// wrapper because its state (open or closed) cannot live on the server. An icon that goes from a server page to a
// client component is passed as a node (`<Clock />`): a component (`Clock`) is a function and does not cross.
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
			{/* `format` as an object: a function cannot go from the server to the client */}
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
