// Puntos de partida del ejemplo interactivo del grupo «web-de-marketing» del catálogo (design D3).
import type { Start } from "../playground";

const PLAN = ["Hasta 10 usuarios", "20 GB por persona", "Informes y gráficas", "Soporte por correo"];

const PREGUNTAS = [
	{ id: "a", title: "¿Hay prueba gratis?", content: "Sí, 30 días, sin tarjeta." },
	{ id: "b", title: "¿Puedo cancelar cuando quiera?", content: "Sí, desde ajustes, sin permanencia." },
	{ id: "c", title: "¿Hay descuento anual?", content: "Dos meses gratis al pagar el año." },
];

export const webDeMarketing: Record<string, Start> = {
	Footer: {
		shortcuts: [
			{
				label: "Con llamada",
				props: { type: "large-09", cta: { title: "Empieza hoy", description: "30 días gratis." } },
			},
		],
		wide: 1280,
		tall: true,
		props: {
			type: "large-04",
			brand: "Regula",
			description: "Las reglas de la suite jotis.me, con su código al lado.",
			copyright: "© 2026 Regula. Todos los derechos reservados.",
			columns: [
				{
					title: "Producto",
					links: [
						{ label: "Resumen", href: "#" },
						{ label: "Funciones", href: "#" },
						{ label: "Precios", href: "#", badge: "Nuevo" },
					],
				},
				{
					title: "Empresa",
					links: [
						{ label: "Sobre nosotros", href: "#" },
						{ label: "Empleo", href: "#" },
						{ label: "Contacto", href: "#" },
					],
				},
			],
			legal: [
				{ label: "Términos", href: "#" },
				{ label: "Privacidad", href: "#" },
				{ label: "Cookies", href: "#" },
			],
		},
	},
	BlogPostCard: {
		tall: true,
		props: {
			href: "#",
			title: "Cómo ordenar tus gastos en una tarde",
			description: "Una guía corta para dejar las cuentas al día sin hojas de cálculo.",
			category: "Guías",
			readTime: "5 min",
			author: { name: "Arthur Dent", date: "29 oct 2026" },
			tags: [
				{ label: "Finanzas", color: "brand" },
				{ label: "Guías", color: "gray" },
			],
			image: "Portada",
		},
	},
	SubscribeCard: {
		props: { description: "Una vez a la semana, sin spam." },
	},
	PricingCard: {
		shortcuts: [
			{ label: "Destacado", props: { type: "call-out", callout: "¡El más elegido!" } },
			{
				label: "Dos listas",
				props: {
					type: "dual-check-items",
					featuresTitle: "Funciones",
					featuresDescription: "Todo lo del plan gratis, y además:",
				},
			},
			{ label: "Con insignia", props: { type: "badge", badge: "Popular" } },
			{ label: "Con aviso", props: { type: "banner", banner: "Dos meses gratis" } },
		],
		tall: true,
		props: {
			name: "Básico",
			price: "10 €",
			period: "al mes",
			description: "Lo justo para ordenar tus cuentas.",
			features: PLAN,
			actions: "Empezar y comparar",
		},
	},
	JobPostCard: {
		props: {
			href: "#",
			title: "Diseñador de producto",
			description: "Buscamos a alguien para el equipo de diseño.",
			department: "Diseño",
			location: "Remoto, España",
			employment: "Jornada completa",
			salary: "40.000-50.000 €",
		},
	},
	Accordion: {
		props: { items: PREGUNTAS, defaultExpanded: ["a"] },
	},
	TeamMemberCard: {
		props: {
			name: "Arthur Dent",
			role: "Fundador y director",
			bio: "Diez años ordenando cuentas.",
			image: "Foto",
		},
	},
	Testimonial: {
		shortcuts: [{ label: "Con flechas", props: { onPrevious: "Con flechas", onNext: "Con flechas" } }],
		wide: 1024,
		tall: true,
		props: {
			quote: "Nos ahorra horas cada mes.",
			name: "Trillian",
			role: "Diseñadora",
			company: "Capas",
			image: "Foto",
		},
	},
};
