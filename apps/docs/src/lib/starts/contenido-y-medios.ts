// Puntos de partida del ejemplo interactivo del grupo «contenido-y-medios» del catálogo (design D3).
import type { Start } from "../playground";

export const contenidoYMedios: Record<string, Start> = {
	ImageViewer: { tall: true, props: { open: true, contained: true, images: "Tres imágenes" }, fill: 440 },
	QRCode: { props: { value: "https://regula.jotis.me", label: "QR para abrir Regula" } },
	MessageInput: {
		props: { placeholder: "Pregunta a Regula…" },
	},
	Message: {
		shortcuts: [
			{ label: "Enviado", props: { sent: true, status: "read" } },
			{ label: "Con respuesta", props: { type: "reply", reply: "Respuesta" } },
			{ label: "Con archivo", props: { type: "file", file: "Con archivo" } },
			{ label: "Escribiendo", props: { type: "typing", typing: true } },
		],
		props: { author: "Regula", avatar: { initials: "Re" }, time: "10:24" },
		children: "He encontrado tres opciones por debajo de 200 €.",
	},
	CodeSnippet: {
		props: { language: "bash", code: "bun add @jotis-me/react" },
		shortcuts: [
			{
				label: "En Rust",
				props: {
					language: "rust",
					title: "main.rs",
					code: 'fn main() {\n    // El sentido de la vida\n    let respuesta: u8 = 42;\n    println!("Es {respuesta}");\n}',
				},
			},
			{
				label: "Un cambio",
				props: {
					diff: true,
					language: "tsx",
					code: "- <Button>Guardar</Button>\n+ <Button>Publicar</Button>",
				},
			},
		],
		tweaks: {
			highlight: {
				kind: "content",
				options: [{ label: "Primera línea", value: [1], code: "[1]" }],
			},
		},
	},
	Terminal: {
		tall: true,
		props: { title: "regula", cwd: "~/regula", branch: "main", lines: "Una instalación" },
		shortcuts: [
			{ label: "Con un agente", props: { lines: "Una sesión con un agente", agentIcon: "Claude" } },
		],
	},
	VideoPlayer: {
		props: { duration: 125 },
	},
	Carousel: {
		props: { slides: "Tres diapositivas" },
	},
	CompareSlider: {
		props: {
			label: "Tema de la pantalla",
			before: "Pantalla oscura",
			after: "Pantalla clara",
			beforeLabel: "Oscuro",
			afterLabel: "Claro",
		},
	},
};
