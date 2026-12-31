// Starts of the interactive example of the Stream groups of the catalog (design D3).
import type { Start } from "../playground";

const MONEY = ["donation", "charity", "superChat", "superSticker"];
const COUNTED = ["bits", "raid", "gift", "memberGift", "streak", "jewels"];
const PLAIN = ["follow", "sub", "resub", "redemption", "hype", "subscriber", "member", "milestone"];
/** Every event but these: where a piece of data of theirs is off. */
const except = (...types: string[]) => [...MONEY, ...COUNTED, ...PLAIN].filter((t) => !types.includes(t));
/** The sentences of the events are not in `RegulaMessages`: the example in English passes them, as an app would. */
const ENGLISH = { labels: "En inglés", locale: "en-GB" };
const CURRENCIES = ["EUR", "USD", "GBP"];

export const stream: Record<string, Start> = {
	StreamAlert: {
		props: { type: "raid", user: "TioBigotes", amount: 1284 },
		english: ENGLISH,
		tweaks: {
			size: { kind: "choice", values: ["sm", "md", "lg"] },
			currency: { kind: "choice", values: CURRENCIES },
		},
		rules: [
			{ when: { type: PLAIN }, disable: ["amount"], reason: "Este evento no lleva cifra." },
			{
				when: { type: [...PLAIN, ...COUNTED] },
				disable: ["currency"],
				reason: "Este evento no lleva dinero.",
			},
			{
				when: { type: except("redemption") },
				disable: ["reward"],
				reason: "Solo es para los canjes (redemption).",
			},
			{
				when: { type: except("resub", "milestone") },
				disable: ["months"],
				reason: "Solo es para las renovaciones (resub y milestone).",
			},
			{
				when: { type: except("sub", "member") },
				disable: ["tier"],
				reason: "Solo es para las altas (sub y member).",
			},
			{ when: { size: "sm" }, disable: ["message"], reason: "La alerta pequeña no enseña el mensaje." },
		],
		groups: [
			{ name: "Lo esencial", props: ["type", "user", "message", "size", "platform"] },
			{ name: "Datos del evento", props: ["amount", "currency", "months", "tier", "reward"] },
			{ name: "Cambiar lo que dice", props: ["label", "icon", "labels", "locale"] },
		],
		shortcuts: [
			{ label: "Suscripción nueva", props: { type: "sub", user: "fordXL", tier: 1 } },
			{
				label: "Renovación con mensaje",
				props: {
					type: "resub",
					user: "fordXL",
					months: 14,
					message: "Catorce meses y sigo sin entender el juego.",
				},
			},
			{ label: "Suscripciones de regalo", props: { type: "gift", user: "ElSilencioso", amount: 5 } },
			{
				label: "Donación con mensaje",
				props: {
					type: "donation",
					user: "Zaphod_en_Directo",
					amount: 10,
					message: "¡Gracias por el directo!",
				},
			},
			{
				label: "Canje de puntos",
				props: { type: "redemption", user: "lucia_pixel", reward: "Hidratarse" },
			},
		],
	},
	StreamEvents: {
		props: { items: "Una noche movida" },
		english: ENGLISH,
		tweaks: { max: { kind: "number", min: 1, max: 7 } },
	},
	StreamStatus: {
		props: { viewers: "1284", uptime: "2:14:05", category: "Just Chatting" },
		rules: [
			{
				when: { status: ["offline", "rerun"] },
				disable: ["viewers", "uptime"],
				reason: "Solo salen en directo.",
			},
		],
	},
	StreamGoal: {
		props: { label: "Meta de seguidores", current: 840, goal: 1000, unit: "seguidores" },
		tweaks: { currency: { kind: "choice", values: CURRENCIES } },
		rules: [
			{ when: { currency: true }, disable: ["unit"], reason: "Con dinero, la unidad es la moneda." },
		],
		shortcuts: [
			{
				label: "Meta de donaciones",
				props: { label: "Micrófono nuevo", current: 86, goal: 120, currency: "EUR" },
			},
			{
				label: "Tren del hype",
				props: {
					label: "Tren del hype",
					icon: "Zap",
					level: 3,
					current: 4200,
					goal: 5000,
					unit: "puntos",
				},
			},
		],
	},
	ChatBadge: {
		props: { size: 40 },
		tweaks: { size: { kind: "number", min: 18, max: 112 }, title: { kind: "hidden" } },
		rules: [
			{
				when: { src: true },
				disable: ["type"],
				set: { title: "Suscriptor de 12 meses" },
				reason: "La imagen del canal sustituye a las de la lista.",
			},
		],
	},
	StreamPoll: {
		props: {
			title: "¿Abro la puerta?",
			seconds: 42,
			options: "Dos respuestas",
			winnerId: "no",
		},
		tweaks: {
			seconds: { kind: "number", min: 0, max: 600, step: 1 },
			// `string | number` would come out as a number: here they are the ids of the options of the example
			winnerId: { kind: "choice", values: ["si", "no"] },
			// `state` is the one of the poll (not the enter and exit, which here go in `motion` and are not moved)
			state: { kind: "choice", values: ["active", "locked", "ended"] },
			motion: { kind: "hidden" },
			labels: { kind: "hidden" },
		},
		rules: [
			{
				when: { state: ["locked", "ended"] },
				disable: ["seconds"],
				reason: "El tiempo solo sale con la votación abierta.",
			},
			{
				when: { state: ["active", "locked"] },
				disable: ["winnerId"],
				reason: "Solo hay ganadora cuando termina (state en ended).",
			},
		],
		shortcuts: [
			{
				label: "Predicción terminada",
				props: { type: "prediction", state: "ended", winnerId: "no" },
			},
		],
	},
	StreamCounter: {
		props: { items: "Dos contadores" },
	},
	StreamMeter: {
		props: { label: "Nivel de miedo", value: 64 },
		tweaks: { value: { kind: "number", min: 0, max: 100, step: 1 } },
		shortcuts: [{ label: "Lleno", props: { value: 100, full: true } }],
	},
	StreamPinnedMessage: {
		props: { message: "Un mensaje", emotes: "Los de ejemplo" },
	},
	ChatBox: {
		tall: true,
		props: { messages: "Cuatro mensajes", emotes: "Los de ejemplo" },
		// It only changes what a screen reader says
		tweaks: { announce: { kind: "hidden" } },
		groups: [
			{ name: "Lo esencial", props: ["messages", "emotes", "size", "width", "height"] },
			{ name: "Aspecto y uso", props: ["translucent", "fade", "animate", "onSelect", "locale"] },
		],
		shortcuts: [
			{
				label: "Encima del juego",
				props: { messages: "Un chat lleno", translucent: true, animate: true },
			},
			{
				label: "Panel para moderar",
				props: { messages: "Un chat lleno", onSelect: "Seleccionable", size: "sm", fade: false },
			},
		],
	},
	CamFrame: {
		props: { width: 360, live: true, name: "Tu canal", role: "ella/él" },
	},
	NowPlaying: {
		props: {
			title: "Cuatro paredes y un techo",
			artist: "Los Vecinos del Quinto",
			cover: "Carátula",
			progress: 0.42,
		},
		tweaks: { progress: { kind: "number", min: 0, max: 1, step: 0.01 } },
	},
	StreamCountdown: {
		props: { seconds: 600, label: "Empezamos en" },
		tweaks: { seconds: { kind: "number", min: 0 } },
	},
	StreamScene: {
		wide: 1920,
		props: {
			type: "brb",
			seconds: 480,
			countdownLabel: "Vuelvo en",
			channel: "Tu canal",
			next: "Próximo directo: jueves a las 22:00",
			handle: "twitch.tv/tucanal",
		},
		tweaks: {
			// The example always paints an `<h2>` (its page has the `<h1>`): the control would not change anything
			headingLevel: { kind: "hidden" },
			// The canvas already paints it at its size and shrinks it
			scale: { kind: "hidden" },
			seconds: { kind: "number", min: 0 },
			// 16:9 and 21:9
			width: { kind: "choice", values: ["1920", "2580"], coerce: true },
		},
		rules: [
			{
				when: { type: ["ending", "offline"] },
				disable: ["seconds", "paused", "countdownLabel"],
				reason: "Solo hay cuenta atrás al empezar y en la pausa.",
			},
			{
				when: { facts: true },
				disable: ["channel", "next", "handle"],
				reason: "Los datos de facts ocupan su sitio.",
			},
		],
		groups: [
			{ name: "Lo esencial", props: ["type", "title", "subtitle", "aside", "width"] },
			{ name: "Cuenta atrás", props: ["seconds", "countdownLabel", "paused"] },
			{ name: "Línea de abajo", props: ["channel", "next", "handle", "facts"] },
		],
		shortcuts: [
			{
				label: "Empezando",
				props: { type: "starting", seconds: 300, countdownLabel: "Para empezar" },
			},
			{ label: "Pausa con el chat al lado", props: { aside: "El chat", facts: "Tres datos" } },
			{ label: "Canal desconectado", props: { type: "offline", facts: "Un dato" } },
		],
	},
	ChannelPanel: {
		props: { title: "Horario", rows: "Horario" },
		shortcuts: [
			{
				label: "Quién soy",
				props: { title: "Quién soy", icon: "User01", children: "Una presentación", rows: "" },
			},
			{
				label: "Suscríbete",
				props: {
					title: "Apoya el canal",
					icon: "Star01",
					children: "Una presentación",
					rows: "",
					action: "Botón destacado",
				},
			},
		],
	},
	ChannelBanner: {
		wide: 1200,
		props: {
			name: "Tu canal",
			tagline: "Cuentas claras, directos tranquilos.",
			schedule: "Tres días",
		},
		// Without `scale` it fits its container, which here is already as wide as the banner
		tweaks: { scale: { kind: "hidden" } },
	},
};
