// Puntos de partida del ejemplo interactivo del grupo «datos» del catálogo (design D3).
import type { Start } from "../playground";

const COLUMNAS = [
	{ key: "concepto", label: "Concepto", primary: true },
	{ key: "fecha", label: "Fecha" },
	{ key: "importe", label: "Importe", align: "right" },
];

const FILAS = [
	{ id: "1", concepto: "Alquiler", fecha: "01 oct", importe: "650,00 €" },
	{ id: "2", concepto: "Electricidad", fecha: "05 oct", importe: "48,20 €" },
	{ id: "3", concepto: "Seguro del coche", fecha: "15 oct", importe: "210,00 €" },
	{ id: "4", concepto: "Gimnasio", fecha: "20 oct", importe: "35,00 €" },
];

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
		props: {
			items: [
				{ label: "Plan", value: "Pro" },
				{ label: "Próximo cobro", value: "3 ene 2027" },
				{ label: "NIF", value: null },
			],
		},
		rules: [{ when: { layout: "stacked" }, disable: ["align"], reason: 'Solo con layout="row".' }],
	},
	Table: {
		shortcuts: [
			{
				label: "Con orden",
				props: {
					columns: [
						{ key: "concepto", label: "Concepto", primary: true, sortable: true },
						{ key: "fecha", label: "Fecha", sortable: true },
						{ key: "importe", label: "Importe", align: "right", sortable: true },
					],
					defaultSort: { key: "importe", direction: "descending" },
				},
			},
		],
		wide: 1024,
		props: { title: "Movimientos", count: "240", columns: COLUMNAS, rows: FILAS },
	},
	MetricCard: {
		shortcuts: [
			{
				label: "Con gráfica",
				props: { chart: [820, 910, 880, 1100, 960, 1284], chartStyle: "sparkline" },
			},
			{ label: "Con área", props: { chart: [820, 910, 880, 1100, 960, 1284], chartStyle: "area" } },
			{ label: "Con icono", props: { icon: "CurrencyEuro", iconStyle: "featured" } },
			{ label: "Con icono moderno", props: { icon: "CurrencyEuro", iconStyle: "modern" } },
		],
		props: { label: "Gasto del mes", value: "1.284 €", change: "12%", period: "vs. septiembre" },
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
		],
	},
	AnimatedNumber: {
		props: { value: 1284.5, format: { style: "currency", currency: "EUR" } },
	},
	ActivityFeed: {
		props: {
			items: [
				{
					author: "Arthur Dent",
					avatar: { initials: "AD" },
					time: "Hace 2 h",
					text: "Ha pagado el alquiler",
				},
				{
					author: "Ford Prefect",
					avatar: { initials: "FP" },
					time: "Ayer",
					text: "Ha añadido una factura",
				},
			],
		},
	},
	CalendarView: {
		wide: 1120,
		tall: true,
		props: {},
		tweaks: { defaultView: { kind: "hidden" } },
	},
	FilterMenu: {
		props: { fields: CAMPOS, operators: OPERADORES },
	},
	FilterPanel: {
		tall: true,
		props: { fields: CAMPOS, operators: OPERADORES, defaultValue: "Sin filtros" },
		tweaks: {
			defaultValue: {
				kind: "content",
				options: [
					{ label: "Sin filtros", value: [], code: "[]" },
					{ label: "Dos filtros", value: DOS_FILTROS, code: JSON.stringify(DOS_FILTROS) },
				],
			},
		},
	},
};
