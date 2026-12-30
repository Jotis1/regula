// Puntos de partida del ejemplo interactivo del grupo «web-de-marketing» del catálogo (design D3).
import type { FooterVariant } from "@jotis-me/react";
import type { Rule, Start } from "../playground";

/** `disable` only counts in some of the types: in the rest, its control is off and says why. */
const only =
	(all: string[]) =>
	(types: string[], disable: string[], reason: string): Rule => ({
		when: { variant: all.filter((t) => !types.includes(t)) },
		disable,
		reason,
	});

const FOOTERS: FooterVariant[] = [
	"columns",
	"columns-social",
	"columns-app",
	"columns-newsletter",
	"columns-tagline",
	"newsletter-top",
	"links-app",
	"links-newsletter",
	"cta-band",
	"cta-split",
	"cta-centered",
	"cta-centered-columns",
	"cta-centered-links",
	"centered",
	"centered-newsletter",
	"compact-links",
	"compact",
	"compact-social",
	"compact-app",
];
const inFooter = only(FOOTERS);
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
/** The same for `BlogPostCard`, which goes by its `meta`. */
const inPost = (meta: string, disable: string[], reason: string): Rule => ({
	when: { meta: ["category", "read-time", "tags", "overlay"].filter((m) => m !== meta) },
	disable,
	reason,
});
const inJob = only(["simple", "card-link", "card-details"]);

export const webDeMarketing: Record<string, Start> = {
	Footer: {
		wide: 1280,
		tall: true,
		props: {
			variant: "columns-newsletter",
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
				[
					"columns-social",
					"columns-newsletter",
					"cta-band",
					"links-app",
					"links-newsletter",
					"cta-split",
					"cta-centered-links",
					"columns-tagline",
				],
				["description"],
				"Este tipo no lleva texto junto a la marca.",
			),
			inFooter(
				[
					"columns-social",
					"columns-newsletter",
					"newsletter-top",
					"cta-band",
					"links-app",
					"links-newsletter",
					"cta-split",
					"cta-centered-links",
					"columns-tagline",
				],
				["extra"],
				"Este tipo no tiene sitio para un añadido.",
			),
			inFooter(
				[
					"columns",
					"columns-social",
					"columns-app",
					"columns-newsletter",
					"newsletter-top",
					"cta-band",
					"cta-centered-columns",
					"cta-split",
					"columns-tagline",
				],
				["columns"],
				"Este tipo no lleva columnas.",
			),
			inFooter(
				[
					"links-app",
					"links-newsletter",
					"cta-centered-links",
					"centered",
					"centered-newsletter",
					"compact-links",
				],
				["links"],
				"Este tipo no lleva los enlaces en fila.",
			),
			inFooter(
				[
					"newsletter-top",
					"cta-band",
					"cta-centered-columns",
					"cta-split",
					"cta-centered-links",
					"cta-centered",
					"columns-tagline",
				],
				["cta"],
				"Este tipo no lleva llamada.",
			),
			inFooter(
				[
					"columns-app",
					"columns-newsletter",
					"links-app",
					"links-newsletter",
					"cta-centered-links",
					"centered-newsletter",
					"compact-app",
				],
				["aside"],
				"Este tipo no lleva nada a un lado.",
			),
			inFooter(
				["columns-newsletter", "links-newsletter", "cta-centered", "centered"],
				["legal"],
				"Este tipo no lleva enlaces legales.",
			),
			inFooter(
				[
					"columns-social",
					"cta-band",
					"links-app",
					"cta-split",
					"cta-centered-links",
					"compact-social",
				],
				["social"],
				"Este tipo no lleva redes.",
			),
		],
		groups: [
			{ name: "Lo esencial", props: ["variant", "theme", "brand", "description"] },
			{ name: "Contenido", props: ["columns", "links", "cta", "aside", "extra"] },
			{ name: "Línea de abajo", props: ["copyright", "legal", "social"] },
		],
		shortcuts: [
			{ label: "Con el boletín arriba", props: { variant: "newsletter-top", cta: "Con el correo" } },
			{
				label: "Con la descarga de la app",
				props: { variant: "columns-app", aside: "Descarga de la app" },
			},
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
			inPost("read-time", ["readTime"], "Solo sale con meta en read-time."),
			inPost("tags", ["tags"], "Solo salen con meta en tags."),
			inPost("overlay", ["readLabel"], "Solo sale con meta en overlay."),
			{
				when: { meta: "tags" },
				disable: ["category"],
				reason: "Con las etiquetas, ahí va el autor.",
			},
		],
		groups: [
			{
				name: "Lo esencial",
				props: ["variant", "meta", "orientation", "title", "description", "image"],
			},
			{ name: "Contenido", props: ["category", "author", "readTime", "tags", "readLabel"] },
		],
		shortcuts: [{ label: "Entrada destacada", props: { variant: "card", orientation: "horizontal" } }],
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
			{ name: "Lo esencial", props: ["variant", "name", "price", "period", "description", "actions"] },
			{ name: "Lo que incluye", props: ["features", "featuresTitle", "featuresDescription"] },
			{ name: "Para destacarlo", props: ["icon", "badge", "banner", "callout"] },
		],
		shortcuts: [
			{
				label: "Plan gratis",
				props: {
					variant: "primary-simple",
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
					variant: "dual-check-items",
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
			inJob(["card-link"], ["category", "viewLabel"], "Solo sale en card-link."),
			inJob(["card-details"], ["flag", "salary"], "Solo sale en card-details."),
			inJob(
				["simple", "card-link"],
				["departmentColor"],
				"En card-details la etiqueta va siempre en gris.",
			),
		],
		groups: [
			{
				name: "Lo esencial",
				props: ["variant", "title", "description", "department", "departmentColor"],
			},
			{
				name: "Condiciones",
				props: ["location", "flag", "employment", "salary", "category", "viewLabel"],
			},
		],
	},
	Accordion: {
		props: { items: "Precios", defaultOpen: ["a"] },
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
			{ when: { variant: PHOTO_TYPES }, disable: ["avatar"], reason: "Estos tipos usan image." },
			inTeam(
				["image-glass-floating", "image-glass-full-width"],
				["href"],
				"Aquí solo hace que el nombre sea un enlace. La flecha sale en los tipos de cristal.",
			),
		],
		groups: [
			{ name: "Lo esencial", props: ["variant", "role", "bio"] },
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
			{ name: "Lo esencial", props: ["quote", "name", "role", "company", "variant", "size"] },
			{ name: "Foto, estrellas y flechas", props: ["image", "rating", "onPrevious", "onNext"] },
		],
		shortcuts: [
			{
				label: "En un carrusel propio",
				props: { variant: "full-width", onPrevious: "Con flechas", onNext: "Con flechas" },
			},
		],
	},
};
