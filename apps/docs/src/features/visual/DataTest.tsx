// Data components with what an app really has: long texts, holes and many events. See pages/visual/data-test.astro.
import {
	ActivityFeed,
	Button,
	CalendarView,
	FilterBar,
	type FilterCondition,
	FilterMenu,
	MetricCard,
	Table,
	type TableColumn,
} from "@jotis-me/react";
import { type ReactNode, useState } from "react";

const LONG = "Reserva de la terraza para la celebración del aniversario de Hipatia de Alejandría";
const EMAIL = "hipatia.de.alejandria.y.compania@biblioteca-de-alejandria.example";
const nothing = () => {};

const day = (d: number, h: number, m = 0) => new Date(2026, 11, d, h, m);
const EVENTS = [
	{ date: day(28, 22), title: "Mesa por confirmar, 3 personas", color: "warning" as const },
	{ date: day(28, 13, 30), title: "Hipatia de Alejandría, 2 personas", color: "success" as const },
	{ date: day(28, 14, 15), title: LONG, color: "brand" as const },
	{ date: day(28, 20, 45), title: "Grace Hopper, 6 personas", color: "success" as const },
	{ date: day(28, 23), title: "Fiesta hasta las dos", color: "purple" as const, duration: 180 },
	{ date: day(11, 14), title: "Ada Lovelace, 4 personas" },
	{ date: day(30, 10), title: "Desayuno de equipo, 8 personas", color: "brand" as const },
	{ date: day(24, 20, 30), title: "Cena de Nochebuena", color: "error" as const },
];

const FIELDS = [
	{
		value: "estado",
		label: "Estado",
		options: [
			{ value: "si", label: "Confirmada" },
			{ value: "no", label: "Pendiente" },
		],
	},
	{ value: "cliente", label: "Cliente" },
];
const OPERATORS = [
	{ value: "es", label: "Es" },
	{ value: "no", label: "No contiene" },
];

type Row = { id: string; cliente?: object; fecha?: Date; estado?: string | object; total?: number };
const COLUMNS: TableColumn<Row>[] = [
	{ key: "cliente", label: "Cliente", type: "avatar", sortable: true },
	{
		key: "fecha",
		label: "Fecha",
		sortable: true,
		render: (r) => r.fecha?.toLocaleDateString("es", { day: "numeric", month: "short" }),
	},
	{ key: "estado", label: "Estado", type: "badge", sortable: true },
	{ key: "total", label: "Personas", align: "right", sortable: true },
];
const ROWS: Row[] = [
	{ id: "1", cliente: { name: "Zoe Barnes" }, fecha: day(28, 14), estado: "Pendiente", total: 4 },
	{ id: "2", cliente: { name: "Ada Lovelace", subtitle: EMAIL }, fecha: new Date(2026, 0, 2), total: 2 },
	{ id: "3", estado: { label: "Confirmada", color: "success" }, total: 12 },
	{
		id: "4",
		cliente: { name: "Hipatia de Alejandría" },
		fecha: new Date(2026, 3, 5),
		estado: "Confirmada",
	},
];

function Case({ name, title, children }: { name: string; title: string; children: ReactNode }) {
	return (
		<section className="flex flex-col gap-2">
			<h2 className="m-0 text-sm font-semibold text-secondary">{title}</h2>
			<div data-case={name}>{children}</div>
		</section>
	);
}

export function DataTest() {
	const [conditions, setConditions] = useState<FilterCondition[]>([
		{ field: "estado", operator: "es", value: "Confirmada" },
		{ field: "cliente", operator: "no", value: "Ada" },
	]);
	return (
		<main className="mx-auto flex max-w-240 flex-col gap-10 bg-primary px-4 py-6 font-body">
			<Case name="month" title="Calendario: toca un día y mira debajo">
				<CalendarView
					today={day(28, 12)}
					events={EVENTS}
					onViewChange={nothing}
					actions={<Button size="sm">Nueva reserva</Button>}
				/>
			</Case>
			<Case name="day" title="Calendario: el día siguiente a una fiesta">
				<CalendarView
					today={day(29, 12)}
					events={EVENTS}
					defaultView="day"
					startHour={0}
					hours={[0, 6]}
				/>
			</Case>
			<Case name="table" title="Tabla: ordena por cada columna">
				<Table<Row> title="Reservas" count="4" columns={COLUMNS} rows={ROWS} />
			</Case>
			<Case name="table-header" title="Tabla con un título largo y sin datos">
				<Table
					title={LONG}
					actions={<Button size="sm">Exportar todo</Button>}
					columns={COLUMNS}
					rows={[]}
				/>
			</Case>
			<Case name="filter-menu" title="Filtros: ábrelo y escribe un valor">
				<FilterMenu
					fields={FIELDS}
					operators={OPERATORS}
					defaultValue={[
						{ field: "estado", operator: "es", value: ["si"] },
						{ field: "cliente", operator: "no", value: "Ada" },
					]}
				/>
			</Case>
			<Case name="filter-bar" title="Barra de condiciones, sin panel">
				<FilterBar
					variant="advanced"
					conditions={conditions}
					onConditionsChange={setConditions}
					conditionFields={FIELDS}
					conditionOperators={OPERATORS}
				/>
			</Case>
			<Case name="metric" title="Métricas: sin cambios y cifras largas">
				<div className="grid gap-4 sm:grid-cols-2">
					<MetricCard label="Reservas" value="128" change="0%" period="vs. noviembre" />
					<MetricCard
						label={LONG}
						value="1.234.567.890,50 €"
						change="12%"
						period="vs. noviembre"
						menu
					/>
					<MetricCard
						label="Ingresos"
						value="1.234.567,50 €"
						change="12%"
						period="vs. noviembre"
						chart={[1, 4, Number.NaN, 2, 6]}
					/>
				</div>
			</Case>
			<Case name="feed" title="Actividad con textos largos">
				<ActivityFeed
					items={[
						{
							author: "Hipatia de Alejandría y compañía",
							time: "hace 2 horas y media",
							text: EMAIL,
							unread: true,
							supporting: { type: "file", name: `${EMAIL}.pdf`, size: "720 KB" },
						},
						{
							author: "ada lovelace",
							time: "ayer",
							text: "Ha reservado",
							supporting: { type: "tags", tags: [LONG, "Terraza"] },
						},
					]}
				/>
			</Case>
			<Case name="feed-messages" title="Mensajes con textos largos">
				<ActivityFeed
					type="messages"
					items={[{ author: EMAIL, handle: `@${EMAIL}`, time: "hace 2 h", text: EMAIL }]}
				/>
			</Case>
		</main>
	);
}
