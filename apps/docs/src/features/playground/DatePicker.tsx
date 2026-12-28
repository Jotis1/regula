// DatePicker en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";

export { DatePicker as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	min: {
		kind: "content",
		options: [
			{ label: "Desde hoy", value: new Date(new Date().setHours(0, 0, 0, 0)), code: "new Date()" },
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
