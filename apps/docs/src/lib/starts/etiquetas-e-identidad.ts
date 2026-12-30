// Starts of the interactive example of the group «etiquetas-e-identidad» of the catalog (design D3).
import type { Rule, Start } from "../playground";

const PERSONAS = [
	{ initials: "AD", alt: "Arthur Dent" },
	{ initials: "FP", alt: "Ford Prefect" },
	{ initials: "TM", alt: "Trillian" },
	{ initials: "ZB", alt: "Zaphod Beeblebrox" },
	{ initials: "SL", alt: "Slartibartfast" },
];

const INSIGNIAS: Rule[] = [
	{
		when: { badge: true },
		disable: ["status"],
		reason: "La insignia ocupa el sitio del punto.",
	},
	{ when: { badge: null }, disable: ["count", "company"], reason: "Hace falta elegir su badge." },
	{ when: { badge: ["verified", "company"] }, disable: ["count"], reason: 'Solo con badge="count".' },
	{ when: { badge: ["verified", "count"] }, disable: ["company"], reason: 'Solo con badge="company".' },
];

export const etiquetasEIdentidad: Record<string, Start> = {
	Badge: {
		shortcuts: [
			{ label: "Cuenta activa", props: { children: "Activa", dot: true, color: "success" } },
			{
				label: "Cambio de una métrica",
				props: { children: "12 %", icon: "TrendUp01", color: "success", variant: "modern" },
			},
		],
		children: "Pagado",
		tweaks: { label: { kind: "hidden" } },
		// The captions are sentences of the card (content/components/badge.md), letter by letter
		examples: [
			{
				section: "evita",
				do: {
					caption:
						'El estado no debe depender solo del color: la palabra ("Pagado", "Vencido") es obligatoria.',
					specimens: [
						{ props: { color: "success", dot: true }, children: "Pagado" },
						{ props: { color: "error", dot: true }, children: "Vencido" },
					],
				},
				dont: {
					caption: "Nada de frases.",
					specimens: [
						{ props: { color: "success" }, children: "El pago se ha completado correctamente" },
					],
				},
			},
		],
		rules: [
			{
				when: { iconOnly: true },
				disable: ["icon", "iconTrailing", "dot", "flag", "avatar", "onRemove", "children"],
				set: { label: "Nuevo" },
				reason: "Una insignia de solo icono no lleva texto ni nada más.",
			},
		],
	},
	BadgeGroup: {
		props: { badge: "Nuevo", href: "#" },
		children: "Hemos publicado los estados vacíos",
	},
	Tag: {
		children: "Facturas",
	},
	Avatar: {
		props: { initials: "AD", alt: "Arthur Dent", count: 3, company: "Stripe" },
		rules: INSIGNIAS,
	},
	AvatarGroup: {
		props: { items: PERSONAS, max: 3 },
		tweaks: {
			max: { kind: "number", min: 1, max: 5 },
		},
	},
	AvatarLabel: {
		props: {
			initials: "AD",
			name: "Arthur Dent",
			supporting: "arthur@jotis.me",
			count: 3,
			company: "Stripe",
		},
		rules: INSIGNIAS,
	},
	AvatarProfilePhoto: {
		props: { initials: "AD", alt: "Arthur Dent" },
	},
	CheckIcon: { props: {} },
	CheckItem: {
		// Outside a list, an `li` is not valid: the example starts as a `div`
		props: { as: "div" },
		tweaks: { as: { kind: "hidden" } },
		children: "Hasta 10 usuarios",
	},
	Rating: {
		props: { value: 4.5 },
		tweaks: {
			label: { kind: "hidden" },
			value: { kind: "number", min: 0, max: 5, step: 0.5 },
			max: { kind: "number", min: 1, max: 5 },
		},
	},
	RatingBadge: {
		props: { title: "Mejor del año", supporting: "2.000+ reseñas" },
		tweaks: {
			rating: { kind: "number", min: 0, max: 5, step: 0.5 },
		},
		rules: [{ when: { stars: false }, disable: ["rating"], reason: "Sin estrellas no hay nota." }],
	},
	FeaturedIcon: {
		props: { icon: "AlertCircle" },
	},
	Kbd: {
		children: "⌘K",
	},
	Highlight: {
		props: { className: "font-display text-display-md font-bold" },
		children: "Toda la suite",
	},
	IconTile: {
		props: { icon: "Mail01", label: "Correo" },
	},
	TokenSwatch: {
		tweaks: { name: { kind: "text" } },
		props: {
			name: "text-primary",
			light: "#18181b",
			dark: "#fafafa",
			utility: "text-primary",
			usage: "Texto y titulares sobre bg-primary.",
		},
	},
};
