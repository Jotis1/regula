// Puntos de partida del ejemplo interactivo del grupo «acciones» del catálogo (design D3).
import type { Start } from "../playground";

const DIA_SEMANA_MES = [
	{ value: "dia", label: "Día" },
	{ value: "semana", label: "Semana" },
	{ value: "mes", label: "Mes" },
];

export const acciones: Record<string, Start> = {
	ToggleButton: {
		props: { iconLeading: "Star01" },
		children: "Favorito",
		// It is not in the Figma file, so its shortcuts are not in the generated ones
		shortcuts: [
			{ label: "Con texto", props: { iconLeading: "Star01", defaultSelected: true } },
			{ label: "Solo icono", props: { iconOnly: "Star01", label: "Favorito", defaultSelected: true } },
			{
				label: "Barra de herramientas",
				props: { hierarchy: "tertiary", iconOnly: "Bold01", label: "Negrita", defaultSelected: true },
			},
			{
				label: "Me gusta",
				props: { fill: "red", iconOnly: "Heart", label: "Me gusta", defaultSelected: true },
			},
			{
				label: "Me gusta con contador",
				props: {
					fill: "red",
					hierarchy: "tertiary",
					iconLeading: "Heart",
					label: "Me gusta, 128",
					children: "128",
					defaultSelected: true,
				},
			},
			{
				label: "Favorito",
				props: { fill: "amber", iconOnly: "Star01", label: "Favorito", defaultSelected: true },
			},
			{
				label: "Guardado",
				props: { fill: "brand", iconOnly: "Bookmark", label: "Guardar", defaultSelected: true },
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
		shortcuts: [{ label: "Destructivo", props: { hierarchy: "primary", destructive: true } }],
		children: "Nuevo gasto",
		// Los pies son frases de la ficha (content/components/button.md), letra a letra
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
	},
	ButtonUtility: {
		props: { icon: "Copy01", label: "Copiar" },
		rules: [
			{
				when: { tooltip: false },
				disable: ["tooltipPlacement", "tooltipOpen"],
				reason: "Sin tooltip no hay posición ni estado abierto.",
			},
		],
	},
	CloseButton: {
		props: {},
	},
	CopyValue: {
		props: { value: "ES91 2100 0418 4502 0005 1332" },
		// `value` no sale como texto en los ejemplos (es la prop de los campos controlados): se elige entre valores típicos
		tweaks: {
			value: {
				kind: "choice",
				values: ["ES91 2100 0418 4502 0005 1332", "REGULA-OCT-2026", "INV-7F3K-92QX-REGULA"],
			},
		},
	},
	SocialButton: {
		shortcuts: [
			{ label: "Google", props: { provider: "google", theme: "color", logo: "Google" } },
			{ label: "Facebook", props: { provider: "facebook", theme: "color", logo: "Facebook" } },
			{ label: "Apple", props: { provider: "apple", theme: "color", logo: "Apple" } },
			{ label: "X", props: { provider: "x", theme: "color", logo: "X" } },
			{ label: "Figma", props: { provider: "figma", theme: "color", logo: "Figma" } },
			{ label: "Dribbble", props: { provider: "dribbble", theme: "color", logo: "Dribbble" } },
			{ label: "De marca", props: { theme: "brand", logo: "Google (gris)" } },
			{ label: "Gris", props: { theme: "gray", logo: "Google (gris)" } },
		],
		props: { provider: "google", theme: "color", logo: "Google" },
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
	},
	AppStoreBadge: {
		shortcuts: [
			{ label: "App Store", props: { store: "app-store", logo: "App Store" } },
			{ label: "Google Play", props: { store: "google-play", logo: "Google Play" } },
			{ label: "Mac App Store", props: { store: "mac-app-store", logo: "Mac App Store" } },
			{ label: "Galaxy Store", props: { store: "galaxy-store", logo: "Galaxy Store" } },
			{ label: "AppGallery", props: { store: "app-gallery", logo: "AppGallery" } },
		],
		props: { store: "app-store", href: "https://jotis.me", logo: "App Store" },
	},
};
