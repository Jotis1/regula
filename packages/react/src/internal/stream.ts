// Base común de la familia Stream (Twitch), design §12. Sin "use client": la usan componentes de servidor.

import {
	BellRinging01,
	CalendarHeart01,
	CoinsHand,
	CoinsStacked02,
	Diamond01,
	Diamond02,
	Gift01,
	Heart,
	HeartHand,
	Lightning02,
	MessageHeartCircle,
	Star01,
	StickerSquare,
	Train,
	UserCheck01,
	UsersRight,
} from "@untitledui/icons";
import type { CSSProperties } from "react";
import { formatCurrency, formatNumber } from "./format.js";
import type { IconComponent } from "./icon.js";
import { plural } from "./plural.js";

/**
 * Raíz de cada componente de Stream: siempre en oscuro. `dark-mode` redefine los tokens en su subárbol (el
 * `data-theme="dark"` del bundle), así que se ve igual dentro de una página clara (`.jm-st` del bundle).
 */
export const STREAM_ROOT = "dark-mode font-body text-primary antialiased";

/** Cifras de reloj y contadores: Geist con números tabulares, para que no bailen al cambiar. */
export const TABULAR = "font-body tabular-nums";

/** A bar that changes its value: the same time and curve as `useTween`, so it goes along with its figure. */
export const STREAM_BAR =
	"transition-[width] duration-260 ease-[cubic-bezier(.215,.61,.355,1)] motion-reduce:transition-none";

export type StreamMotion = "enter" | "exit";

/**
 * Entrada y salida, la excepción acotada a "sin animaciones decorativas" (guía, Stream - Movimiento).
 * Entra en 250 ms con fundido y 8px de subida; sale en 200 ms subiendo 8px. Con `prefers-reduced-motion`,
 * solo fundido. Sin keyframes: la entrada es una transición desde `@starting-style` (variante `starting:`), así
 * que se ve al montar el elemento; la salida, una transición al cambiar `state` a `exit`. Curvas del bundle.
 * Con menos movimiento solo se anima `opacity` y el desplazamiento se queda en 0 (sin saltos).
 */
export function streamMotion(state: StreamMotion | undefined): string | undefined {
	if (state === "enter")
		return "transition-[opacity,translate] duration-250 ease-[cubic-bezier(.2,.7,.2,1)] starting:translate-y-2 starting:opacity-0 motion-reduce:transition-opacity motion-reduce:starting:translate-y-0";
	if (state === "exit")
		return "-translate-y-2 opacity-0 transition-[opacity,translate] duration-200 ease-in motion-reduce:translate-y-0 motion-reduce:transition-opacity";
	return undefined;
}

/** What can happen in a stream: the first eight and `streak`, `charity` and `hype` on Twitch, the rest on YouTube. */
export type StreamEventType =
	| "follow"
	| "sub"
	| "resub"
	| "gift"
	| "raid"
	| "bits"
	| "donation"
	| "redemption"
	| "streak"
	| "charity"
	| "hype"
	| "subscriber"
	| "member"
	| "milestone"
	| "memberGift"
	| "superChat"
	| "superSticker"
	| "jewels";

/** Icono y etiqueta de cada tipo de evento, compartidos por StreamAlert y StreamEvents. */
export const STREAM_EVENTS: Record<StreamEventType, { icon: IconComponent; label: string }> = {
	follow: { icon: Heart, label: "Nuevo seguidor" },
	sub: { icon: Star01, label: "Nueva suscripción" },
	resub: { icon: CalendarHeart01, label: "Suscripción renovada" },
	gift: { icon: Gift01, label: "Suscripciones regaladas" },
	raid: { icon: UsersRight, label: "Raid entrante" },
	bits: { icon: Diamond01, label: "Bits" },
	donation: { icon: CoinsHand, label: "Donación" },
	redemption: { icon: CoinsStacked02, label: "Canje de puntos" },
	streak: { icon: Lightning02, label: "Racha de directos" },
	charity: { icon: HeartHand, label: "Donación benéfica" },
	hype: { icon: Train, label: "Tren del hype" },
	subscriber: { icon: BellRinging01, label: "Nuevo suscriptor" },
	member: { icon: UserCheck01, label: "Nuevo miembro" },
	milestone: { icon: CalendarHeart01, label: "Aniversario de miembro" },
	memberGift: { icon: Gift01, label: "Membresías regaladas" },
	superChat: { icon: MessageHeartCircle, label: "Super Chat" },
	superSticker: { icon: StickerSquare, label: "Super Sticker" },
	jewels: { icon: Diamond02, label: "Regalo con joyas" },
};

