// Puntos de partida del ejemplo interactivo del grupo «etiquetas-e-identidad» del catálogo (design D3).
import type { Start } from "../playground";

export const etiquetasEIdentidad: Record<string, Start> = {
	Badge: {
		children: "Pagado",
		// Los pies son frases de la ficha (content/components/badge.md), letra a letra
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
				disable: ["icon", "iconTrailing", "dot", "flag", "avatar", "children"],
				set: { label: "Nuevo" },
				reason: "Una insignia de solo icono no lleva texto, punto, bandera ni avatar.",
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
		props: { initials: "AD", alt: "Arthur Dent" },
	},
	AvatarGroup: {
		props: {
			items: ["AB", "CD", "EF", "GH", "IJ"].map((initials) => ({ initials })),
			max: 3,
		},
	},
	AvatarLabel: {
		props: { initials: "AD", name: "Responsable de seguridad", supporting: "admin@jotis.me" },
	},
	AvatarProfilePhoto: {
		props: { initials: "AD", alt: "Arthur Dent" },
	},
	CheckIcon: {
		props: {},
	},
	CheckItem: {
		// Fuera de una lista, un `li` no es válido: el ejemplo empieza como `div`
		props: { as: "div" },
		children: "Hasta 10 usuarios",
	},
	Rating: {
		props: { value: 4.5, "aria-label": "Valoración" },
	},
	RatingBadge: {
		props: { title: "Mejor del año", supportingText: "2.000+ reseñas" },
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
		shortcuts: [
			{ label: "Sin marcar", props: { active: false } },
			{ label: "En un párrafo", props: { className: "text-md" } },
		],
	},
	IconTile: {
		props: { icon: "Mail01", label: "Mail01" },
	},
	TokenSwatch: {
		props: {
			name: "text-primary",
			light: "#171717",
			dark: "#fafafa",
			utility: "text-primary",
			usage: "Texto y titulares sobre bg-primary.",
		},
	},
};
