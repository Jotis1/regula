// ChannelPanel en el ejemplo interactivo: un fichero por componente para que cada pagina cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";
import { data } from "./lib/options";

export { ChannelPanel as Component } from "@jotis-me/react";

const text = (label: string, value: string) => ({ label, value, code: value });

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			text("Una presentación", "Juego a cosas de miedo y cuento chistes malos para compensar."),
			text("Un aviso", "Sin spoilers. Quien los cuente, ve el directo en silencio."),
		],
	},
	rows: {
		kind: "content",
		options: [
			data("Horario", [
				{ label: "Lunes", value: "20:00" },
				{ label: "Miércoles", value: "20:00" },
				{ label: "Sábado", value: "17:00" },
			]),
			data("Equipo", [
				{ label: "Micrófono", value: "SM7B" },
				{ label: "Cámara", value: "ZV-E10" },
			]),
		],
	},
	action: {
		kind: "content",
		options: [
			data("Con botón", { label: "Suscribirme", href: "#" }),
			data("Botón destacado", {
				label: "Suscribirme",
				href: "#",
				hierarchy: "primary",
				icon: "ArrowRight",
			}),
		],
	},
};
