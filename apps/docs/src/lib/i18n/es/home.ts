// The home and `/live/`. The islands get their part of it as a prop, so everything here is plain data.
import type { EventId, LiveEvent, TalkLine } from "../../../components/home/live";

/** What happens in the sample stream. The people and the figures are made up. */
const events: Record<EventId, LiveEvent> = {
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
};

/** The conversation, which goes round and round. */
const talk: TalkLine[] = [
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

export const home = {
	release: "Qué trae esta versión",
	/** The first part goes highlighted. */
	title: ["Busca", " antes de construir."],
	lead: "Lo más probable es que ya exista. {components} componentes, {icons} iconos y {rules} normas para las apps de jotis.me.",
	search: { label: "Buscar en Regula", placeholder: "Prueba con «fecha» o «aviso»" },
	frequentLabel: "Lo que más se busca:",
	frequent: [
		{ label: "Formularios", query: "formularios" },
		{ label: "Tablas", query: "tablas" },
		{ label: "Avisos", query: "avisos" },
		{ label: "Fechas", query: "fechas" },
		{ label: "Iconos", query: "iconos" },
	],
	install: {
		title: "Instálalo en un minuto",
		description: "Un paquete para los componentes, otro para los tokens. Next.js o Astro, con Tailwind.",
		more: "Seguir la instalación",
	},
	stream: {
		title: "Piezas para un directo de verdad",
		text: "Alertas, chat, metas, encuestas y escenas para Twitch y YouTube, pensadas para OBS. Lanza un evento y mira qué pasa.",
		large: "Ver el directo en grande",
		more: "Ver las piezas de Stream",
	},
	brandIntro: {
		title: "Un color, y toda la marca",
		text: "Dale el color de tu marca. Regula saca la escala entera, en claro y en oscuro, y lo oscurece si el texto de un botón no se va a leer.",
	},
	mcpIntro: {
		title: "Tu IA lee las normas, no las adivina",
		text: "Conecta el servidor MCP y tu agente consulta Regula antes de escribir. Elige un caso y sigue lo que pasa.",
		/** What the answers need to be understood: only in English, as the server answers in Spanish. */
		note: "",
		connect: "Sin cuenta y sin clave. Un comando:",
	},
	map: {
		title: "Por dónde seguir",
		standards: {
			title: "Normas",
			text: "{n} reglas de diseño y de código, cada una con su porqué y cómo se comprueba.",
		},
		components: {
			title: "Componentes",
			text: "{n}, para React y Astro. Cada uno con un límite de peso.",
		},
		icons: { title: "Iconos", text: "El set de línea de 24 px, con buscador." },
		changelog: { title: "Historial", text: "Qué cambia en cada versión y cómo pasarse." },
		button: "Nuevo gasto",
		feature: "Novedad",
		fix: "Arreglo",
	},
	sample: "Los nombres y las cifras del directo y de los gastos son de muestra. Las respuestas del servidor MCP son reales.",
	/** `/live/`. */
	livePage: {
		title: "Directo de muestra en grande",
		back: "Volver a la portada",
		heading: "Directo de muestra",
		turn: "Desplázalo de lado, o gira el móvil para verlo entero.",
	},
	/** `HomeStage`. */
	stage: {
		words: ["fecha", "aviso", "tabla"],
		search: "Buscar",
		view: "Vista",
		tabs: { resumen: "Resumen", movimientos: "Movimientos", ajustes: "Ajustes" },
		cancel: "Cancelar",
		save: "Guardar",
		rent: "Alquiler",
		paid: "Pagado",
		pending: "Pendiente",
		follower: "Nuevo seguidor",
		notifications: "Avisos por correo",
		notificationsHint: "Uno al vencer cada pago.",
		budget: "Presupuesto",
		people: "Personas",
		remember: "Recordarme",
		invoice: "Factura en PDF",
		days: ["Lun", "Mar", "Mié", "Jue", "Vie"],
		spending: "Gasto",
		spendingByDay: "Gasto por día",
		resume: "Seguir la muestra",
		pause: "Pausar la muestra",
	},
	/** `LiveDemo`. */
	live: {
		events,
		talk,
		follower: "Nuevo seguidor",
		raid: "Raid entrante",
		region: "Directo de muestra",
		chat: "Chat del directo",
		/** Of the figures. */
		locale: "es-ES",
		watching: 1358,
		goal: 1000,
		followers: "Seguidores",
		remaining: "Faltan {n} para la meta.",
		done: "Meta conseguida. Toca poner otra.",
		status: "En directo",
		viewers: "espectadores",
		onAir: "en emisión",
		channel: "Tu canal",
		send: "Lanza un evento",
		pause: "Pausar el chat",
		resume: "Seguir el chat",
	},
	/** `BrandDemo`. */
	brand: {
		colors: { indigo: "Índigo", blue: "Azul", pink: "Rosa", yellow: "Amarillo", green: "Verde" },
		other: "Otro color",
		yours: "Tu color",
		buttons: "El de los botones",
		save: "Guardar",
		readable: "El texto blanco se lee sobre tu color: los botones lo usan tal cual.",
		darker: "El texto blanco no se lee sobre tu color: los botones usan uno más oscuro.",
		month: "Gasto de octubre",
		open: "En curso",
		amount: "1.284,50 €",
		used: "Presupuesto usado",
		byMonth: "Gasto por mes",
		months: ["Jun", "Jul", "Ago", "Sep", "Oct"],
		spending: "Gasto",
		warn: "Avisar al llegar al 80 %",
		add: "Añadir gasto",
		export: "Exportar",
	},
	/** `McpDemo`: what the server answers is not here, it is asked at build time. */
	mcp: {
		/** What the agent searches for in the first case. */
		query: "fecha",
		agent: "tu agente",
		cases: "Casos",
		parts: "Partes de la sesión",
		goTo: "Ir a la parte {n} de {total}",
		pause: "Pausar",
		repeat: "Repetir",
		resume: "Seguir",
		/** What happens in each part of the session, in order. */
		steps: [
			"Pides lo que quieres, con tus palabras. No hace falta nombrar Regula.",
			"Antes de escribir código, tu agente pregunta al servidor MCP.",
			"Regula responde con lo que está publicado en esta web.",
			"Con la respuesta delante, tu agente hace el cambio.",
		],
		component: {
			label: "Un componente",
			wish: "Pon un campo para la fecha de entrega.",
			first: "Miro si ya hay uno.",
			found: { one: "{n} componente", other: "{n} componentes" },
			does: "Ya hay un DatePicker. Lo uso en vez de hacer otro.",
			file: "Pedido.tsx",
			diff: '+ import { DatePicker } from "@jotis-me/react";\n+ <DatePicker label="Fecha de entrega" />',
		},
		standard: {
			label: "Una norma",
			wish: "Añade un botón para publicar al lado de guardar.",
			first: "Miro qué dice la norma de los botones.",
			does: "Publicar es la acción principal, así que Guardar pasa a secundario.",
			file: "Editor.tsx",
			diff: '- <Button>Guardar</Button>\n+ <Button hierarchy="secondary">Guardar</Button>\n+ <Button>Publicar</Button>',
		},
		version: {
			label: "Una versión",
			wish: "Actualiza Regula. Estamos en la {from}.",
			first: "Miro qué ha cambiado desde entonces.",
			range: "De la {from} a la {latest}",
			breaks: "Rompe algo: {versions}",
			safe: "Nada que rompa",
			/** Between two versions of `adapt`. */
			and: " y la ",
			adapt: "La {versions} cambia algo que usas. Lo adapto y después subo la versión.",
			bump: "Nada rompe: subo la versión sin tocar tu código.",
		},
	},
};
export type HomeTexts = typeof home;