/** Un tipo que no está en la lista (los pone Twitch) cuenta como `follow`. */
export const streamType = (type: StreamEventType): StreamEventType =>
	Object.hasOwn(STREAM_EVENTS, type) ? type : "follow";

export const streamEvent = (type: StreamEventType) => STREAM_EVENTS[streamType(type)];

export interface StreamEventData {
	amount?: number;
	months?: number;
	tier?: number | string;
	/** Nombre de la recompensa de un canje. Texto plano: lo escribe el canal en Twitch. */
	reward?: string;
	/** ISO code of the money in `amount`, such as `USD`. */
	currency?: string;
}

/** Money in its currency. The code comes from the platform: one that does not exist leaves the bare figure. */
export function streamMoney(amount: number, currency = "EUR"): string {
	try {
		return formatCurrency(amount, currency);
	} catch {
		return formatNumber(amount);
	}
}

const MONEY = new Set<StreamEventType>(["donation", "charity", "superChat", "superSticker"]);
const COUNTED = new Set<StreamEventType>(["bits", "raid", "gift", "memberGift", "streak", "jewels"]);

const MONTHS = { one: "# mes", other: "# meses" };
const STREAMS = { one: "# directo seguido", other: "# directos seguidos" };
const MEMBERSHIPS = { one: "# membresía regalada", other: "# membresías regaladas" };
const JEWELS = { one: "# joya", other: "# joyas" };

// What an event counts, to go next to its figure. Money needs no word: the currency is in the figure.
const UNITS: Partial<Record<StreamEventType, [one: string, other: string]>> = {
	raid: ["espectador", "espectadores"],
	bits: ["bit", "bits"],
	gift: ["suscripción regalada", "suscripciones regaladas"],
	memberGift: ["membresía regalada", "membresías regaladas"],
	jewels: ["joya", "joyas"],
};

/** The figure of an event that has one: whether it is money and, if not, what it counts. */
export function streamFigure(type: StreamEventType, amount?: number) {
	const unit = UNITS[type];
	if (amount == null || !(unit || MONEY.has(type))) return undefined;
	return { money: MONEY.has(type), unit: unit?.[amount === 1 ? 0 : 1] };
}

export type StreamAlertSize = "sm" | "md" | "lg";

const QUIET = new Set<StreamEventType>(["follow", "subscriber", "redemption", "streak"]);

/** How big an event is (design D3 of redesign-stream). Fifty is only a lot in euros: fifty yen are not. */
export function streamSize(
	type: StreamEventType,
	{ amount = 0, currency = "EUR" }: StreamEventData,
	message?: string,
): StreamAlertSize {
	const big =
		type === "raid" ||
		type === "hype" ||
		((type === "gift" || type === "memberGift") && amount >= 10) ||
		(type === "bits" && amount >= 1000) ||
		(MONEY.has(type) && currency.toUpperCase() === "EUR" && amount >= 50);
	if (big) return "lg";
	return QUIET.has(type) && !message ? "sm" : "md";
}

/** Texto por defecto de una alerta, con la voz de la suite (`stDetail` del bundle). */
export function streamDetail(type: StreamEventType, e: StreamEventData): string {
	switch (type) {
		case "follow":
			return "Ya no hay vuelta atrás.";
		case "sub":
			return e.tier ? `Suscripción de nivel ${e.tier}.` : "Gracias por el apoyo.";
		case "resub":
			return e.months ? `Lleva ${plural("es-ES", e.months, MONTHS)} por aquí.` : "Sigue por aquí.";
		case "gift": {
			const n = e.amount ?? 1;
			return `${formatNumber(n)} ${n === 1 ? "suscripción regalada" : "suscripciones regaladas"} al chat.`;
		}
		case "raid":
			return `${formatNumber(e.amount ?? 0)} espectadores acaban de aterrizar.`;
		case "bits":
			return `${formatNumber(e.amount ?? 0)} bits.`;
		case "donation":
		case "charity":
		case "superChat":
		case "superSticker":
			return typeof e.amount === "number" ? streamMoney(e.amount, e.currency) : "";
		case "streak":
			return e.amount ? `Lleva ${plural("es-ES", e.amount, STREAMS)}.` : "No se pierde ni uno.";
		case "hype":
			return "El chat se ha venido arriba.";
		case "subscriber":
			return "Se queda por el canal.";
		case "member":
			return e.tier ? `Miembro de nivel ${e.tier}.` : "Gracias por el apoyo.";
		case "milestone":
			return e.months ? `Miembro desde hace ${plural("es-ES", e.months, MONTHS)}.` : "Sigue por aquí.";
		case "memberGift":
			return `${plural("es-ES", e.amount ?? 1, MEMBERSHIPS)} al chat.`;
		case "jewels":
			return `${plural("es-ES", e.amount ?? 0, JEWELS)}.`;
		case "redemption":
			return e.reward ? `Ha canjeado ${e.reward}.` : "Ha canjeado una recompensa.";
	}
}

