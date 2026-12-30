// Puntos de partida del ejemplo interactivo del grupo «contenido-y-medios» del catálogo (design D3).
import type { Start } from "../playground";

export const contenidoYMedios: Record<string, Start> = {
	ImageViewer: {
		tall: true,
		props: { open: true, contained: true, images: "Tres imágenes", onClose: "Con cerrar" },
		fill: 440,
		tweaks: {
			// With it, the arrows do nothing until the app says so
			index: { kind: "hidden" },
			defaultIndex: { kind: "number", min: 0, max: 2 },
		},
		rules: [{ when: { images: "Una imagen" }, disable: ["defaultIndex"], reason: "Solo hay una." }],
	},
	FileAttachment: {
		props: { name: "Recibo de enero.pdf", detail: "200 KB", href: "#" },
	},
	QRCode: {
		props: { value: "Una web", label: "QR para abrir Regula" },
		tweaks: {
			label: { kind: "hidden" },
			size: { kind: "number", min: 96, max: 320, step: 8 },
		},
	},
	MessageInput: {
		props: { placeholder: "Pregunta a Regula…" },
		shortcuts: [
			{
				label: "Listo para enviar",
				props: { defaultValue: "Un borrador", attachments: "Un archivo" },
			},
			{
				label: "Hablar con un asistente",
				props: { variant: "advanced", toolbar: "Elegir la respuesta" },
			},
		],
		groups: [
			{
				name: "Propiedades",
				props: [
					"variant",
					"placeholder",
					"defaultValue",
					"attachments",
					"toolbar",
					"disabled",
					"sendLabel",
					"attachLabel",
				],
			},
		],
		rules: [
			...[null, ["minimal", "textarea"]].map((variant) => ({
				when: { variant },
				disable: ["toolbar", "attachLabel"],
				reason: "Solo se ve en «advanced».",
			})),
			{
				when: { variant: ["minimal", "advanced"] },
				disable: ["sendLabel"],
				reason: "Aquí el botón de enviar es un icono.",
			},
		],
	},
	Message: {
		shortcuts: [
			{
				label: "Enviado y leído",
				props: {
					sent: true,
					status: "read",
					author: "",
					children: "Perfecto, me quedo con la segunda.",
				},
			},
			{
				label: "No se ha podido enviar",
				props: {
					sent: true,
					status: "failed",
					author: "",
					children: "Perfecto, me quedo con la segunda.",
				},
			},
			{
				label: "Con reacciones y acciones",
				props: { reactions: "Con reacciones", actions: "Copiar, editar y borrar" },
			},
		],
		// Each type shows its own, and the rules leave out the rest
		props: {
			author: "Regula",
			avatar: { initials: "Re" },
			time: "10:24",
			reply: "Respuesta",
			file: "Con archivo",
			audio: "Una nota de voz",
			media: "Un recuerdo del puerto",
			link: "La web de Regula",
		},
		children: "He encontrado tres opciones por debajo de 200 €.",
		groups: [
			{ name: "Lo esencial", props: ["children", "type", "sent", "author", "time"] },
			{ name: "Estado", props: ["status", "online", "typing"] },
			{ name: "Debajo del mensaje", props: ["reactions", "actions"] },
			{ name: "Contenido de cada tipo", props: ["reply", "file", "audio", "media", "link"] },
		],
		rules: [
			...(
				[
					[
						"reply",
						["message", "file", "audio", "image", "video", "link-preview", "link", "typing"],
					],
					[
						"file",
						["message", "reply", "audio", "image", "video", "link-preview", "link", "typing"],
					],
					[
						"audio",
						["message", "reply", "file", "image", "video", "link-preview", "link", "typing"],
					],
					["media", ["message", "reply", "file", "audio", "link-preview", "link", "typing"]],
					["link", ["message", "reply", "file", "audio", "image", "video", "typing"]],
				] as const
			).flatMap(([prop, others]) =>
				[null, others].map((type) => ({
					when: { type },
					disable: [prop],
					reason: `Solo con el tipo que ${prop === "media" ? "lleva imagen o vídeo" : "lo usa"}.`,
				})),
			),
			{
				when: { type: ["file", "audio", "image", "video", "typing"] },
				disable: ["children"],
				reason: "Este tipo no lleva texto.",
			},
			{ when: { typing: true }, disable: ["type", "children"], reason: "Está escribiendo." },
			{ when: { sent: null }, disable: ["status"], reason: "Solo en los enviados." },
			{ when: { sent: true }, disable: ["online"], reason: "Un mensaje enviado no lleva avatar." },
		],
	},
	CodeSnippet: {
		props: { language: "tsx", title: "Guardar.tsx", code: "Un componente" },
		shortcuts: [
			{
				label: "En Rust",
				props: { code: "Un programa en Rust", language: "rust", title: "main.rs" },
			},
			{ label: "Un cambio", props: { code: "Un cambio", diff: true } },
			{
				label: "Una orden de instalación",
				props: { tabs: "Con pestañas", variant: "vertical" },
			},
		],
		tweaks: {
			language: {
				kind: "choice",
				values: [
					"tsx",
					"ts",
					"jsx",
					"js",
					"astro",
					"bash",
					"json",
					"css",
					"html",
					"python",
					"rust",
					"go",
					"sql",
					"yaml",
				],
			},
			maxHeight: { kind: "number", min: 80, max: 320, step: 20 },
		},
		groups: [
			{ name: "Lo esencial", props: ["code", "language", "title", "tabs", "variant"] },
			{ name: "Líneas", props: ["lineNumbers", "highlight", "diff", "maxHeight", "plain"] },
		],
		rules: [
			{
				when: { tabs: true },
				disable: ["code", "language", "title", "diff"],
				reason: "Cada pestaña lleva los suyos.",
			},
			{
				when: { code: ["Un componente", "Una orden", "Un programa en Rust"] },
				disable: ["diff"],
				reason: "Este código no lleva + ni - delante.",
			},
			{ when: { diff: true }, disable: ["highlight"], reason: "Un cambio ya marca sus líneas." },
			{
				when: { variant: "vertical" },
				disable: ["lineNumbers"],
				reason: "En vertical no hay números si no los pides.",
			},
		],
	},
	Terminal: {
		tall: true,
		props: { title: "regula", cwd: "~/regula", branch: "main", lines: "Una instalación" },
		shortcuts: [
			{ label: "Con un agente", props: { lines: "Una sesión con un agente", agentIcon: "Claude" } },
			{ label: "Explicada por partes", props: { lines: "Por partes", step: 0 } },
		],
		tweaks: {
			maxLines: { kind: "number", min: 1, max: 6 },
			step: { kind: "number", min: 0, max: 2 },
		},
		groups: [
			{ name: "Lo esencial", props: ["lines", "title", "cwd", "branch"] },
			{ name: "Cómo se cuenta", props: ["maxLines", "agentIcon", "step", "typing", "paused"] },
		],
		rules: [
			{
				when: { lines: ["Una instalación", "Una sesión con un agente", "Un texto pegado"] },
				disable: ["step"],
				reason: "Solo con una sesión por partes.",
			},
			{
				when: { lines: ["Una instalación", "Por partes", "Un texto pegado"] },
				disable: ["agentIcon"],
				reason: "Solo con un agente.",
			},
			{
				when: { lines: ["Una sesión con un agente", "Por partes", "Un texto pegado"] },
				disable: ["maxLines"],
				reason: "Esta sesión no tiene una salida larga.",
			},
			{ when: { typing: null }, disable: ["paused"], reason: "Para lo que se escribe solo." },
		],
	},
	VideoPlayer: {
		props: { src: "Un vídeo", poster: "Una foto", duration: 125 },
		rules: [
			{
				when: { src: "Un vídeo" },
				disable: ["duration"],
				reason: "La dice el propio vídeo. Solo cuenta sin src.",
			},
		],
		tweaks: { duration: { kind: "number", min: 5, step: 5 } },
	},
	Carousel: {
		props: { slides: "Tres fotos", "aria-label": "Fotos del viaje" },
		shortcuts: [
			{
				label: "Tira de tarjetas",
				props: { type: "strip", slides: "Seis tarjetas", slideWidth: 160 },
			},
		],
		tweaks: {
			// With it, the arrows do nothing until the app says so
			index: { kind: "hidden" },
			defaultIndex: { kind: "number", min: 0, max: 5 },
			slideWidth: { kind: "number", min: 120, max: 400, step: 20 },
		},
		groups: [
			{
				name: "Propiedades",
				props: ["slides", "type", "arrowStyle", "size", "defaultIndex", "slideWidth"],
			},
		],
		rules: [
			{
				when: { type: "strip" },
				disable: ["arrowStyle", "defaultIndex"],
				reason: "La tira se desliza y no lleva flechas.",
			},
			{ when: { type: "slides" }, disable: ["slideWidth"], reason: 'Solo con type="strip".' },
		],
	},
	CompareSlider: {
		props: {
			label: "Tema de la pantalla",
			before: "Pantalla oscura",
			after: "Pantalla clara",
			beforeLabel: "Oscuro",
			afterLabel: "Claro",
		},
		tweaks: {
			label: { kind: "hidden" },
			height: { kind: "number", min: 240, max: 480, step: 20 },
			ratio: { kind: "choice", values: ["16 / 9", "4 / 3", "1 / 1"] },
		},
		rules: [{ when: { ratio: true }, disable: ["height"], reason: "La proporción ya da el alto." }],
	},
};
