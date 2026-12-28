// Apart from `es`, which goes with every component: only the ones that show events of a stream carry these texts.
import { formatNumber } from "../internal/format.js";
import type { StreamEventText, StreamEventType } from "../internal/stream.js";

/** A word that agrees with its figure. */
const word = (one: string, other: string) => (n: number) => (n === 1 ? one : other);
const months = word("mes", "meses");
const inARow = word("directo seguido", "directos seguidos");
const subs = word("suscripción regalada", "suscripciones regaladas");
const memberships = word("membresía regalada", "membresías regaladas");
const jewels = word("joya", "joyas");
const count = (n: number, unit: (n: number) => string) => `${formatNumber(n)} ${unit(n)}`;

/** Textos de cada tipo de evento del directo, en español. */
export const streamEvents: Record<StreamEventType, StreamEventText> = {
	follow: { name: "Nuevo seguidor", detail: () => "Ya no hay vuelta atrás." },
	sub: {
		name: "Nueva suscripción",
		detail: ({ tier }) => (tier ? `Suscripción de nivel ${tier}.` : "Gracias por el apoyo."),
	},
	resub: {
		name: "Suscripción renovada",
		unit: months,
		detail: ({ months: n }) => (n ? `Lleva ${count(n, months)} por aquí.` : "Sigue por aquí."),
	},
	gift: {
		name: "Suscripciones regaladas",
		unit: subs,
		detail: ({ amount = 1 }) => `${count(amount, subs)} al chat.`,
	},
	raid: {
		name: "Raid entrante",
		unit: word("espectador", "espectadores"),
		detail: ({ amount = 0 }) =>
			`${count(amount, word("espectador acaba", "espectadores acaban"))} de aterrizar.`,
	},
	bits: {
		name: "Bits",
		unit: word("bit", "bits"),
		detail: ({ amount = 0 }) => `${count(amount, word("bit", "bits"))}.`,
	},
	donation: { name: "Donación" },
	redemption: {
		name: "Canje de puntos",
		detail: ({ reward }) => (reward ? `Ha canjeado ${reward}.` : "Ha canjeado una recompensa."),
	},
	streak: {
		name: "Racha de directos",
		unit: inARow,
		detail: ({ amount }) => (amount ? `Lleva ${count(amount, inARow)}.` : "No se pierde ni uno."),
	},
	charity: { name: "Donación benéfica" },
	hype: { name: "Tren del hype", detail: () => "El chat se ha venido arriba." },
	subscriber: { name: "Nuevo suscriptor", detail: () => "Se queda por el canal." },
	member: {
		name: "Nuevo miembro",
		detail: ({ tier }) => (tier ? `Miembro de nivel ${tier}.` : "Gracias por el apoyo."),
	},
	milestone: {
		name: "Aniversario de miembro",
		unit: months,
		detail: ({ months: n }) => (n ? `Miembro desde hace ${count(n, months)}.` : "Sigue por aquí."),
	},
	memberGift: {
		name: "Membresías regaladas",
		unit: memberships,
		detail: ({ amount = 1 }) => `${count(amount, memberships)} al chat.`,
	},
	superChat: { name: "Super Chat" },
	superSticker: { name: "Super Sticker" },
	jewels: {
		name: "Regalo con joyas",
		unit: jewels,
		detail: ({ amount = 0 }) => `${count(amount, jewels)}.`,
	},
};
