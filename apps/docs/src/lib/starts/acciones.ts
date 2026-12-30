// Starts of the interactive example of the group «acciones» of the catalog (design D3).
import type { Start } from "../playground";
import { TIPOS_DEL_FIGMA } from "./tipos-del-figma";

const DIA_SEMANA_MES = [
	{ value: "dia", label: "Día" },
	{ value: "semana", label: "Semana" },
	{ value: "mes", label: "Mes" },
];

const FORMATO = [
	{ value: "bold", iconOnly: "Bold01", label: "Negrita" },
	{ value: "italic", iconOnly: "Italic01", label: "Cursiva" },
	{ value: "underline", iconOnly: "Underline01", label: "Subrayado" },
];

export const acciones: Record<string, Start> = {
	ToggleButton: {
		// It starts on: `fill` and the background are only seen then
		props: { iconLeading: "Star01", defaultSelected: true },
		children: "Favorito",
		tweaks: { label: { kind: "hidden" }, disabled: { kind: "toggle" } },
		shortcuts: [
			{
				label: "Negrita en una barra",
				props: { hierarchy: "tertiary", iconOnly: "Bold01", label: "Negrita" },
			},
			{
				label: "Me gusta con contador",
				props: {
					fill: "red",
					hierarchy: "tertiary",
					iconLeading: "Heart",
					label: "Me gusta, 128",
					children: "128",
				},
			},
			{
				label: "Guardar para luego",
				props: { fill: "brand", iconOnly: "Bookmark", label: "Guardar" },
			},
		],
		rules: [
			{
				when: { iconOnly: true },
				disable: ["iconLeading", "children"],
				set: { label: "Favorito" },
				reason: "Un botón de solo icono no lleva texto ni otro icono.",
			},
		],
	},
	Button: {
		shortcuts: [
			{
				label: "Confirmar un borrado",
				props: { children: "Eliminar gasto", destructive: true, iconLeading: "Trash01" },
			},
			{ label: "Guardando", props: { children: "Guardando", loading: true } },
			{
				label: "Volver atrás",
				props: { children: "Volver a gastos", hierarchy: "link-gray", iconLeading: "ArrowLeft" },
			},
		],
		children: "Nuevo gasto",
		tweaks: { label: { kind: "hidden" }, disabled: { kind: "toggle" } },
		// The captions are sentences of the card (content/components/button.md), letter by letter
		examples: [
			{
				do: {
					caption:
						"Una sola `primary` por vista o por modal: es la acción que esperas que el usuario haga.",
					specimens: [
						{ props: { hierarchy: "secondary" }, children: "Cancelar" },
						{ children: "Guardar" },
					],
				},
				dont: {
					caption: "No apiles dos primarios.",
					specimens: [{ children: "Guardar" }, { children: "Exportar" }],
				},
			},
			{
				section: "evita",
				do: {
					caption: "Si borrar es una opción más, usa `secondary` normal.",
					specimens: [
						{
							props: { hierarchy: "secondary", iconLeading: "Trash01" },
							children: "Eliminar gasto",
						},
					],
				},
				dont: {
					caption: "No todo lo negativo es un botón rojo.",
					specimens: [
						{ props: { destructive: true, iconLeading: "Trash01" }, children: "Eliminar gasto" },
					],
				},
			},
		],
		rules: [
			{
				when: { iconOnly: true },
				disable: ["iconLeading", "iconTrailing", "children"],
				set: { label: "Nuevo gasto" },
				reason: "Un botón de solo icono no lleva texto ni iconos a los lados.",
			},
		],
	},
	ButtonGroup: {
		props: { "aria-label": "Vista", defaultValue: "semana", items: DIA_SEMANA_MES },
		tweaks: {
			items: {
				kind: "content",
				options: [
					...(TIPOS_DEL_FIGMA.ButtonGroup?.items ?? []),
					{
						label: "Formato de texto",
						value: FORMATO,
						code: '[\n\t{ value: "bold", iconOnly: Bold01, label: "Negrita" },\n\t{ value: "italic", iconOnly: Italic01, label: "Cursiva" },\n\t{ value: "underline", iconOnly: Underline01, label: "Subrayado" },\n]',
					},
				],
			},
		},
		shortcuts: [
			{
				label: "Formato de texto",
				props: {
					selection: "multiple",
					items: "Formato de texto",
					defaultValue: ["bold", "italic"],
					"aria-label": "Formato",
				},
			},
		],
		rules: [
			{
				when: { selection: "multiple", defaultValue: "semana" },
				disable: ["defaultValue"],
				set: { defaultValue: ["semana"] },
				reason: "Con varias, el valor es una lista.",
			},
		],
	},
	ButtonUtility: {
		props: { icon: "Copy01", label: "Copiar" },
		tweaks: { disabled: { kind: "toggle" } },
		rules: [
			{
				when: { disabled: true },
				disable: ["tooltip", "tooltipPlacement", "tooltipOpen"],
				reason: "Deshabilitado no enseña tooltip.",
			},
			{
				when: { tooltip: false },
				disable: ["tooltipPlacement", "tooltipOpen"],
				reason: "Sin tooltip no hay posición ni estado abierto.",
			},
		],
	},
	CloseButton: {
		tweaks: { label: { kind: "hidden" }, disabled: { kind: "toggle" } },
	},
	CopyValue: {
		props: { value: "ES91 2100 0418 4502 0005 1332" },
		// `value` does not appear as text in the examples (it is the prop of the controlled fields): it is chosen among
		// typical values
		tweaks: {
			value: {
				kind: "choice",
				values: ["ES91 2100 0418 4502 0005 1332", "REGULA-OCT-2026", "INV-7F3K-92QX-REGULA"],
			},
		},
	},
	SocialButton: {
		shortcuts: [
			{ label: "Google", props: { provider: "google", variant: "color", logo: "Google" } },
			{ label: "Facebook", props: { provider: "facebook", logo: "Facebook (gris)" } },
			{ label: "X", props: { provider: "x", logo: "X (gris)" } },
		],
		// The logo of Apple works in the three themes: it takes the color of the text
		props: { provider: "apple", logo: "Apple (gris)" },
		tweaks: { disabled: { kind: "toggle" } },
		rules: [
			{
				when: { iconOnly: true },
				disable: ["children"],
				reason: "Con solo el logo, el texto queda solo para lectores de pantalla.",
			},
		],
	},
	SocialButtonGroup: {
		props: { label: "Entrar con", children: "Google, Facebook y Apple" },
		tweaks: { label: { kind: "hidden" } },
		shortcuts: [
			{ label: "Solo los logos, en fila", props: { layout: "row", children: "Solo los logos" } },
		],
	},
	AppStoreBadge: {
		shortcuts: [
			{ label: "Google Play", props: { store: "google-play", logo: "Google Play" } },
			{ label: "Mac App Store", props: { store: "mac-app-store", logo: "Mac App Store" } },
			{ label: "Galaxy Store", props: { store: "galaxy-store", logo: "Galaxy Store" } },
			{ label: "AppGallery", props: { store: "app-gallery", logo: "AppGallery" } },
		],
		tweaks: { label: { kind: "hidden" } },
		props: { store: "app-store", href: "https://jotis.me", logo: "App Store" },
	},
};
