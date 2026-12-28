// Footer en el ejemplo interactivo (un fichero por componente: design D4): sus piezas son nodos y listas, que se eligen
// entre opciones preparadas. None of them has a color of its own, so that they are also read on the brand.
import { StoreAppStoreLogo, StoreGooglePlayLogo } from "@jotis-me/assets/logos";
import { AppIcon, AppStoreBadge, AvatarGroup, Button, Input, RatingBadge } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";
import { data, node } from "./lib/options";
import { SOCIAL } from "./lib/social";

export { Footer as Component } from "@jotis-me/react";

const links = (...labels: string[]) => labels.map((label) => ({ label, href: "#" }));
const PRODUCT = {
	title: "Producto",
	links: [...links("Resumen", "Funciones"), { label: "Precios", href: "#", badge: "Nuevo" }],
};
const COMPANY = { title: "Empresa", links: links("Quiénes somos", "Empleo", "Contacto") };
const HELP = { title: "Ayuda", links: links("Guías", "Preguntas", "Estado") };
const LEGAL = { title: "Legal", links: links("Términos", "Privacidad", "Cookies") };

const FORM_CODE = `<div className="flex gap-3">
	<Input type="email" aria-label="Tu correo" placeholder="Tu correo" />
	<Button>Suscribirme</Button>
</div>`;
const form = (
	<div className="flex gap-3">
		<Input type="email" aria-label="Tu correo" placeholder="Tu correo" />
		<Button>Suscribirme</Button>
	</div>
);

export const tweaks: Record<string, Tweak> = {
	brand: {
		kind: "content",
		options: [
			node(
				"Icono de la app",
				<a href="#top" className="flex">
					<AppIcon app="regula" size={40} />
				</a>,
				`<a href="/" className="flex">
	<AppIcon app="regula" size={40} />
</a>`,
				["AppIcon"],
			),
			node(
				"Nombre",
				<a href="#top" className="font-display text-xl font-semibold text-primary no-underline">
					Regula
				</a>,
				'<a href="/" className="font-display text-xl font-semibold text-primary no-underline">Regula</a>',
			),
		],
	},
	extra: {
		kind: "content",
		options: [
			node(
				"Una valoración",
				<RatingBadge title="La mejor app de finanzas" supportingText="2.000+ reseñas" />,
				'<RatingBadge title="La mejor app de finanzas" supportingText="2.000+ reseñas" />',
				["RatingBadge"],
			),
			node(
				"Avatares de clientes",
				<AvatarGroup
					size="sm"
					items={[{ initials: "AD" }, { initials: "TR" }, { initials: "MA" }]}
				/>,
				'<AvatarGroup size="sm" items={[{ initials: "AD" }, { initials: "TR" }, { initials: "MA" }]} />',
				["AvatarGroup"],
			),
		],
	},
	columns: {
		kind: "content",
		options: [
			data("Dos columnas", [PRODUCT, COMPANY]),
			data("Tres columnas", [PRODUCT, COMPANY, HELP]),
			data("Cuatro columnas", [PRODUCT, COMPANY, HELP, LEGAL]),
		],
	},
	links: {
		kind: "content",
		options: [
			data("Tres enlaces", links("Funciones", "Precios", "Ayuda")),
			data("Seis enlaces", links("Resumen", "Funciones", "Precios", "Empleo", "Ayuda", "Contacto")),
		],
	},
	cta: {
		kind: "content",
		options: [
			node(
				"Con botones",
				{
					title: "Empieza hoy con Regula",
					description: "30 días gratis, sin tarjeta.",
					actions: (
						<>
							<Button hierarchy="secondary">Ver la demo</Button>
							<Button>Empezar</Button>
						</>
					),
				},
				`{
	title: "Empieza hoy con Regula",
	description: "30 días gratis, sin tarjeta.",
	actions: (
		<>
			<Button hierarchy="secondary">Ver la demo</Button>
			<Button>Empezar</Button>
		</>
	),
}`,
				["Button"],
			),
			node(
				"Con el correo",
				{
					title: "Recibe nuestra carta",
					description: "Una vez a la semana. Sin spam.",
					actions: form,
				},
				`{
	title: "Recibe nuestra carta",
	description: "Una vez a la semana. Sin spam.",
	actions: (
		${FORM_CODE.replaceAll("\n", "\n\t\t")}
	),
}`,
				["Button", "Input"],
			),
			data("Solo texto", { title: "Empieza hoy", description: "30 días gratis." }),
		],
	},
	aside: {
		kind: "content",
		options: [
			node("Suscripción", form, FORM_CODE, ["Button", "Input"]),
			node(
				"Descarga de la app",
				<div className="flex flex-col gap-3">
					<AppStoreBadge store="app-store" href="#" logo={<StoreAppStoreLogo />} />
					<AppStoreBadge store="google-play" href="#" logo={<StoreGooglePlayLogo />} />
				</div>,
				`<div className="flex flex-col gap-3">
	<AppStoreBadge store="app-store" href="https://apps.apple.com/app/id1" logo={<StoreAppStoreLogo />} />
	<AppStoreBadge store="google-play" href="https://play.google.com/store" logo={<StoreGooglePlayLogo />} />
</div>`,
				{
					"@jotis-me/react": ["AppStoreBadge"],
					"@jotis-me/assets/logos": ["StoreAppStoreLogo", "StoreGooglePlayLogo"],
				},
			),
		],
	},
	legal: {
		kind: "content",
		options: [
			data("Tres enlaces", links("Términos", "Privacidad", "Cookies")),
			data("Solo privacidad", links("Privacidad")),
		],
	},
	social: { kind: "content", options: [SOCIAL] },
};
