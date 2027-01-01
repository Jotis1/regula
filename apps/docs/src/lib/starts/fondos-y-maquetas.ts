// Starts of the interactive example of the group «fondos-y-maquetas» of the catalog (design D3).
import type { Start } from "../playground";

export const fondosYMaquetas: Record<string, Start> = {
	AppIcon: {
		props: { app: "regula", size: 64 },
		tweaks: { label: { kind: "hidden" }, size: { kind: "number", min: 16, max: 128, step: 8 } },
	},
	BackgroundPattern: {
		props: {},
		fill: 320,
		rules: [
			{
				when: { pattern: ["grid", "grid-dot", "circles", "squares"] },
				disable: ["seed"],
				reason: "Solo cambia el reparto de grid-check y tech-grid.",
			},
			{
				when: { pattern: ["circles", "squares"] },
				disable: ["width", "height"],
				reason: "Los concéntricos miden lo que diga size.",
			},
			{
				when: { pattern: "grid-dot" },
				disable: ["size"],
				reason: "Los puntos van siempre cada 32 px.",
			},
		],
	},
	BackgroundOverlay: { props: {}, fill: 280 },
	TransparencyGrid: {
		props: {
			className:
				"flex h-40 w-72 items-center justify-center rounded-lg border border-secondary text-sm text-tertiary",
		},
		children: "Sin fondo",
	},
	ExampleCard: {
		props: { verdict: "do", caption: "Un botón principal por pantalla.", children: "Un botón" },
		tweaks: { grid: { kind: "choice", values: ["sm", "md", "false"], coerce: true } },
		shortcuts: [
			{
				label: "Un error frecuente",
				props: {
					verdict: "dont",
					caption: "Dos botones principales juntos: ninguno destaca.",
					children: "Dos botones iguales",
				},
			},
		],
	},
	ScaledPreview: {
		props: {
			width: 600,
			box: "300 × 100",
			className: "rounded-lg border border-secondary",
			children: "Un panel",
		},
		tweaks: {
			width: { kind: "number", min: 320, max: 1920, step: 20 },
			contentHeight: { kind: "number", min: 100, max: 1080, step: 20 },
			scale: { kind: "number", min: 0.1, max: 1, step: 0.1 },
		},
	},
	BrowserFrame: {
		wide: 960,
		props: { url: "regula.jotis.me/resumen", height: 230, children: "Resumen del mes" },
		tweaks: { srcDark: { kind: "hidden" } },
	},
	CreditCard: {
		props: { company: "Regula", holder: "Arthur Dent", expiry: "06/29", last4: "4821", network: "VISA" },
	},
	ScreenMockup: {
		wide: 1216,
		tall: true,
		props: { size: "lg", children: "Resumen, en escritorio" },
		tweaks: { srcDark: { kind: "hidden" } },
		rules: [
			{
				when: { variant: "modern" },
				disable: ["size", "shadow"],
				reason: "El marco moderno lleva su propio tamaño y su sombra.",
			},
			{
				when: { variant: "thin-frame" },
				disable: ["breakpoint"],
				reason: "Solo el marco moderno tiene versión de móvil.",
			},
		],
		shortcuts: [
			{
				label: "Una app de móvil",
				props: { variant: "modern", breakpoint: "mobile", children: "Resumen, en móvil" },
			},
		],
	},
	LaptopMockup: {
		wide: 1024,
		props: { children: "Resumen, en escritorio" },
		tweaks: { srcDark: { kind: "hidden" } },
	},
	PhoneMockup: {
		tall: true,
		props: { children: "Resumen, en móvil" },
		tweaks: { srcDark: { kind: "hidden" } },
	},
};
