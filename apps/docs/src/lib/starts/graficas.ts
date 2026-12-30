// Puntos de partida del ejemplo interactivo del grupo «graficas» del catálogo (design D3).
import type { Start } from "../playground";

const HEIGHT = { kind: "number", min: 120, max: 480, step: 20 } as const;
/** The chart takes the whole width of its place: `width` only counts until it is measured. */
const WIDTH = { kind: "hidden" } as const;

export const graficas: Record<string, Start> = {
	LineChart: {
		tall: true,
		props: {
			"aria-label": "Gastos de agosto a enero",
			categories: ["Ago", "Sep", "Oct", "Nov", "Dic", "Ene"],
			series: "Gastos y presupuesto",
			format: "Euros",
			legend: "top",
		},
		shortcuts: [
			{
				label: "Miniatura para una tarjeta",
				props: { series: "Solo gastos", legend: false, interactive: false, height: 120 },
			},
			{
				label: "Un mes señalado",
				props: {
					series: "Solo gastos",
					legend: false,
					marker: "Con marcador",
					axisLabels: "Con títulos de ejes",
				},
			},
		],
		tweaks: { height: HEIGHT, width: WIDTH },
		groups: [
			{ name: "Lo esencial", props: ["series", "format", "legend", "area"] },
			{ name: "Detalles", props: ["marker", "axisLabels", "height", "interactive"] },
		],
	},
	BarChart: {
		tall: true,
		props: {
			"aria-label": "Gasto de agosto a enero",
			categories: "Meses",
			series: "Hogar y ocio",
			format: "Euros",
			legend: "top",
		},
		shortcuts: [
			{
				label: "Comparar categorías",
				props: {
					orientation: "horizontal",
					categories: "Categorías",
					series: "Una sola serie",
					legend: false,
				},
			},
			{
				label: "Miniatura para una tarjeta",
				props: { series: "Una sola serie", legend: false, interactive: false, height: 120 },
			},
		],
		tweaks: { height: HEIGHT, width: WIDTH },
		groups: [
			{
				name: "Lo esencial",
				props: ["series", "categories", "stacked", "orientation", "legend", "format"],
			},
			{ name: "Detalles", props: ["marker", "height", "interactive"] },
		],
	},
	PieChart: {
		tall: true,
		props: {
			"aria-label": "Gasto de octubre por categoría",
			center: "1.284 €",
			format: "Euros",
			data: "Tres categorías",
		},
		tweaks: {
			hole: { kind: "number", min: 0, max: 0.75, step: 0.05 },
			size: { kind: "number", min: 120, max: 320, step: 20 },
		},
		rules: [{ when: { hole: 0 }, disable: ["center"], reason: "Sin hueco no hay dónde ponerlo." }],
		groups: [
			{
				name: "Propiedades",
				props: ["data", "center", "hole", "size", "legend", "format", "interactive"],
			},
		],
	},
	ActivityGauge: {
		props: {
			"aria-label": "Actividad de hoy",
			label: "Actividad",
			value: "78 %",
			data: "Tres anillos",
		},
		groups: [{ name: "Propiedades", props: ["data", "label", "value", "size", "legend", "interactive"] }],
	},
	RadarChart: {
		tall: true,
		props: {
			"aria-label": "Actividad por día",
			axes: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
			legend: "bottom",
			series: "Dos semanas",
		},
		tweaks: {
			max: { kind: "number", min: 900, max: 2000, step: 100 },
			levels: { kind: "number", min: 2, max: 8 },
		},
		groups: [{ name: "Propiedades", props: ["series", "legend", "max", "levels", "interactive"] }],
	},
	ChartMarker: {
		props: { value: "1.218", label: "10 ene" },
		tweaks: { height: { kind: "number", min: 80, max: 240, step: 20 } },
		rules: [
			{ when: { variant: "minimal" }, disable: ["label"], reason: "El mínimo solo lleva el valor." },
			{ when: { tooltip: null }, disable: ["label"], reason: "Va en la burbuja." },
		],
	},
	ChartLegend: {
		props: { series: "Dos series" },
	},
};
