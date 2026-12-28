// Puntos de partida del ejemplo interactivo del grupo «web-de-marketing» del catálogo (design D3).
import type { Rule, Start } from "../playground";

/** `disable` only counts in some of the types: in the rest, its control is off and says why. */
const only =
	(all: string[]) =>
	(types: string[], disable: string[], reason: string): Rule => ({
		when: { type: all.filter((t) => !types.includes(t)) },
		disable,
		reason,
	});

const large = (...numbers: string[]) => numbers.map((n) => `large-${n}`);
const inFooter = only([
	...large("01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16"),
	"small-01",
	"small-02",
	"small-03",
	"small-04",
]);
const inPricing = only([
	"icon",
	"call-out",
	"icon-offset",
	"dual-check-items",
	"badge",
	"badge-group",
	"dual-action",
	"banner",
	"primary-simple",
	"primary-icon",
]);
const PHOTO_TYPES = ["image-top", "image-left", "image-glass-floating", "image-glass-full-width"];
const inTeam = only(["simple-left", "simple-left-top", "simple-center", ...PHOTO_TYPES]);
const inPost = only(["01", "02", "03", "04"].flatMap((n) => [`simple-${n}`, `card-${n}`]));
const inJob = only(["simple", "card-01", "card-02"]);

export const webDeMarketing: Record<string, Start> = {
	Footer: {
		wide: 1280,
		tall: true,
		props: {
			type: "large-04",
			brand: "Icono de la app",
			description: "Las reglas de la suite jotis.me, con su código al lado.",
			columns: "Tres columnas",
			links: "Seis enlaces",
			cta: "Con botones",
			aside: "Suscripción",
			copyright: "© 2026 Regula. Todos los derechos reservados.",
			legal: "Tres enlaces",
			social: "Redes",
		},
		rules: [
			inFooter(
				large("02", "04", "06", "07", "08", "10", "11", "12", "14"),
				["description"],
				"Este tipo no lleva texto junto a la marca.",
			),
			inFooter(
				large("02", "04", "05", "06", "07", "08", "10", "11", "12", "14"),
				["extra"],
				"Este tipo no tiene sitio para un añadido.",
			),
			inFooter(
				large("01", "02", "03", "04", "05", "06", "09", "10", "12", "14"),
				["columns"],
				"Este tipo no lleva columnas.",
			),
			inFooter(
				[...large("07", "08", "11", "15", "16"), "small-01"],
				["links"],
				"Este tipo no lleva los enlaces en fila.",
			),
			inFooter(
				large("05", "06", "09", "10", "11", "12", "13", "14"),
				["cta"],
				"Este tipo no lleva llamada.",
			),
			inFooter(
				[...large("03", "04", "07", "08", "11", "16"), "small-04"],
				["aside"],
				"Este tipo no lleva nada a un lado.",
			),
			inFooter(large("04", "08", "13", "15"), ["legal"], "Este tipo no lleva enlaces legales."),
			inFooter(
				[...large("02", "06", "07", "10", "11", "12"), "small-03"],
				["social"],
				"Este tipo no lleva redes.",
			),
		],
		groups: [
			{ name: "Lo esencial", props: ["type", "theme", "brand", "description"] },
			{ name: "Contenido", props: ["columns", "links", "cta", "aside", "extra"] },
			{ name: "Línea de abajo", props: ["copyright", "legal", "social"] },
		],
		shortcuts: [
			{ label: "Con el boletín arriba", props: { type: "large-05", cta: "Con el correo" } },
			{ label: "Con la descarga de la app", props: { type: "large-03", aside: "Descarga de la app" } },
		],
	},
	BlogPostCard: {
		wide: 720,
		tall: true,
		props: {
			href: "#",
			title: "Cómo ordenar tus gastos en una tarde",
			description: "Una guía corta para dejar las cuentas al día sin hojas de cálculo.",
			category: "Guías",
			readTime: "5 min de lectura",
			readLabel: "Leer la entrada",
			author: "Con iniciales",
			tags: "Tres etiquetas",
			image: "Portada",
		},
		rules: [
			inPost(["simple-02", "card-02"], ["readTime"], "Solo sale en los tipos 02."),
			inPost(["simple-03", "card-03"], ["tags"], "Solo salen en los tipos 03."),
			inPost(["simple-04", "card-04"], ["readLabel"], "Solo sale en los tipos 04."),
			{
				when: { type: ["simple-03", "card-03"] },
				disable: ["category"],
				reason: "Los tipos 03 llevan ahí al autor.",
			},
		],
		groups: [
			{ name: "Lo esencial", props: ["type", "orientation", "title", "description", "image"] },
			{ name: "Contenido", props: ["category", "author", "readTime", "tags", "readLabel"] },
		],
		shortcuts: [{ label: "Entrada destacada", props: { type: "card-01", orientation: "horizontal" } }],
	},
	SubscribeCard: {
		tall: true,
		props: {
			title: "Una carta a la semana",
			description: "Novedades y consejos, sin spam.",
			privacy: "Puedes darte de baja cuando quieras.",
		},
	},
	PricingCard: {
		wide: 576,
		tall: true,
		props: {
			name: "Básico",
			price: "10 €",
			period: "al mes",
			description: "Lo justo para ordenar tus cuentas.",
			features: "Cuatro cosas",
			featuresTitle: "Funciones",
			featuresDescription: "Todo lo del plan gratis, y además:",
			badge: "Popular",
			banner: "Dos meses gratis",
			callout: "¡El más elegido!",
			actions: "Empezar y comparar",
		},
		rules: [
			inPricing(["icon", "icon-offset", "primary-icon"], ["icon"], "Este tipo no lleva icono."),
			inPricing(
				["dual-check-items", "badge-group", "dual-action"],
				["badge"],
				"Este tipo no lleva insignia aparte.",
			),
			inPricing(["banner"], ["banner"], "Solo sale en el tipo banner."),
			inPricing(["call-out"], ["callout"], "Solo sale en el tipo call-out."),
		],
		groups: [
			{ name: "Lo esencial", props: ["type", "name", "price", "period", "description", "actions"] },
			{ name: "Lo que incluye", props: ["features", "featuresTitle", "featuresDescription"] },
			{ name: "Para destacarlo", props: ["icon", "badge", "banner", "callout"] },
		],
		shortcuts: [
			{
				label: "Plan gratis",
				props: {
					type: "primary-simple",
					name: "Gratis",
					price: "0 €",
					description: "Para probarlo sin prisa.",
					features: "Dos cosas",
					featuresTitle: "",
					featuresDescription: "",
					actions: "Empezar",
				},
			},
			{
				label: "Plan para empresas",
				props: {
					type: "dual-check-items",
					name: "Empresa",
					price: "A medida",
					period: "",
					description: "Para equipos grandes.",
					features: "Ocho cosas",
					featuresDescription: "Todo lo del plan básico, y además:",
					badge: "",
					actions: "Hablar con ventas",
				},
			},
		],
	},
	JobPostCard: {
		wide: 720,
		props: {
			href: "#",
			title: "Diseñador de producto",
			description: "Buscamos a alguien para el equipo de diseño.",
			department: "Diseño",
			category: "Producto",
			location: "Madrid, España",
			flag: "Bandera",
			employment: "Jornada completa",
			salary: "40.000-50.000 €",
			viewLabel: "Ver la oferta",
		},
		rules: [
			inJob(["card-01"], ["category", "viewLabel"], "Solo sale en card-01."),
			inJob(["card-02"], ["flag", "salary"], "Solo sale en card-02."),
			inJob(["simple", "card-01"], ["departmentColor"], "En card-02 la etiqueta va siempre en gris."),
		],
		groups: [
			{ name: "Lo esencial", props: ["type", "title", "description", "department", "departmentColor"] },
			{
				name: "Condiciones",
				props: ["location", "flag", "employment", "salary", "category", "viewLabel"],
			},
		],
	},
	Accordion: {
		props: { items: "Precios", defaultExpanded: ["a"] },
	},
	TeamMemberCard: {
		wide: 640,
		tall: true,
		props: {
			name: "Arthur Dent",
			role: "Fundador y director",
			bio: "Diez años ordenando cuentas.",
			image: "Foto",
			socials: "Redes",
		},
		rules: [
			inTeam(PHOTO_TYPES, ["image"], "Solo sale en los tipos image. Aquí, la foto va en avatar."),
			{ when: { type: PHOTO_TYPES }, disable: ["avatar"], reason: "Estos tipos usan image." },
			inTeam(
				["image-glass-floating", "image-glass-full-width"],
				["href"],
				"Aquí solo hace que el nombre sea un enlace. La flecha sale en los tipos de cristal.",
			),
		],
		groups: [
			{ name: "Lo esencial", props: ["type", "role", "bio"] },
			{ name: "Foto y enlaces", props: ["avatar", "image", "socials", "href"] },
		],
	},
	Testimonial: {
		wide: 1024,
		tall: true,
		props: {
			quote: "Nos ahorra horas cada mes: ya no cuadramos las cuentas a mano.",
			name: "Trillian",
			role: "Diseñadora, Capas",
			company: "Agencia de diseño web",
			rating: 5,
			image: "Foto",
		},
		tweaks: { rating: { kind: "number", min: 0, max: 5, step: 0.5 } },
		groups: [
			{ name: "Lo esencial", props: ["quote", "name", "role", "company", "type", "size"] },
			{ name: "Foto, estrellas y flechas", props: ["image", "rating", "onPrevious", "onNext"] },
		],
		shortcuts: [
			{
				label: "En un carrusel propio",
				props: { type: "full-width", onPrevious: "Con flechas", onNext: "Con flechas" },
			},
		],
	},
};
