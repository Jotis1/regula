// What happens in the sample stream of the home. The people and the figures are made up.
import type { ChatMessage, StreamAlertProps } from "@jotis-me/react";

export interface LiveEvent {
	name: string;
	alert: StreamAlertProps;
	line: ChatMessage;
}

export const EVENTS = {
	follow: {
		name: "Seguidor",
		alert: { type: "follow", user: "lucia_pixel", platform: "twitch" },
		line: { type: "event", event: "follow", user: "lucia_pixel", text: "Ahora sigue el canal." },
	},
	raid: {
		name: "Raid",
		alert: { type: "raid", user: "SalaRetro", amount: 1284, platform: "twitch" },
		line: {
			type: "event",
			event: "raid",
			user: "SalaRetro",
			text: "Llega con 1.284 personas.",
			amount: 1284,
		},
	},
	superChat: {
		name: "Super Chat",
		alert: {
			type: "superChat",
			user: "Zaphod en Directo",
			amount: 20,
			message: "Un año viéndote. Gracias.",
			platform: "youtube",
			size: "lg",
		},
		line: {
			type: "superChat",
			user: "Zaphod en Directo",
			text: "Un año viéndote. Gracias.",
			amount: 20,
			platform: "youtube",
		},
	},
} satisfies Record<string, LiveEvent>;

export type EventId = keyof typeof EVENTS;

/** The conversation, which goes round and round. */
export const TALK: Omit<ChatMessage, "id">[] = [
	{ user: "lucia_pixel", text: "Acabo de llegar, ¿qué me he perdido?", tone: "purple" },
	{ user: "fordXL", text: "Dos caídas y un jefe.", tone: "orange", badges: ["mod"] },
	{ user: "TioBigotes", text: "¡Cuidado a la derecha!", tone: "brand", badges: ["sub"] },
	{ user: "Pixel_Panda", text: "Uf, por los pelos.", tone: "sky", badges: ["sub"] },
	{ user: "Zaphod_88", text: "Hoy cae la torre, lo noto.", tone: "pink", badges: ["vip"] },
	{ user: "cafeconleche", text: "Eso dijiste ayer.", tone: "pink" },
	{ user: "ElSilencioso", text: "Sube el volumen del juego, porfa.", tone: "emerald", badges: ["vip"] },
	{ user: "SalaRetro", text: "Esta música es una maravilla.", tone: "indigo" },
	{ user: "Pixel_Panda", text: "Buenas, ¿por dónde vamos?", tone: "sky", badges: ["sub"] },
	{ user: "fordXL", text: "Por la torre. Queda poco.", tone: "orange", badges: ["mod"] },
	{ user: "cafeconleche", text: "Ese salto no lo haces.", tone: "pink" },
	{ user: "ElSilencioso", text: "Yo digo que sí.", tone: "emerald", badges: ["vip"] },
];
