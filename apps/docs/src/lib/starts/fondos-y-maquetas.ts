// Puntos de partida del ejemplo interactivo del grupo «fondos-y-maquetas» del catálogo (design D3).
import type { Start } from "../playground";

export const fondosYMaquetas: Record<string, Start> = {
	AppIcon: {
		props: { app: "regula", size: 64 },
		tweaks: { label: { kind: "hidden" }, size: { kind: "number", min: 16, max: 128, step: 8 } },
	},
	BackgroundPattern: { props: {}, fill: 200 },
	BackgroundOverlay: {
		shortcuts: [{ label: "Con desenfoque", props: { type: "default", blur: true } }],
		props: {},
		fill: 200,
	},
	TransparencyGrid: { props: { className: "h-40 w-72 rounded-lg" } },
	ExampleCard: {
		props: { verdict: "do", caption: "Un primario por pantalla." },
		children: "Muestra",
	},
	ScaledPreview: {
		props: { width: 560, box: [280, 90], className: "rounded-lg border border-secondary" },
		children: "Una pieza a 560 px de ancho, encogida a la caja",
	},
	BrowserFrame: { props: { url: "regula.jotis.me/resumen", height: 200 } },
	CreditCard: { props: { company: "Regula", holder: "Arthur Dent", expiry: "06/29", last4: "4821" } },
	ScreenMockup: {
		props: {},
		children: "Pantalla de ejemplo",
	},
	LaptopMockup: { props: {}, children: "Pantalla de ejemplo" },
	PhoneMockup: { tall: true, props: {}, children: "Pantalla de ejemplo" },
};
