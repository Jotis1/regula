// Puntos de partida del ejemplo interactivo del grupo «datos» del catálogo (design D3).
import type { Start } from "../playground";

const CAMPOS = [
	{
		value: "estado",
		label: "Estado",
		options: [
			{ value: "pagado", label: "Pagado" },
			{ value: "pendiente", label: "Pendiente" },
		],
	},
	{ value: "concepto", label: "Concepto" },
	{ value: "importe", label: "Importe" },
];

const OPERADORES = [
	{ value: "es", label: "es" },
	{ value: "no-es", label: "no es" },
	{ value: "contiene", label: "contiene" },
];

const DOS_FILTROS = [
	{ field: "estado", operator: "es", value: ["pendiente"] },
	{ field: "concepto", operator: "contiene", value: "alq" },
];

export const datos: Record<string, Start> = {
	DataList: {
		props: { items: "Un plan, con un dato que falta" },
		shortcuts: [
			{ label: "Resumen de un pedido", props: { items: "Los importes de un pedido", align: "end" } },
		],
		rules: [{ when: { layout: "stacked" }, disable: ["align"], reason: 'Solo con layout="row".' }],
		groups: [{ name: "Propiedades", props: ["items", "layout", "align"] }],
	},
	Table: {
		wide: 1024,
		tall: true,
		props: {
			title: "Movimientos",
			count: "240",
			columns: "Con persona y estado",
			rows: "Cuatro movimientos",
		},
		shortcuts: [
			{
				label: "Ordenada por importe",
				props: { columns: "Con orden", defaultSort: { key: "importe", direction: "descending" } },
			},
			{ label: "Con buscador y páginas", props: { actions: "Buscador", footer: "Páginas" } },
			{
				label: "Aún sin movimientos",
				props: { rows: "Sin movimientos", empty: "Con explicación", count: "0" },
			},
		],
		rules: [
			{
				when: { columns: ["Con persona y estado", "Con ayuda y un botón"] },
				disable: ["defaultSort"],
				reason: "Estas columnas no se ordenan.",
			},
			{
				when: { rows: "Cuatro movimientos" },
				disable: ["empty"],
				reason: "Solo se ve sin filas.",
			},
			{ when: { title: null }, disable: ["count"], reason: "Va junto al título." },
		],
	},
	MetricCard: {
		shortcuts: [
			{
				label: "Ventas que bajan",
				props: {
					label: "Ventas del mes",
					change: "8%",
					trend: "down",
					value: "940 €",
					chart: "Seis meses a la baja",
					chartStyle: "area",
				},
			},
			{
				label: "Un gasto que baja",
				props: { change: "8%", trend: "down", goodWhen: "down", value: "940 €" },
			},
			{
				label: "Con gráfica e informe",
				props: { chart: "Seis meses al alza", chartStyle: "header", footer: "Ver informe" },
			},
		],
		props: { label: "Gasto del mes", value: "1.284 €", change: "12%", period: "vs. septiembre" },
		tweaks: { menuLabel: { kind: "hidden" } },
		groups: [
			{
				name: "Lo esencial",
				props: ["label", "value", "change", "trend", "goodWhen", "period", "changeBadge"],
			},
			{ name: "Gráfica e icono", props: ["chart", "chartStyle", "icon", "iconStyle"] },
			{ name: "Menú y pie", props: ["menu", "footer"] },
		],
		rules: [
			{
				when: { chart: null },
				disable: ["chartStyle"],
				reason: "El estilo de la gráfica solo aplica si la tarjeta lleva gráfica.",
			},
			{
				when: { icon: null },
				disable: ["iconStyle"],
				reason: "El estilo del icono solo aplica si la tarjeta lleva icono.",
			},
			{
				when: { chart: true, chartStyle: ["sparkline", "line", "header"] },
				disable: ["icon", "iconStyle"],
				reason: "Con gráfica, el icono solo sale en el estilo «area».",
			},
			{
				when: { change: null },
				disable: ["trend", "goodWhen", "period", "changeBadge"],
				reason: "Acompaña al cambio.",
			},
		],
	},
	AnimatedNumber: {
		props: { value: 1284.5, format: { style: "currency", currency: "EUR" } },
	},
	ActivityFeed: {
		props: { items: "Avisos" },
		shortcuts: [
			{
				label: "Historial de un gasto",
				props: { items: "Con archivo, etiquetas y cita", divider: "connector", size: "sm" },
			},
			{ label: "Conversación", props: { items: "Una conversación", type: "messages" } },
		],
		// The old name of `divider="connector"`
		tweaks: { connector: { kind: "hidden" } },
		groups: [{ name: "Propiedades", props: ["items", "type", "divider", "size"] }],
	},
	CalendarView: {
		wide: 1120,
		tall: true,
		props: { events: "Octubre", today: "29 de octubre a las 11:15" },
		tweaks: {
			defaultView: { kind: "hidden" },
			maxEvents: { kind: "number", min: 1, max: 5 },
			startHour: { kind: "number", min: 0, max: 23 },
		},
		shortcuts: [
			{ label: "Semana de trabajo", props: { view: "week", hours: "De 8 a 20" } },
			{ label: "Un día con el detalle al lado", props: { view: "day", aside: "Detalle de un evento" } },
		],
		groups: [
			{ name: "Lo esencial", props: ["view", "events", "today", "subtitle", "actions"] },
			{ name: "De cada vista", props: ["maxEvents", "startHour", "hours", "aside"] },
		],
		rules: [
			{
				when: { view: ["week", "day"] },
				disable: ["maxEvents"],
				reason: "Solo en la vista de mes.",
			},
			...[null, "month"].map((view) => ({
				when: { view },
				disable: ["startHour", "hours"],
				reason: "Solo en las vistas de semana y día.",
			})),
			...[null, ["month", "week"]].map((view) => ({
				when: { view },
				disable: ["aside"],
				reason: "Solo en la vista de día.",
			})),
		],
	},
	FilterMenu: {
		props: { fields: CAMPOS, operators: OPERADORES },
	},
	FilterPanel: {
		tall: true,
		props: { fields: CAMPOS, operators: OPERADORES, defaultValue: "Dos filtros" },
		tweaks: {
			defaultValue: {
				kind: "content",
				options: [
					{ label: "Sin filtros", value: [], code: "[]" },
					{
						label: "Dos filtros",
						value: DOS_FILTROS,
						code: '[\n\t{ field: "estado", operator: "es", value: ["pendiente"] },\n\t{ field: "concepto", operator: "contiene", value: "alq" },\n]',
					},
				],
			},
		},
	},
};
