// Puntos de partida del ejemplo interactivo de los grupos de Stream del catálogo (design D3).
import type { Start } from "../playground";

export const stream: Record<string, Start> = {
	StreamAlert: {
		shortcuts: [
			{ label: "Suscripción", props: { type: "sub", tier: 1 } },
			{ label: "Resuscripción", props: { type: "resub", months: 6, tier: 1 } },
			{ label: "Regalo", props: { type: "gift", amount: 5 } },
			{ label: "Incursión", props: { type: "raid", amount: 1284 } },
			{ label: "Bits", props: { type: "bits", amount: 500 } },
			{
				label: "Donación",
				props: { type: "donation", amount: 10, message: "¡Gracias por el directo!" },
			},
		],
		props: { type: "raid", user: "TioBigotes", amount: 1284 },
		tweaks: { size: { kind: "choice", values: ["sm", "md", "lg"] } },
	},
	StreamEvents: {
		props: {
			items: [
				{ id: 2, type: "donation", user: "Zaphod_en_Directo", amount: 5, time: "2 min" },
				{ id: 1, type: "raid", user: "TioBigotes", amount: 1284, time: "9 min" },
			],
		},
	},
	StreamStatus: {
		props: { viewers: 1284, uptime: "2:14:05", category: "Just Chatting" },
		tweaks: { viewers: { kind: "number", min: 0 } },
	},
	StreamGoal: {
		props: { label: "Meta de seguidores", current: 840, goal: 1000, unit: "seguidores" },
	},
	ChatBadge: {
		props: {},
	},
	StreamPoll: {
		props: {
			title: "¿Abro la puerta?",
			seconds: 42,
			options: [
				{ id: "si", label: "Sí", votes: 12 },
				{ id: "no", label: "Ni loco", votes: 30 },
			],
			winnerId: "no",
		},
		tweaks: {
			seconds: { kind: "number", min: 0, max: 600, step: 1 },
			options: { kind: "hidden" },
			// `string | number` saldría como número: aquí son los ids de las opciones del ejemplo
			winnerId: { kind: "choice", values: ["si", "no"] },
			// `state` es el de la votación (no la entrada y la salida, que aquí van en `motion` y no se mueven)
			state: { kind: "choice", values: ["active", "locked", "ended"] },
			motion: { kind: "hidden" },
			labels: { kind: "hidden" },
		},
	},
	StreamCounter: {
		props: {
			items: [
				{ label: "Muertes", value: 37 },
				{ label: "Sustos", value: 12 },
			],
		},
	},
	StreamMeter: {
		props: { label: "Nivel de miedo", value: 64 },
		tweaks: { value: { kind: "number", min: 0, max: 100, step: 1 } },
	},
	StreamPinnedMessage: {
		props: {
			message: {
				user: "lucia_88",
				tone: "pink",
				badges: ["sub"],
				text: "¿Has mirado detrás del cuadro?",
			},
		},
	},
	ChatBox: {
		tall: true,
		props: {
			messages: [
				{ id: 1, user: "TioBigotes", tone: "sky", badges: ["mod"], text: "Bienvenidos todos." },
				{
					id: 2,
					user: "lucia_pixel",
					tone: "pink",
					badges: ["sub"],
					text: "Esa jugada la he visto yo.",
				},
				{
					id: 3,
					platform: "youtube",
					type: "superChat",
					user: "Zaphod en Directo",
					amount: 20,
					text: "Para el café.",
				},
				{
					id: 4,
					platform: "twitch",
					user: "fordXL",
					tone: "emerald",
					text: "La mejor jugada del año gatoHype",
					replyTo: { user: "lucia_pixel", text: "Esa jugada la he visto yo." },
				},
			],
		},
	},
	CamFrame: {
		props: { width: 360, name: "Tu canal", role: "ella/él" },
	},
	NowPlaying: {
		props: { title: "Cuatro paredes y un techo", artist: "Los Vecinos del Quinto", progress: 0.42 },
		tweaks: { progress: { kind: "number", min: 0, max: 1, step: 0.01 } },
	},
	StreamCountdown: {
		props: { seconds: 600, label: "Empezamos en" },
	},
	StreamScene: {
		shortcuts: [
			{
				label: "Empezando",
				props: { variant: "starting", seconds: 300, countdownLabel: "Para empezar" },
			},
			{
				label: "Vuelvo enseguida",
				props: { variant: "brb", seconds: 480, countdownLabel: "Vuelvo en" },
			},
		],
		props: { variant: "brb", seconds: 480, countdownLabel: "Vuelvo en" },
		// The example always paints an `<h2>` (its page has the `<h1>`): the control would not change anything
		tweaks: { headingLevel: { kind: "hidden" } },
	},
	ChannelPanel: {
		props: {
			title: "Horario",
			rows: [
				{ label: "Lunes", value: "20:00" },
				{ label: "Miércoles", value: "20:00" },
				{ label: "Sábado", value: "17:00" },
			],
		},
	},
	ChannelBanner: {
		wide: 1200,
		props: {
			name: "Tu canal",
			tagline: "Cuentas claras, directos tranquilos.",
			schedule: [
				{ day: "Lun", time: "20:00" },
				{ day: "Mié", time: "20:00" },
				{ day: "Sáb", time: "17:00" },
			],
			scale: 0.4,
		},
	},
};