/** Línea corta de un evento en una lista: "Donación - 5,00 €", "Raid entrante - 1.284" (`stShort`). */
export function streamShort(type: StreamEventType, e: StreamEventData): string {
	let extra = "";
	if (MONEY.has(type) && typeof e.amount === "number") extra = streamMoney(e.amount, e.currency);
	else if ((type === "resub" || type === "milestone") && e.months)
		extra = plural("es-ES", e.months, MONTHS);
	else if (COUNTED.has(type) && e.amount != null) extra = formatNumber(e.amount);
	else if (type === "redemption" && e.reward) extra = e.reward;
	return streamEvent(type).label + (extra ? ` - ${extra}` : "");
}

/**
 * Claves estables para listas que crecen por un extremo (StreamEvents, ChatBox): `id` si lo hay y, si no, el
 * contenido, con un contador para los repetidos. Con la posición como clave, al entrar un elemento nuevo con la
 * lista llena no se monta nada y la entrada (`starting:`) no se ve.
 */
export function stableKeys<T>(items: T[], content: (item: T) => string): string[] {
	const seen = new Map<string, number>();
	return items.map((it) => {
		const id = (it as { id?: string | number }).id;
		const base = id != null ? `id:${id}` : content(it);
		const n = seen.get(base) ?? 0;
		seen.set(base, n + 1);
		return `${base}#${n}`;
	});
}

/** Texto de un nodo para derivar una clave: solo cadenas y números. */
export const keyText = (node: unknown) =>
	typeof node === "string" || typeof node === "number" ? String(node) : "";

/** Fecha de StreamCountdown y StreamScene: `Date`, texto ISO o milisegundos. */
export type StreamTime = Date | string | number;

const ms = (t: StreamTime) => new Date(t).getTime();

/** Segundos que quedan (nunca negativos): hasta `target` desde `now` (o la hora actual), o `seconds`. */
export function secondsLeft(p: { seconds?: number; target?: StreamTime; now?: StreamTime }): number {
	if (p.target != null)
		return Math.max(0, Math.round((ms(p.target) - (p.now != null ? ms(p.now) : Date.now())) / 1000));
	return Math.max(0, Math.floor(p.seconds ?? 0));
}

/** `90` → `01:30`; `3725` → `1:02:05` (h:mm:ss si pasa de una hora). */
export function streamClock(total: number): string {
	const t = Math.max(0, Math.floor(total));
	const h = Math.floor(t / 3600);
	const m = Math.floor((t % 3600) / 60);
	const s = t % 60;
	const z = (n: number) => String(n).padStart(2, "0");
	return `${h ? `${h}:${z(m)}` : z(m)}:${z(s)}`;
}

/**
 * Rejilla de `border-primary` desvanecida hacia los bordes (`.jm-st-grid` del bundle): StreamScene la usa cada
 * 96px con elipse 70 % × 65 %; ChannelBanner, cada 80px con 80 % × 90 %.
 * The lines are 2px of the canvas and never less than one of the screen: shrunk, they would disappear.
 */
export function streamGrid(size: number, ellipse: string): CSSProperties {
	// color-fijo: máscara de desvanecido (solo cuenta el alfa), como BackgroundPattern
	const mask = `radial-gradient(ellipse ${ellipse} at 50% 50%, black, transparent)`;
	const line = "max(2px, 1px / var(--stage-scale, 1))";
	return {
		backgroundImage: `linear-gradient(to right, var(--border-primary) ${line}, transparent ${line}), linear-gradient(to bottom, var(--border-primary) ${line}, transparent ${line})`,
		backgroundSize: `${size}px ${size}px`,
		backgroundPosition: "center",
		maskImage: mask,
		WebkitMaskImage: mask,
	};
}
