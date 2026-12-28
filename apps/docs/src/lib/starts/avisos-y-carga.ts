// Puntos de partida del ejemplo interactivo del grupo «avisos-y-carga» del catálogo (design D3).
import type { Start } from "../playground";

export const avisosYCarga: Record<string, Start> = {
	Spinner: {
		props: { label: "Importando extracto…" },
	},
	Skeleton: {
		shortcuts: [
			{ label: "Círculo", props: { circle: true, width: 48, height: 48 } },
			{ label: "Texto", props: { lines: 3, width: 240, height: 12 } },
		],
		props: { width: 160, height: 40 },
	},
	Alert: {
		shortcuts: [
			{ label: "Error", props: { color: "error", icon: "AlertCircle" } },
			{ label: "Aviso", props: { color: "warning", icon: "AlertTriangle" } },
			{ label: "Éxito", props: { color: "success", icon: "CheckCircle" } },
			{ label: "De marca", props: { color: "brand", icon: "InfoCircle" } },
		],
		props: {
			title: "No se pudo sincronizar",
			description: "Revisa la conexión con el banco.",
			actions: "Reintentar y ver más",
		},
	},
	Notification: {
		shortcuts: [
			{ label: "Con icono", props: { icon: "CheckCircle", color: "success" } },
			{ label: "Con avatar", props: { avatar: { initials: "AD" }, time: "Hace 2 min" } },
			{ label: "Con progreso", props: { progress: 60, progressLabel: "Importando…" } },
		],
		props: { title: "Pago registrado", description: "Has añadido 42,50 € a Suscripciones." },
	},
	ToastProvider: {
		// Starts with a button that launches the first notice, so the frame is not empty
		props: {
			children: {
				button: "Registrar pago",
				notice: {
					color: "success",
					title: "Pago registrado",
					description: "Has añadido 42,50 € a Suscripciones.",
				},
			},
		},
		tweaks: {
			// The region is fixed to the window: the example paints it in place
			className: { kind: "hidden" },
			// Dentro va el botón que lanza el aviso elegido (lo pinta el módulo del ejemplo, src/features/playground)
			children: {
				kind: "content",
				options: [
					{
						label: "Éxito",
						value: {
							button: "Registrar pago",
							notice: {
								color: "success",
								title: "Pago registrado",
								description: "Has añadido 42,50 € a Suscripciones.",
							},
						},
						code: '<Button onClick={() => show({ color: "success", title: "Pago registrado", description: "Has añadido 42,50 € a Suscripciones." })}>Registrar pago</Button>',
						imports: ["Button"],
					},
					{
						label: "Error",
						value: {
							button: "Enviar recibo",
							notice: {
								color: "error",
								title: "No se pudo enviar el recibo",
								description: "Revisa la conexión y vuelve a probar.",
							},
						},
						code: '<Button onClick={() => show({ color: "error", title: "No se pudo enviar el recibo", description: "Revisa la conexión y vuelve a probar." })}>Enviar recibo</Button>',
						imports: ["Button"],
					},
					{
						label: "Solo título",
						value: { button: "Guardar", notice: { title: "Cambios guardados" } },
						code: '<Button onClick={() => show({ title: "Cambios guardados" })}>Guardar</Button>',
						imports: ["Button"],
					},
					{
						label: "Con progreso",
						value: {
							button: "Subir recibo",
							notice: { title: "Subiendo recibo.pdf", progress: 0 },
							done: { title: "Recibo subido" },
						},
						code: [
							"<Button",
							"\tonClick={() => {",
							'\t\tconst id = show({ title: "Subiendo recibo.pdf", progress: 0 });',
							"\t\tsubir(recibo, {",
							"\t\t\tonProgress: (progress) => update(id, { progress }),",
							'\t\t\tonDone: () => update(id, { title: "Recibo subido", progress: 100 }),',
							"\t\t});",
							"\t}}",
							">",
							"\tSubir recibo",
							"</Button>",
						].join("\n"),
						imports: ["Button"],
					},
				],
			},
		},
	},
	Banner: {
		wide: 1120,
		props: {
			icon: "Zap",
			title: "Nueva versión de Regula.",
			description: "Ahora con presupuestos compartidos.",
			actions: "Ver novedades",
		},
	},
	EmptyState: {
		shortcuts: [
			{ label: "Con icono", props: { media: "icon", icon: "SearchLg" } },
			{ label: "Con ilustración", props: { media: "illustration", illustration: "box" } },
		],
		props: {
			title: "Sin resultados",
			description: "Ningún movimiento coincide con «León».",
			actions: "Limpiar filtros",
		},
		// Los pies son frases de la ficha (content/components/empty-state.md), letra a letra
		examples: [
			{
				do: {
					caption: "Di por qué está vacío y ofrece la siguiente acción.",
					specimens: [
						{
							props: {
								title: "Sin resultados",
								description:
									"Ningún movimiento coincide con «León». Prueba con otro término o quita filtros.",
								actions: [
									{
										component: "Button",
										props: { hierarchy: "secondary", size: "sm" },
										children: "Limpiar búsqueda",
									},
								],
							},
						},
					],
				},
				dont: {
					caption: 'Nada de "¡Ups!".',
					specimens: [{ props: { title: "¡Ups!", description: "Aquí no hay nada." } }],
				},
			},
		],
		rules: [
			{
				when: {
					media: [
						"icon",
						"folder",
						"file",
						"folder-glass",
						"users-radius",
						"users-row",
						"integrations",
					],
				},
				disable: ["illustration"],
				reason: "La ilustración solo se usa con media «illustration».",
			},
			{
				when: {
					media: [
						"folder",
						"file",
						"folder-glass",
						"users-radius",
						"users-row",
						"integrations",
						"illustration",
					],
				},
				disable: ["icon"],
				reason: "El icono solo se usa con media «icon».",
			},
		],
	},
	ProgressBar: {
		props: { value: 62, "aria-label": "Importación" },
	},
	ProgressCircle: {
		props: { value: 62, label: "Usado", "aria-label": "Almacenamiento usado" },
	},
	ProgressSteps: {
		props: { steps: "Alta de una empresa", current: 1, "aria-label": "Alta" },
		tweaks: { current: { kind: "number", min: 0, max: 4 } },
		rules: [
			{
				when: { type: ["minimal", "minimal-connected"] },
				disable: ["orientation"],
				reason: "Los tipos mínimos van siempre en fila.",
			},
			{
				when: { type: "icons-text" },
				disable: ["orientation"],
				reason: "Este tipo va siempre en columna.",
			},
		],
		shortcuts: [
			{
				label: "Asistente que se recorre",
				props: { orientation: "vertical", onChange: "Navegable", children: "Contenido del paso" },
			},
		],
	},
};
