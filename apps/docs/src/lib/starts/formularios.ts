// Puntos de partida del ejemplo interactivo del grupo «formularios» del catálogo (design D3).
import type { Start } from "../playground";
import { SELECTORES, TIPOS_DEL_FIGMA } from "./tipos-del-figma";

/** Los tipos del selector `type` de Input (los de `SELECTORES`, en ./tipos-del-figma): sus reglas dicen con cuáles no aplica cada prop. */
const TIPOS_DE_INPUT = SELECTORES.Input?.type?.values ?? [];

const TIPOS_DE_COLOR = [
	"solid",
	"gradient",
	"image",
	"swatch",
	"saved-sm",
	"saved-md",
	"brand",
	"gray",
	"minimal",
	"hue-slider",
	"transparency-slider",
	"palette",
];

export const formularios: Record<string, Start> = {
	Autocomplete: {
		props: {
			type: "email",
			label: "Correo",
			placeholder: "tu@jotis.me",
			hint: "Prueba con arthur@gm o arthur@gmai.com.",
		},
		tweaks: {
			options: {
				kind: "content",
				options: [
					{
						label: "Ciudades",
						value: ["Granada", "Málaga", "Sevilla", "Valencia", "Zaragoza"],
						code: '["Granada", "Málaga", "Sevilla", "Valencia", "Zaragoza"]',
					},
					{
						label: "Comercios con icono",
						value: [
							{ value: "super", label: "Supermercado", supporting: "Casa", icon: "HomeLine" },
							{ value: "cine", label: "Cine Capitol", supporting: "Ocio", icon: "Play" },
						],
						code: '[\n\t{ value: "super", label: "Supermercado", supporting: "Casa", icon: HomeLine },\n\t{ value: "cine", label: "Cine Capitol", supporting: "Ocio", icon: Play },\n]',
					},
				],
			},
		},
		shortcuts: [
			{
				label: "Buscar una ciudad",
				props: {
					type: "text",
					label: "Ciudad",
					placeholder: "Escribe una ciudad",
					hint: "Prueba con «mal».",
					options: "Ciudades",
				},
			},
			{
				label: "Resultados de un servidor",
				props: {
					type: "text",
					label: "Comercio",
					placeholder: "Busca un comercio",
					hint: "",
					options: "Comercios con icono",
					filter: false,
					loading: true,
				},
			},
		],
		rules: [
			{
				when: { type: "email" },
				disable: ["filter", "options"],
				reason: "Con el correo se sugieren dominios.",
			},
		],
	},
	FieldGroup: {
		props: { label: "Avisos", hint: "Puedes elegir varios.", children: "Casillas" },
		shortcuts: [
			{
				label: "Dirección de envío",
				props: {
					label: "Dirección de envío",
					hint: "",
					children: "Dirección",
					appearance: "card",
				},
			},
		],
	},
	Input: {
		shortcuts: [
			{
				label: "Dirección web",
				props: { type: "url", label: "Web", prefix: "https://", placeholder: "jotis.me" },
			},
			{
				label: "Teléfono con prefijo",
				props: {
					type: "tel",
					label: "Teléfono",
					placeholder: "612 345 678",
					leadingSelect: "Prefijo telefónico",
				},
			},
			{
				label: "Importe con divisa",
				props: { type: "text", label: "Importe", placeholder: "1.000,00", trailingSelect: "Divisa" },
			},
			{
				label: "Contraseña",
				props: { type: "password", label: "Contraseña", placeholder: "", defaultValue: "contraseña" },
			},
			{
				label: "Clave para copiar",
				props: {
					type: "password",
					label: "Clave de API",
					placeholder: "",
					defaultValue: "clave-de-ejemplo",
					readOnly: true,
					trailingButton: "Copiar",
				},
			},
			{
				label: "Tarjeta de pago",
				props: { type: "card", label: "Tarjeta", placeholder: "1234 1234 1234 1234" },
			},
			{ label: "Archivo", props: { type: "file", label: "Adjunto", placeholder: "" } },
		],
		props: { label: "Correo", type: "email", placeholder: "tu@jotis.me" },
		tweaks: {
			placeholder: { kind: "text" },
			disabled: { kind: "toggle" },
			trailing: { kind: "icon" },
			pickerLabel: { kind: "hidden" },
			leadingSelect: {
				kind: "content",
				options: [
					{
						label: "Prefijo telefónico",
						value: { label: "Prefijo", options: ["+34", "+351", "+33"], defaultValue: "+34" },
						code: '{\n\tlabel: "Prefijo",\n\toptions: ["+34", "+351", "+33"],\n\tdefaultValue: "+34",\n}',
					},
				],
			},
			trailingSelect: {
				kind: "content",
				options: [
					{
						label: "Divisa",
						value: { label: "Divisa", options: ["EUR", "USD", "GBP"], defaultValue: "EUR" },
						code: '{\n\tlabel: "Divisa",\n\toptions: ["EUR", "USD", "GBP"],\n\tdefaultValue: "EUR",\n}',
					},
				],
			},
		},
		rules: [
			{
				when: { type: TIPOS_DE_INPUT.filter((t) => t !== "password") },
				disable: ["revealable"],
				reason: 'Solo con type="password".',
			},
			{
				when: { type: TIPOS_DE_INPUT.filter((t) => t !== "file") },
				disable: ["chooseFileLabel", "noFileLabel"],
				reason: 'Solo con type="file".',
			},
			{
				when: { type: TIPOS_DE_INPUT.filter((t) => t !== "card") },
				disable: ["cardLogos"],
				reason: 'Solo con type="card", al escribir el número.',
			},
		],
		// Los pies son frases de la ficha (content/components/input.md), letra a letra
		examples: [
			{
				do: {
					caption:
						"Etiqueta siempre visible (el borde del campo es suave, la etiqueta es lo que lo identifica).",
					specimens: [{ props: { label: "Correo", placeholder: "tu@jotis.me" } }],
					width: 280,
				},
				dont: {
					caption: "El placeholder es un ejemplo, nunca la etiqueta.",
					specimens: [{ props: { "aria-label": "Correo", placeholder: "Correo" } }],
					width: 280,
				},
			},
		],
	},
	NumberInput: {
		props: { label: "Invitados", defaultValue: 2, min: 1, max: 12 },
		tweaks: {
			decrementLabel: { kind: "hidden" },
			incrementLabel: { kind: "hidden" },
			placeholder: { kind: "hidden" },
			step: { kind: "number", min: 0.5, step: 0.5 },
			formatOptions: {
				kind: "content",
				options: [
					{
						label: "Euros",
						value: { style: "currency", currency: "EUR" },
						code: '{ style: "currency", currency: "EUR" }',
					},
					{
						label: "Kilos",
						value: { style: "unit", unit: "kilogram" },
						code: '{ style: "unit", unit: "kilogram" }',
					},
				],
			},
		},
		shortcuts: [
			{
				label: "Presupuesto en euros",
				props: {
					label: "Presupuesto",
					defaultValue: 250,
					min: 0,
					max: 1000,
					step: 50,
					formatOptions: "Euros",
				},
			},
		],
	},
	TagInput: {
		props: { label: "Etiquetas", defaultValue: ["diseño", "código"] },
	},
	VerificationCodeInput: {
		props: { label: "Código de verificación" },
	},
	Textarea: {
		props: { label: "Descripción", placeholder: "Escribe una nota", hint: "Máximo 300 caracteres." },
		tweaks: {
			placeholder: { kind: "text" },
			rows: { kind: "number", min: 1, max: 12 },
			disabled: { kind: "toggle" },
		},
		rules: [
			{
				when: { defaultTags: null },
				disable: ["tagPlacement"],
				reason: "La posición de las etiquetas solo aplica si el campo lleva etiquetas.",
			},
			{
				when: { defaultTags: true },
				disable: ["rows", "size"],
				reason: "Con etiquetas, el campo crece con ellas y no cambia de tamaño.",
			},
		],
	},
	Select: {
		props: { label: "Categoría", placeholder: "Elige una", options: ["Casa", "Coche", "Ocio"] },
		tweaks: {
			type: { kind: "choice", values: ["tags"] },
			emptyLabel: { kind: "hidden" },
			options: {
				kind: "content",
				options: [
					...(TIPOS_DEL_FIGMA.Select?.options ?? []),
					{
						label: "Personas con avatar",
						value: [
							{ value: "arthur", label: "Arthur Dent", supporting: "@arthur", avatar: {} },
							{ value: "ford", label: "Ford Prefect", supporting: "@ford", avatar: {} },
							{ value: "trillian", label: "Trillian", supporting: "@trillian", avatar: {} },
						],
						code: '[\n\t{ value: "arthur", label: "Arthur Dent", supporting: "@arthur", avatar: {} },\n\t{ value: "ford", label: "Ford Prefect", supporting: "@ford", avatar: {} },\n\t{ value: "trillian", label: "Trillian", supporting: "@trillian", avatar: {} },\n]',
					},
					{
						label: "Estados con punto",
						value: [
							{ value: "pagado", label: "Pagado", dot: "success" },
							{ value: "pendiente", label: "Pendiente", dot: "warning" },
							{ value: "vencido", label: "Vencido", dot: "error" },
						],
						code: '[\n\t{ value: "pagado", label: "Pagado", dot: "success" },\n\t{ value: "pendiente", label: "Pendiente", dot: "warning" },\n\t{ value: "vencido", label: "Vencido", dot: "error" },\n]',
					},
				],
			},
		},
		shortcuts: [
			{
				label: "Asignar a una persona",
				props: {
					label: "Responsable",
					placeholder: "Busca a alguien",
					searchable: true,
					options: "Personas con avatar",
				},
			},
			{
				label: "Estado de un recibo",
				props: {
					label: "Estado",
					placeholder: "",
					options: "Estados con punto",
					defaultValue: "pagado",
				},
			},
		],
		rules: [
			{
				when: { type: "tags" },
				disable: ["searchable"],
				reason: "Con etiquetas, el buscador va siempre dentro de la lista.",
			},
		],
	},
	MultiSelect: {
		props: {
			label: "Equipos",
			placeholder: "Elige equipos",
			options: ["Ingeniería", "Diseño", "Producto", "Márketing"],
			defaultValue: ["Ingeniería", "Diseño"],
		},
		tweaks: {
			options: {
				kind: "content",
				options: [
					{
						label: "Con texto de apoyo",
						value: [
							{ value: "Ingeniería", label: "Ingeniería", supporting: "12 personas" },
							{ value: "Diseño", label: "Diseño", supporting: "4 personas" },
							{ value: "Producto", label: "Producto", supporting: "3 personas" },
						],
						code: '[\n\t{ value: "Ingeniería", label: "Ingeniería", supporting: "12 personas" },\n\t{ value: "Diseño", label: "Diseño", supporting: "4 personas" },\n\t{ value: "Producto", label: "Producto", supporting: "3 personas" },\n]',
					},
				],
			},
			defaultValue: {
				kind: "content",
				options: [
					{
						label: "Dos elegidos",
						value: ["Ingeniería", "Diseño"],
						code: '["Ingeniería", "Diseño"]',
					},
				],
			},
			searchLabel: { kind: "hidden" },
			emptyTitle: { kind: "hidden" },
			emptyDescription: { kind: "hidden" },
			clearSearchLabel: { kind: "hidden" },
			resetLabel: { kind: "hidden" },
			selectAllLabel: { kind: "hidden" },
		},
		rules: [
			{
				when: { defaultValue: true },
				disable: ["placeholder"],
				reason: "Solo se ve sin nada elegido.",
			},
		],
	},
	Checkbox: {
		props: { label: "Recordarme", hint: "Mantén la sesión 30 días." },
		tweaks: { disabled: { kind: "toggle" } },
	},
	Radio: {
		props: { name: "plan", value: "mensual", label: "Mensual" },
		tweaks: { disabled: { kind: "toggle" } },
	},
	RadioGroup: {
		shortcuts: [
			{
				label: "Elegir cómo pagar",
				props: {
					label: "Método de pago",
					appearance: "icon-simple",
					options: "Métodos de pago",
					defaultValue: "visa",
				},
			},
		],
		// As cards: the icons, the prices and `indicator` are only seen there
		props: {
			label: "Plan",
			appearance: "card",
			defaultValue: "mensual",
			options: [
				{ value: "mensual", label: "Mensual" },
				{ value: "anual", label: "Anual", hint: "Dos meses gratis" },
			],
		},
		rules: [
			{
				when: { appearance: "default" },
				disable: ["indicator"],
				reason: "Solo en tarjetas.",
			},
		],
	},
	Toggle: {
		props: { label: "Avisos por correo" },
	},
	Slider: {
		props: { "aria-label": "Volumen" },
		tweaks: { step: { kind: "number", min: 1 } },
		shortcuts: [
			{
				label: "Rango de precios",
				props: { range: true, label: "bottom", formatValue: "Euros", "aria-label": "Precio" },
			},
		],
		rules: [
			{
				when: { label: null },
				disable: ["formatValue"],
				reason: "Hace falta label para ver el valor.",
			},
		],
	},
	DatePicker: {
		shortcuts: [
			{ label: "Cita con hora", props: { time: true, label: "Empieza" } },
			{
				label: "Reservar mesa",
				props: { inline: true, unavailable: "Cerrado los lunes", times: "Con una completa" },
			},
			{ label: "Rango con accesos rápidos", props: { range: true, inline: true, presets: "Meses" } },
		],
		props: { label: "Fecha de nacimiento" },
		tall: true,
		rules: [
			{
				when: { inline: true },
				disable: [
					"label",
					"placeholder",
					"size",
					"presentation",
					"disabled",
					"hint",
					"error",
					"required",
				],
				reason: "Con el calendario a la vista no hay campo.",
			},
			{
				when: { range: true },
				disable: ["time", "times"],
				reason: "Un rango no lleva hora.",
			},
		],
	},
	FileUpload: {
		props: {
			accept: ".csv",
			hint: "CSV (máx. 10 MB)",
			files: [{ name: "gastos-octubre.csv", size: 245760, progress: 60 }],
		},
		tweaks: {
			files: {
				kind: "content",
				options: [
					{
						label: "Uno listo y otro con error",
						value: [
							{ name: "gastos-octubre.csv", size: 245760, status: "complete" },
							{
								name: "gastos-2027.csv",
								size: 12582912,
								status: "error",
								error: "Pasa de 10 MB.",
							},
						],
						code: '[\n\t{ name: "gastos-octubre.csv", size: 245760, status: "complete" },\n\t{ name: "gastos-2027.csv", size: 12582912, status: "error", error: "Pasa de 10 MB." },\n]',
					},
				],
			},
		},
		rules: [
			{ when: { files: null }, disable: ["progressStyle"], reason: "Hace falta un archivo subiendo." },
		],
	},
	ColorPicker: {
		props: { defaultValue: "#4f39f6", swatches: ["#4f39f6", "#00a63e", "#e7000b", "#fe9a00"] },
		tall: true,
		tweaks: {
			alpha: { kind: "hidden" },
			model: { kind: "hidden" },
			hexLabel: { kind: "hidden" },
			hueLabel: { kind: "hidden" },
			defaultAlpha: { kind: "number", min: 0, max: 1, step: 0.1 },
			tabs: {
				kind: "content",
				options: [
					{ label: "Sin imagen", value: ["solid", "gradient"], code: '["solid", "gradient"]' },
					{ label: "Solo color", value: ["solid"], code: '["solid"]' },
					{ label: "Solo degradado", value: ["gradient"], code: '["gradient"]' },
				],
			},
			swatches: {
				kind: "content",
				options: [
					{
						label: "Tonos suaves",
						value: ["#c7d2fe", "#bbf7d0", "#fecaca", "#fde68a"],
						code: '["#c7d2fe", "#bbf7d0", "#fecaca", "#fde68a"]',
					},
				],
			},
		},
		shortcuts: [
			{ label: "Solo degradados", props: { type: "gradient", tabs: "Solo degradado" } },
			{
				label: "Colores de Tailwind",
				props: {
					type: "brand",
					swatches: "",
					source: "Tailwind CSS v4.2",
					docsHref: "https://tailwindcss.com/docs/colors",
				},
			},
		],
		rules: [
			{
				when: { type: null },
				disable: ["tabs", "defaultAlpha", "defaultModel", "defaultGradientKind"],
				reason: "Hace falta elegir un type.",
			},
			{
				when: { type: TIPOS_DE_COLOR.filter((t) => !["solid", "gradient", "image"].includes(t)) },
				disable: ["tabs"],
				reason: "Solo el panel lleva pestañas.",
			},
			{
				when: { type: TIPOS_DE_COLOR.filter((t) => t !== "gradient") },
				disable: ["defaultGradientKind"],
				reason: 'Solo con type="gradient".',
			},
			{
				when: { type: TIPOS_DE_COLOR.filter((t) => !["solid", "palette"].includes(t)) },
				disable: ["defaultModel"],
				reason: 'Solo con type="solid" o "palette".',
			},
			{
				when: { type: ["gradient", "image", "brand", "gray", "saved-md"] },
				disable: ["defaultAlpha"],
				reason: "Este tipo no enseña la opacidad.",
			},
			{
				when: { type: TIPOS_DE_COLOR.filter((t) => !["solid", "palette", "saved-md"].includes(t)) },
				disable: ["swatchesLabel"],
				reason: "Este tipo no lleva ese título.",
			},
		],
	},
	ColorPickerDropdown: {
		props: { label: "Color" },
		tweaks: {
			alpha: { kind: "hidden" },
			defaultAlpha: { kind: "number", min: 0, max: 1, step: 0.1 },
			tabs: {
				kind: "content",
				options: [
					{ label: "Sin imagen", value: ["solid", "gradient"], code: '["solid", "gradient"]' },
					{ label: "Solo color", value: ["solid"], code: '["solid"]' },
				],
			},
		},
		rules: [
			{
				when: {
					trigger: ["swatch-sm", "swatch-md", "swatch-button", "swatch-button-link", "select"],
				},
				disable: ["defaultAlpha"],
				reason: 'La opacidad se ve en trigger="hex-input" y al abrirlo.',
			},
		],
	},
	TextEditor: {
		props: { label: "Notas", maxLength: 500 },
		tweaks: { minHeight: { kind: "number", min: 80, max: 400, step: 20 } },
		rules: [
			{ when: { maxLength: true }, disable: ["hint"], reason: "Con maxLength, ahí va el contador." },
			{ when: { toolbar: null }, disable: ["onGenerate"], reason: "Solo en la barra advanced." },
			{
				when: { toolbar: ["simple", "floating"] },
				disable: ["onGenerate"],
				reason: "Solo en la barra advanced.",
			},
		],
	},
};
