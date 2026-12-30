// Charts with what an app really has: gaps, long names and more slices than colours. See pages/visual/charts-test.astro.
import { ActivityGauge, BarChart, LineChart, PieChart, RadarChart } from "@jotis-me/react";
import type { ReactNode } from "react";

const LONG = "Reservas de la terraza en fin de semana";
const EUR = { style: "currency", currency: "EUR" } as const;
const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun"];
const DAYS = Array.from({ length: 365 }, (_, i) => `Día ${i + 1}`);
const PLACES = [LONG, "Sala interior", "Barra", "Reservado para grupos grandes", "Para llevar"];
const BOOKINGS = [
	{ name: "Confirmadas", data: [320, 410, 90, 145, 230] },
	{ name: "Canceladas", data: [210, 260, 130, 60, 90] },
];
const MONEY = [
	{ name: "Ingresos", data: [2000, 2100, 2200, 2000, 2300, 2100] },
	{ name: "Gastos", data: [1500, 1700, 1400, 1900, 1600, 1500] },
];
const SLICES = [
	["Terraza", 40],
	["Sala interior", 36],
	["Barra", 32],
	["Reservado", 28],
	["Eventos", 24],
	["Para llevar", 14],
	["A domicilio", 10],
	["Celebración del aniversario de Hipatia", 7],
	["Empresas", 5],
].map(([name, value]) => ({ name: String(name), value: Number(value) }));

function Case({ name, title, children }: { name: string; title: string; children: ReactNode }) {
	return (
		<section className="border-b border-secondary py-6">
			<h2 className="mt-0 mb-3 text-md font-semibold text-primary">{title}</h2>
			<div data-case={name}>{children}</div>
		</section>
	);
}

