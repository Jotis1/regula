// StreamPinnedMessage en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";
import { EMOTES } from "./lib/chat";
import { data } from "./lib/options";

export { StreamPinnedMessage as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	message: {
		kind: "content",
		options: [
			data("Un mensaje", {
				user: "lucia_88",
				tone: "pink",
				badges: ["sub"],
				text: "¿Has mirado detrás del cuadro? gatoSusto",
			}),
			data("Una respuesta", {
				user: "TioBigotes",
				tone: "sky",
				badges: ["mod"],
				text: "A las 23:00 sorteamos dos claves gatoHype",
				replyTo: { user: "cafeconleche", text: "¿Cuándo es el sorteo?" },
			}),
			data("Un Super Chat", {
				platform: "youtube",
				type: "superChat",
				user: "Zaphod en Directo",
				amount: 20,
				text: "Para el café gatoOk",
			}),
			data("Eliminado", { type: "deleted", user: "spam_4000", text: "" }),
		],
	},
	emotes: { kind: "content", options: [EMOTES] },
};
