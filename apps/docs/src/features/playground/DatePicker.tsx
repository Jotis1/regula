// DatePicker en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { prepared, type Tweak } from "../../lib/playground";
import { TIPOS_DEL_FIGMA } from "../../lib/starts/tipos-del-figma";

export { DatePicker as Component } from "@jotis-me/react";

const LUNCH = ["13:30", "14:30"];
const DINNER = ["20:30", "21:30"];
const TABLES = ["13:30", { time: "14:30", disabled: true, note: "Completa" }, ...DINNER];

export const tweaks: Record<string, Tweak> = {
	min: {
		kind: "content",
		options: [
			{ label: "Desde hoy", value: new Date(new Date().setHours(0, 0, 0, 0)), code: "new Date()" },
		],
	},
	unavailable: {
		kind: "content",
		options: [
			{
				label: "Cerrado los lunes",
				value: (day: Date) => day.getDay() === 1,
				code: "(day) => day.getDay() === 1",
			},
			{
				label: "Sin fines de semana",
				value: (day: Date) => day.getDay() % 6 === 0,
				code: "(day) => day.getDay() % 6 === 0",
			},
		],
	},
	times: {
		kind: "content",
		options: [
			...(TIPOS_DEL_FIGMA.DatePicker?.times ?? []),
			prepared("Con una completa", TABLES),
			{
				label: "Los sábados, solo comidas",
				value: (day: Date | null) => (day?.getDay() === 6 ? LUNCH : [...LUNCH, ...DINNER]),
				code: '(day) => (day?.getDay() === 6 ? ["13:30", "14:30"] : ["13:30", "14:30", "20:30", "21:30"])',
			},
		],
	},
	presets: {
		kind: "content",
		options: [
			{
				label: "Meses",
				value: [
					{ label: "Octubre", start: new Date(2026, 9, 1), end: new Date(2026, 9, 31) },
					{ label: "Noviembre", start: new Date(2026, 10, 1), end: new Date(2026, 10, 30) },
					{ label: "Último trimestre", start: new Date(2026, 9, 1), end: new Date(2026, 11, 31) },
				],
				code: [
					"[",
					'\t{ label: "Octubre", start: new Date(2026, 9, 1), end: new Date(2026, 9, 31) },',
					'\t{ label: "Noviembre", start: new Date(2026, 10, 1), end: new Date(2026, 10, 30) },',
					'\t{ label: "Último trimestre", start: new Date(2026, 9, 1), end: new Date(2026, 11, 31) },',
					"]",
				].join("\n"),
			},
		],
	},
};