export function ChartsTest() {
	return (
		<main className="mx-auto max-w-[1040px] bg-primary px-4 py-6 font-body">
			<h1 className="m-0 text-xl font-semibold text-primary">Prueba de las gráficas</h1>
			<Case name="rows" title="Barras horizontales: toca una fila">
				<BarChart
					orientation="horizontal"
					aria-label="Reservas por zona"
					categories={PLACES}
					series={BOOKINGS.slice(0, 1)}
				/>
			</Case>
			<Case name="rows-stacked" title="Horizontales apiladas, con títulos">
				<BarChart
					orientation="horizontal"
					aria-label="Reservas por zona y estado"
					categories={PLACES}
					series={BOOKINGS}
					axisLabels={{ x: "Reservas", y: "Zona" }}
				/>
			</Case>
			<Case name="rows-grouped" title="Horizontales agrupadas">
				<BarChart
					orientation="horizontal"
					stacked={false}
					aria-label="Confirmadas y canceladas por zona"
					categories={PLACES}
					series={BOOKINGS}
				/>
			</Case>
			<Case name="rows-negative" title="Horizontales con negativos y un marcador">
				<BarChart
					orientation="horizontal"
					aria-label="Diferencia con el año pasado"
					categories={["Terraza", "Sala interior", "Barra"]}
					series={[{ name: "Diferencia", data: [120, -40, 65] }]}
					marker={{ index: 2 }}
				/>
			</Case>
			<Case name="gap" title="Líneas: a marzo y a mayo les faltan datos">
				<LineChart
					aria-label="Reservas por mes"
					categories={MONTHS}
					series={[
						{ name: "Este año", data: [40, 52, null, 61, null, 70] },
						{ name: "El pasado", data: [30, 35, 38] },
					]}
				/>
			</Case>
			<Case name="gap-bars" title="Barras: a marzo le faltan datos">
				<BarChart
					aria-label="Reservas por mes, en barras"
					categories={MONTHS}
					series={[{ name: "Reservas", data: [40, 52, null, 61, 0, 70] }]}
				/>
			</Case>
			<Case name="grouped" title="Agrupadas: el resumen no suma">
				<BarChart
					stacked={false}
					defaultSelected={[2]}
					aria-label="Ingresos y gastos"
					categories={MONTHS}
					series={MONEY}
					format={EUR}
				/>
			</Case>
			<Case name="names" title="Barras verticales con nombres largos">
				<BarChart
					aria-label="Gasto por categoría"
					categories={[
						"Restaurante",
						"Supermercado",
						"Transporte",
						"Suscripciones",
						"Ocio nocturno",
					]}
					series={[{ name: "Gasto", data: [320, 410, 90, 45, 130] }]}
					format={EUR}
				/>
			</Case>
			<Case name="year" title="365 barras: la última etiqueta cabe">
				<BarChart
					aria-label="Reservas por día"
					categories={DAYS}
					series={[{ name: "Reservas", data: DAYS.map((_, i) => 20 + ((i * 7) % 30)) }]}
				/>
			</Case>
			<Case name="legend" title="Leyenda a la derecha: en estrecho, debajo">
				<LineChart
					legend="right"
					aria-label="Dos zonas por mes"
					categories={MONTHS}
					series={[
						{ name: LONG, data: [40, 52, 30, 61, 50, 70] },
						{ name: "Sala", data: [20, 32, 60, 41, 20, 30] },
					]}
				/>
			</Case>
			<Case name="others" title="Circular con nueve porciones: toca «Otros»">
				<PieChart aria-label="Reservas por zona, en porciones" data={SLICES} center="196" />
			</Case>
			<Case name="others-plain" title="Lo mismo sin lista: toca el gris, y fuera para volver">
				<PieChart
					legend={false}
					aria-label="Reservas por zona, sin lista"
					data={SLICES}
					center="196"
				/>
			</Case>
			<Case name="six" title="Seis porciones: seis colores">
				<PieChart aria-label="Seis zonas" data={SLICES.slice(0, 6)} center="174" />
			</Case>
			<Case name="big" title="Circular grande con una cifra larga">
				<PieChart
					size={400}
					aria-label="Ventas por zona"
					data={SLICES.slice(0, 2)}
					center="1.234.567.890 €"
				/>
			</Case>
			<Case name="radar" title="Radar con nombres largos">
				<RadarChart
					aria-label="Opiniones por zona"
					axes={[
						"Atención al cliente",
						"Limpieza",
						"Relación calidad y precio",
						"Ambiente",
						"Puntualidad del servicio",
					]}
					series={[
						{ name: "Terraza", data: [4, 3, 5, 4, 2] },
						{ name: "Sala", data: [3, null, 2, 4, 5] },
					]}
				/>
			</Case>
			<Case name="radar-right" title="Radar con la leyenda a la derecha">
				<RadarChart
					legend="right"
					aria-label="Actividad por día"
					axes={["Lun", "Mar", "Mié", "Jue", "Vie"]}
					series={[
						{ name: "Terraza", data: [4, 3, 5, 4, 2] },
						{ name: "Sala interior", data: [3, 5, 2, 4, 5] },
					]}
				/>
			</Case>
			<Case name="gauge" title="Anillos con nombres y cifras largas">
				<ActivityGauge
					size="lg"
					legend="right"
					label="Usuarios activos este mes"
					value="1.234.567 €"
					aria-label="Objetivos"
					data={[
						{ name: LONG, value: 72 },
						{ name: "Sala", value: 40 },
						{ name: "Barra", value: 20 },
					]}
				/>
			</Case>
			<Case name="empty" title="Sin datos">
				<div className="grid gap-6">
					<LineChart categories={MONTHS} series={[]} aria-label="Líneas sin datos" />
					<BarChart
						categories={[]}
						series={[]}
						orientation="horizontal"
						aria-label="Barras sin datos"
						empty="Aún no hay reservas"
					/>
					<PieChart
						data={SLICES.slice(0, 2).map((s) => ({ ...s, value: 0 }))}
						aria-label="Circular sin datos"
					/>
					<RadarChart axes={["Lun", "Mar", "Mié"]} series={[]} aria-label="Radar sin datos" />
				</div>
			</Case>
		</main>
	);
}
