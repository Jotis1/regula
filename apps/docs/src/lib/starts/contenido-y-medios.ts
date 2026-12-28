// Puntos de partida del ejemplo interactivo del grupo «contenido-y-medios» del catálogo (design D3).
import type { Start } from "../playground";

export const contenidoYMedios: Record<string, Start> = {
	ImageViewer: { tall: true, props: { open: true, contained: true, images: "Tres imágenes" }, fill: 440 },
	QRCode: { props: { value: "https://regula.jotis.me", label: "QR para abrir Regula" } },
	MessageInput: {
		props: { placeholder: "Pregunta a Regula…" },
	},
	Message: {
		props: { author: "Regula", avatar: { initials: "Re" }, time: "10:24" },
		children: "He encontrado tres opciones por debajo de 200 €.",
	},
	CodeSnippet: {
		props: { language: "bash", code: "bun add @jotis-me/react" },
		// Written again and not read from `ATAJOS`: reading it here would send every shortcut to the browser
		shortcuts: [
			{ label: "Horizontal", props: { variant: "horizontal" } },
			{ label: "Vertical", props: { variant: "vertical" } },
			{
				label: "Con pestañas",
				props: {
					tabs: [
						{ label: "bun", code: "bun add @jotis-me/react", language: "bash" },
						{ label: "npm", code: "npm install @jotis-me/react", language: "bash" },
					],
				},
			},
			{ label: "Sin números de línea", props: { lineNumbers: false } },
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
			{ label: "Pegada de una consola", props: { lines: "Un texto pegado" } },
			{ label: "Salida plegada", props: { maxLines: 2 } },
			{ label: "Se escribe sola", props: { typing: true } },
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
