// Puntos de partida del ejemplo interactivo del grupo «avisos-y-carga» del catálogo (design D3).
import type { Start } from "../playground";

export const avisosYCarga: Record<string, Start> = {
	Spinner: {
		props: { label: "Importando extracto…" },
	},
	Skeleton: {
		shortcuts: [{ label: "Un avatar", props: { circle: true, width: 48, height: 48 } }],
		props: { width: 160, height: 40 },
		tweaks: {
			width: { kind: "number", min: 8 },
			height: { kind: "number", min: 8 },
			radius: { kind: "number", min: 0, max: 32, step: 2 },
			lines: { kind: "number", min: 1, max: 8 },
		},
		rules: [
			{
				when: { lines: true },
				disable: ["width", "height", "radius", "circle"],
				reason: "Las líneas ocupan su hueco y tienen su propio alto.",
			},
			{ when: { circle: true }, disable: ["radius"], reason: "Un círculo ya es redondo." },
		],
	},
	Alert: {
		shortcuts: [
			{
				label: "Algo ha salido bien",
				props: {
					color: "success",
					title: "Extracto importado",
					description: "Se han añadido 24 movimientos.",
					actions: null,
				},
			},
			{
				label: "Aviso para toda la página",
				props: {
					color: "warning",
					variant: "full",
					title: "Mantenimiento esta noche",
					description: "De 2:00 a 3:00 no podrás entrar.",
					actions: null,
				},
			},
		],
		props: {
			color: "error",
			title: "No se pudo sincronizar",
			description: "Revisa la conexión con el banco.",
			actions: "Descartar y reintentar",
		},
		tweaks: { closeLabel: { kind: "hidden" } },
	},
	Notification: {
		shortcuts: [
			{
				label: "Mensaje de una persona",
				props: {
					avatar: "Con avatar",
					time: "Hace 2 min",
					title: "Arthur Dent",
					description: "¿Has visto la factura de la luz?",
				},
			},
			{
				label: "Un archivo que se sube",
				props: { title: "Subiendo recibo.pdf", description: "Queda poco.", progress: 60 },
			},
			{
				label: "Un fallo que se puede reintentar",
				props: {
					color: "error",
					title: "No se pudo enviar el recibo",
					description: "Revisa la conexión y vuelve a probar.",
					actions: "Reintentar",
				},
			},
		],
		props: {
			color: "success",
			title: "Pago registrado",
			description: "Has añadido 42,50 € a Suscripciones.",
		},
		tweaks: {
			closeLabel: { kind: "hidden" },
			progressLabel: { kind: "hidden" },
			progress: { kind: "number", min: 0, max: 100, step: 10 },
		},
		groups: [
			{ name: "Lo esencial", props: ["title", "description", "color", "icon", "actions"] },
			{ name: "Más contenido", props: ["avatar", "time", "image", "progress"] },
			{ name: "Cuándo se cierra", props: ["autoClose"] },
		],
		rules: [
			{ when: { avatar: true }, disable: ["icon", "color"], reason: "El avatar va en su sitio." },
			{ when: { actions: true }, disable: ["autoClose"], reason: "Con acciones no se cierra sola." },
		],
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
						code: "<RegistrarPago />",
						setup: [
							"function RegistrarPago() {",
							"\tconst { show } = useToast();",
							"\treturn (",
							"\t\t<Button",
							"\t\t\tonClick={() =>",
							"\t\t\t\tshow({",
							'\t\t\t\t\tcolor: "success",',
							'\t\t\t\t\ttitle: "Pago registrado",',
							'\t\t\t\t\tdescription: "Has añadido 42,50 € a Suscripciones.",',
							"\t\t\t\t})",
							"\t\t\t}",
							"\t\t>",
							"\t\t\tRegistrar pago",
							"\t\t</Button>",
							"\t);",
							"}",
						].join("\n"),
						imports: ["Button", "useToast"],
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
						code: "<EnviarRecibo />",
						setup: [
							"function EnviarRecibo() {",
							"\tconst { show } = useToast();",
							"\treturn (",
							"\t\t<Button",
							"\t\t\tonClick={() =>",
							"\t\t\t\tshow({",
							'\t\t\t\t\tcolor: "error",',
							'\t\t\t\t\ttitle: "No se pudo enviar el recibo",',
							'\t\t\t\t\tdescription: "Revisa la conexión y vuelve a probar.",',
							"\t\t\t\t})",
							"\t\t\t}",
							"\t\t>",
							"\t\t\tEnviar recibo",
							"\t\t</Button>",
							"\t);",
							"}",
						].join("\n"),
						imports: ["Button", "useToast"],
					},
					{
						label: "Solo título",
						value: { button: "Guardar", notice: { title: "Cambios guardados" } },
						code: "<Guardar />",
						setup: [
							"function Guardar() {",
							"\tconst { show } = useToast();",
							'\treturn <Button onClick={() => show({ title: "Cambios guardados" })}>Guardar</Button>;',
							"}",
						].join("\n"),
						imports: ["Button", "useToast"],
					},
					{
						label: "Con progreso",
						value: {
							button: "Subir recibo",
							notice: { title: "Subiendo recibo.pdf", progress: 0 },
							done: { title: "Recibo subido" },
						},
						code: "<SubirRecibo />",
						setup: [
							"function SubirRecibo() {",
							"\tconst { show, update } = useToast();",
							"\tconst subir = () => {",
							'\t\tconst id = show({ title: "Subiendo recibo.pdf", progress: 0 });',
							"\t\t// Aquí va tu subida, que avisa de cómo va",
							"\t\tsetTimeout(() => update(id, { progress: 60 }), 1000);",
							'\t\tsetTimeout(() => update(id, { title: "Recibo subido", progress: 100 }), 2000);',
							"\t};",
							"\treturn <Button onClick={subir}>Subir recibo</Button>;",
							"}",
						].join("\n"),
						imports: ["Button", "useToast"],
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
		tweaks: { closeLabel: { kind: "hidden" } },
		shortcuts: [
			{
				label: "Una línea sobre la página",
				props: { variant: "full", slim: true, theme: "brand", actions: null },
			},
			{
				label: "Apuntarse a un boletín",
				props: {
					icon: "Mail01",
					title: "Las novedades, en tu correo.",
					description: "Un mensaje al mes.",
					email: "Campo de correo",
					actions: null,
				},
			},
			{
				label: "Una oferta que se acaba",
				props: {
					icon: "Clock",
					title: "Un año al precio de diez meses.",
					description: "Solo unos días más.",
					countdown: "Quedan tres días",
				},
			},
		],
		groups: [
			{
				name: "Propiedades",
				props: [
					"title",
					"description",
					"theme",
					"variant",
					"slim",
					"icon",
					"actions",
					"email",
					"countdown",
				],
			},
		],
		rules: [{ when: { slim: true }, disable: ["icon"], reason: "En una línea no hay sitio." }],
	},
	EmptyState: {
		shortcuts: [
			{
				label: "Todavía no hay nada",
				props: {
					media: "illustration",
					illustration: "box",
					title: "Aún no hay gastos",
					description: "Añade el primero y verás aquí el resumen del mes.",
					actions: "Añadir gasto",
				},
			},
			{
				label: "Invitar a alguien",
				props: {
					media: "users-row",
					icon: "UserPlus01",
					title: "Invita a tu equipo",
					description: "Añade a las personas con las que compartes gastos.",
					actions: "Invitar",
				},
			},
			{
				label: "Página que no existe",
				props: {
					size: "lg",
					title: "Esta página no existe",
					description: "Puede que el enlace sea antiguo.",
					actions: "Volver al inicio",
				},
			},
		],
		props: {
			title: "Sin resultados",
			description: "Ningún movimiento coincide con «León».",
			actions: "Limpiar filtros",
			items: "Cinco personas",
		},
		groups: [
			{
				name: "Propiedades",
				props: ["title", "description", "actions", "media", "icon", "illustration", "items", "size"],
			},
		],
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
				when: { media: ["folder", "file", "folder-glass", "illustration"] },
				disable: ["icon"],
				reason: "Esta cabecera ya trae su dibujo.",
			},
			{
				when: { media: ["icon", "folder", "file", "folder-glass", "illustration"] },
				disable: ["items"],
				reason: "Solo con personas o integraciones.",
			},
		],
	},
	ProgressBar: {
		props: { value: 62, "aria-label": "Importación" },
		tweaks: { value: { kind: "number", min: 0, max: 100 } },
	},
	ProgressCircle: {
		props: { value: 62, label: "Usado", "aria-label": "Almacenamiento usado" },
		tweaks: { value: { kind: "number", min: 0, max: 100 } },
		shortcuts: [
			{
				label: "Espacio usado",
				props: { shape: "half", valueText: "6,2 GB" },
			},
		],
	},
	ProgressSteps: {
		props: { steps: "Alta de una empresa", current: 1, "aria-label": "Alta" },
		tweaks: { current: { kind: "number", min: 0, max: 4 } },
		rules: [
			{
				when: { variant: ["minimal", "minimal-connected"] },
				disable: ["orientation"],
				reason: "Los tipos mínimos van siempre en fila.",
			},
			{
				when: { variant: "icons-text" },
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
