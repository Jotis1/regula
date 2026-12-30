// Preview of the pieces of the marketing site. The headers are painted 1280 wide (desktop) and shrunk with
// ScaledPreview; each one with a menu open inline (`previewItem`). The images are colour drawings, without photos.

import {
	SocialFacebookLogoGray,
	SocialGithubLogoGray,
	SocialLinkedinLogoGray,
	SocialXLogoGray,
	StoreAppStoreLogo,
	StoreGooglePlayLogo,
} from "@jotis-me/assets/logos";
import {
	Accordion,
	AppStoreBadge,
	AvatarGroup,
	Badge,
	BlogPostCard,
	Button,
	Carousel,
	Footer,
	type FooterColumn,
	type FooterVariant,
	Input,
	JobPostCard,
	PricingCard,
	type PricingCardVariant,
	RatingBadge,
	ScaledPreview,
	SubscribeCard,
	TeamMemberCard,
	type TeamMemberCardVariant,
	Testimonial,
} from "@jotis-me/react";
import { FlagEs } from "@untitledui/country-flags";

const COLUMNAS: FooterColumn[] = [
	{
		title: "Producto",
		links: [
			{ label: "Resumen", href: "#" },
			{ label: "Funciones", href: "#" },
			{
				label: "Informes",
				href: "#",
				badge: (
					<Badge size="sm" color="gray" variant="modern">
						Nuevo
					</Badge>
				),
			},
			{ label: "Precios", href: "#" },
		],
	},
	{
		title: "Empresa",
		links: [
			{ label: "Quiénes somos", href: "#" },
			{ label: "Empleo", href: "#" },
			{ label: "Prensa", href: "#" },
		],
	},
	{
		title: "Recursos",
		links: [
			{ label: "Blog", href: "#" },
			{ label: "Ayuda", href: "#" },
			{ label: "Guías", href: "#" },
		],
	},
	{
		title: "Legal",
		links: [
			{ label: "Términos", href: "#" },
			{ label: "Privacidad", href: "#" },
			{ label: "Cookies", href: "#" },
		],
	},
];
const FILA = ["Resumen", "Funciones", "Precios", "Empleo", "Ayuda", "Privacidad"].map((label) => ({
	label,
	href: "#",
}));
const LEGAL = ["Términos", "Privacidad", "Cookies"].map((label) => ({ label, href: "#" }));
const redes = (
	<>
		{(
			[
				["X", SocialXLogoGray],
				["LinkedIn", SocialLinkedinLogoGray],
				["Facebook", SocialFacebookLogoGray],
				["GitHub", SocialGithubLogoGray],
			] as const
		).map(([name, Logo]) => (
			<a
				key={name}
				href={`/redes/${name.toLowerCase()}`}
				aria-label={name}
				className="flex text-fg-quaternary hover:text-fg-quaternary_hover"
			>
				<Logo size={24} />
			</a>
		))}
	</>
);
const suscripcion = (
	<div className="flex w-full max-w-[360px] flex-col gap-3">
		<p className="m-0 text-sm font-semibold text-primary">Al día</p>
		<div className="flex gap-3">
			<Input aria-label="Tu correo" placeholder="Tu correo" className="flex-1" />
			<Button>Suscribirme</Button>
		</div>
	</div>
);
const app = (
	<div className="flex flex-col gap-4">
		<p className="m-0 text-sm font-semibold text-brand-secondary">Descarga la app</p>
		<AppStoreBadge store="app-store" href="#" logo={<StoreAppStoreLogo />} />
		<AppStoreBadge store="google-play" href="#" logo={<StoreGooglePlayLogo />} />
	</div>
);
const ASIDE: Partial<Record<FooterVariant, "app" | "form">> = {
	"columns-app": "app",
	"columns-newsletter": "form",
	"links-app": "app",
	"links-newsletter": "form",
	"cta-centered-links": "app",
	"centered-newsletter": "form",
	"compact-app": "form",
};
const CTA_FORM = new Set<FooterVariant>(["newsletter-top", "cta-band"]);

function Pie({ type, theme }: { type: FooterVariant; theme?: "default" | "brand" }) {
	const aside = ASIDE[type] === "app" ? app : ASIDE[type] === "form" ? suscripcion : undefined;
	return (
		<Footer
			variant={type}
			theme={theme}
			brand={
				<a
					href="/"
					className={`font-display text-xl font-semibold no-underline ${theme === "brand" ? "text-primary_on-brand" : "text-primary"}`}
				>
					Regula
				</a>
			}
			description="Tus cuentas, claras y en un sitio."
			extra={
				type === "columns-social" ? (
					<RatingBadge title="La mejor app de finanzas" supporting="2.000+ reseñas" />
				) : type === "columns-newsletter" || type === "newsletter-top" || type === "cta-band" ? (
					<AvatarGroup
						size="sm"
						items={[{ initials: "AD" }, { initials: "TR" }, { initials: "MA" }]}
					/>
				) : undefined
			}
			columns={type === "columns-tagline" ? COLUMNAS.slice(0, 3) : COLUMNAS}
			links={FILA}
			cta={
				CTA_FORM.has(type)
					? {
							title: type === "cta-band" ? "Entérate cuando salga" : "Recibe nuestra carta",
							description: "Una vez a la semana. Sin spam.",
							actions: (
								<div className="flex gap-3">
									<Input aria-label="Tu correo" placeholder="Tu correo" />
									<Button>Suscribirme</Button>
								</div>
							),
						}
					: type === "columns-tagline"
						? {
								title: "Ordena tu dinero con Regula",
								description: "Menos tiempo con las cuentas, más con lo que importa.",
							}
						: {
								title:
									type === "cta-split" ? "Prueba 30 días gratis" : "Empieza hoy con Regula",
								description: "Más de 4.000 personas ya ordenan sus cuentas.",
								actions: (
									<>
										<Button hierarchy="secondary">Ver la demo</Button>
										<Button>Empezar</Button>
									</>
								),
							}
			}
			aside={aside}
			copyright="© 2027 Regula. Todos los derechos reservados."
			legal={LEGAL}
			social={redes}
		/>
	);
}

const TIPOS: FooterVariant[] = [
	"columns",
	"columns-social",
	"columns-app",
	"columns-newsletter",
	"newsletter-top",
	"links-app",
	"links-newsletter",
	"cta-centered-columns",
	"cta-split",
	"cta-centered-links",
	"cta-band",
	"cta-centered",
	"columns-tagline",
	"centered",
	"centered-newsletter",
	"compact-links",
	"compact",
	"compact-social",
	"compact-app",
];

/** The nineteen types 1280 wide, shrunk; the brand theme; and the mobile version, at 375. */
export function FooterExample() {
	return (
		<div className="flex flex-col gap-8">
			<div className="grid grid-cols-[repeat(auto-fill,minmax(360px,1fr))] gap-6">
				{TIPOS.map((type) => (
					<figure key={type} className="m-0 flex flex-col gap-2">
						<figcaption className="text-sm font-medium text-tertiary">{type}</figcaption>
						<ScaledPreview
							width={1280}
							box={[368, type.startsWith("compact") ? 70 : 175]}
							className="rounded-lg shadow-[inset_0_0_0_1px_var(--border-secondary)]"
						>
							<Pie type={type} />
						</ScaledPreview>
					</figure>
				))}
			</div>
			<figure className="m-0 flex flex-col gap-2">
				<figcaption className="text-sm font-medium text-tertiary">columns - marca</figcaption>
				<ScaledPreview width={1280} box={[768, 280]} className="rounded-lg">
					<Pie type="columns" theme="brand" />
				</ScaledPreview>
			</figure>
			<figure className="m-0 flex flex-col gap-2" data-footer-mobile>
				<figcaption className="text-sm font-medium text-tertiary">Móvil (375)</figcaption>
				<div className="w-[375px] max-w-full rounded-lg shadow-[inset_0_0_0_1px_var(--border-secondary)]">
					<Pie type="columns" />
				</div>
			</figure>
		</div>
	);
}

/** A cover without photos: a gradient of the brand with a drawing. */
const Portada = ({ tono }: { tono: string }) => (
	<div className={`flex size-full items-center justify-center ${tono}`}>
		<div className="size-1/3 rounded-full bg-primary/40 shadow-[var(--shadow-xl)]" />
	</div>
);
const ENTRADA = {
	href: "#",
	title: "La regla del 50/30/20",
	description:
		"Reparte tu sueldo en tres partes sin hojas de cálculo y sin perder de vista lo que importa.",
	category: "Ahorro",
	readTime: "8 min de lectura",
	author: { name: "Arthur Dent", date: "20 ene 2027" },
	tags: [
		{ label: "Ahorro" },
		{ label: "Sueldo", color: "blue" as const },
		{ label: "Hábitos", color: "pink" as const },
	],
};
const TONOS = ["bg-utility-brand-200", "bg-utility-sky-200", "bg-utility-pink-200", "bg-utility-green-200"];

/** The eight types in vertical and two in horizontal. */
export function BlogPostCardExample() {
	const tipos = (["simple", "card"] as const).flatMap((variant) =>
		(["category", "read-time", "tags", "overlay"] as const).map((meta) => ({ variant, meta })),
	);
	return (
		<div className="flex flex-col gap-10">
			<div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-8">
				{tipos.map((tipo, i) => (
					<BlogPostCard
						key={`${tipo.variant}-${tipo.meta}`}
						{...tipo}
						{...ENTRADA}
						image={<Portada tono={TONOS[i % 4] as string} />}
					/>
				))}
			</div>
			<div className="grid gap-8">
				<BlogPostCard
					{...ENTRADA}
					orientation="horizontal"
					image={<Portada tono="bg-utility-brand-200" />}
				/>
				<BlogPostCard
					{...ENTRADA}
					variant="card"
					orientation="horizontal"
					image={<Portada tono="bg-utility-sky-200" />}
				/>
			</div>
		</div>
	);
}

/** The default one and the one with the brand stripe. */
export function SubscribeCardExample() {
	const privacidad = (
		<>
			Lee nuestra{" "}
			<a href="/standards/content/" className="text-tertiary underline">
				política de privacidad
			</a>
			.
		</>
	);
	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-8">
			<SubscribeCard
				onSubscribe={() => new Promise((sent) => setTimeout(sent, 1000))}
				description="Sin spam. Solo novedades, consejos y entrevistas, una vez a la semana."
				privacy={privacidad}
			/>
			<SubscribeCard
				variant="line"
				description="Sin spam. Solo novedades, consejos y entrevistas, una vez a la semana."
				privacy={privacidad}
			/>
		</div>
	);
}

const PLAN = {
	name: "Básico",
	price: "10 €",
	period: "al mes",
	description: "Lo justo para ordenar tus cuentas.",
	badge: "Popular",
	features: [
		"Todas las funciones básicas",
		"Informes y gráficas",
		"Hasta 10 cuentas",
		"20 GB de documentos",
		"Ayuda por chat y correo",
	],
	featuresTitle: "Funciones",
	featuresDescription: "Todo lo del plan gratis, y además:",
	banner: "El plan más elegido",
	callout: "¡El más elegido!",
};
const TIPOS_PLAN: PricingCardVariant[] = [
	"icon",
	"call-out",
	"icon-offset",
	"badge",
	"badge-group",
	"dual-action",
	"banner",
	"primary-simple",
	"primary-icon",
];

/** The ten types; `dual-check-items` is the wide one, at the end. */
export function PricingCardExample() {
	const botones = (dos: boolean) => (
		<>
			<Button size="lg">Empezar</Button>
			{dos ? (
				<Button size="lg" hierarchy="secondary">
					Hablar con ventas
				</Button>
			) : null}
		</>
	);
	return (
		<div className="flex flex-col gap-10 pt-6">
			<div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] items-start gap-x-8 gap-y-12">
				{TIPOS_PLAN.map((type) => (
					<figure key={type} className="m-0 flex flex-col gap-3">
						<figcaption className="text-sm font-medium text-tertiary">{type}</figcaption>
						<PricingCard
							variant={type}
							{...PLAN}
							actions={botones(type === "badge" || type === "dual-action")}
						/>
					</figure>
				))}
			</div>
			<figure className="m-0 flex flex-col gap-3">
				<figcaption className="text-sm font-medium text-tertiary">
					En fila, con los botones a la misma altura
				</figcaption>
				<div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8">
					{[
						{ name: "Gratis", price: "0 €", features: PLAN.features.slice(0, 1) },
						{ name: "Básico", price: "10 €", features: PLAN.features },
					].map((plan) => (
						<PricingCard
							key={plan.name}
							variant="primary-simple"
							period="al mes"
							{...plan}
							actions={botones(false)}
						/>
					))}
				</div>
			</figure>
			<figure className="m-0 flex flex-col gap-3">
				<figcaption className="text-sm font-medium text-tertiary">dual-check-items</figcaption>
				<PricingCard
					variant="dual-check-items"
					{...PLAN}
					features={[
						...PLAN.features,
						"Exportar a Excel",
						"Reglas automáticas",
						"Copias de seguridad",
					]}
					actions={botones(false)}
				/>
			</figure>
		</div>
	);
}

const OFERTA = {
	href: "#",
	title: "Diseñador de producto",
	description: "Buscamos a alguien con experiencia en producto para el equipo de diseño.",
	department: "Diseño",
	category: "Diseño",
	location: "Madrid, España",
	flag: <FlagEs size={16} />,
	employment: "Jornada completa",
	salary: "40.000-50.000 €",
};

/** The three types and, below, in a mobile container. */
export function JobPostCardExample() {
	return (
		<div className="flex flex-col gap-8">
			<JobPostCard {...OFERTA} location="En remoto" />
			<JobPostCard {...OFERTA} variant="card-link" location="En remoto" />
			<JobPostCard {...OFERTA} variant="card-details" />
			<div className="flex w-[343px] max-w-full flex-col gap-6">
				<JobPostCard {...OFERTA} variant="card-link" location="En remoto" />
				<JobPostCard {...OFERTA} variant="card-details" location="Madrid" />
			</div>
		</div>
	);
}

const PREGUNTAS = [
	{
		id: "prueba",
		title: "¿Hay una prueba gratis?",
		content:
			"Sí: 30 días, sin tarjeta. Si quieres, te ayudamos a importar tus cuentas en una llamada de media hora.",
	},
	{
		id: "cambiar",
		title: "¿Puedo cambiar de plan?",
		content: "Cuando quieras. El cambio se aplica al momento y se prorratea en la siguiente factura.",
	},
	{
		id: "cancelar",
		title: "¿Cómo cancelo?",
		content: "Desde Ajustes, en Suscripción. Tus datos se quedan descargables durante 90 días.",
	},
];

/** Icon on the right and on the left, with and without divider; the second one with `single`. */
export function AccordionExample() {
	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-12">
			<Accordion items={PREGUNTAS} defaultOpen={["prueba"]} />
			<Accordion items={PREGUNTAS} iconPosition="left" divider single defaultOpen={["cambiar"]} />
		</div>
	);
}

/** A photo without a photo: a portrait drawn with colour shapes. */
const Retrato = ({ tono }: { tono: string }) => (
	<div
		role="img"
		aria-label="Retrato de Arthur Dent"
		className={`relative flex size-full items-end justify-center overflow-hidden ${tono}`}
	>
		<div className="absolute top-[22%] size-[34%] rounded-full bg-primary/70" />
		<div className="h-[38%] w-[70%] rounded-t-full bg-primary/70" />
	</div>
);
const redesEquipo = (
	<>
		{(
			[
				["X", SocialXLogoGray],
				["LinkedIn", SocialLinkedinLogoGray],
			] as const
		).map(([name, Logo]) => (
			<a
				key={name}
				href={`/redes/${name.toLowerCase()}`}
				aria-label={`${name} de Arthur Dent`}
				className="flex"
			>
				<Logo size={20} />
			</a>
		))}
	</>
);

/** The seven types. */
export function TeamMemberCardExample() {
	const tipos: TeamMemberCardVariant[] = [
		"simple-left",
		"simple-left-top",
		"simple-center",
		"image-top",
		"image-glass-floating",
		"image-glass-full-width",
	];
	return (
		<div className="flex flex-col gap-12">
			<div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] items-start gap-10">
				{tipos.map((type, i) => (
					<TeamMemberCard
						key={type}
						variant={type}
						name="Arthur Dent"
						role="Fundador y director"
						bio="Diez años ordenando las cuentas de otros; ahora, las tuyas."
						image={
							<Retrato
								tono={
									["bg-utility-brand-200", "bg-utility-sky-200", "bg-utility-pink-200"][
										i % 3
									] as string
								}
							/>
						}
						socials={redesEquipo}
						href="/equipo/arthur"
					/>
				))}
			</div>
			<TeamMemberCard
				variant="image-left"
				name="Arthur Dent"
				role="Fundador y director"
				bio="Diez años ordenando las cuentas de otros; ahora, las tuyas."
				image={<Retrato tono="bg-utility-green-200" />}
				socials={redesEquipo}
			/>
		</div>
	);
}

/** A background without a photo: a gradient of the brand with shapes. */
const Fondo = ({ tono }: { tono: string }) => (
	<div className={`relative size-full ${tono}`}>
		<div className="absolute top-[12%] left-[30%] size-[40%] rounded-full bg-primary/50" />
	</div>
);
const CITA = {
	quote: "Regula nos ha ahorrado horas cada mes: ya no cuadramos las cuentas a mano.",
	name: "Trillian",
	role: "Diseñadora, Capas",
	company: "Agencia de diseño web",
	rating: 5,
};

/**
 * Floating and full width, in `md` and `sm`; below, in a carousel: the photo is tall so that the arrows and the dots do
 * not step on the panel.
 */
export function TestimonialExample() {
	return (
		<div className="flex flex-col gap-8">
			<div className="grid grid-cols-[repeat(auto-fill,minmax(340px,1fr))] gap-6">
				<Testimonial
					{...CITA}
					image={<Fondo tono="bg-utility-brand-300" />}
					onPrevious={() => {}}
					onNext={() => {}}
				/>
				<Testimonial {...CITA} variant="full" image={<Fondo tono="bg-utility-sky-300" />} />
				<Testimonial {...CITA} size="sm" image={<Fondo tono="bg-utility-pink-300" />} />
				<Testimonial
					{...CITA}
					size="sm"
					variant="full"
					quote={undefined}
					image={<Fondo tono="bg-utility-green-300" />}
				/>
			</div>
			<Carousel
				aria-label="Testimonios"
				arrowVariant="button-arrow"
				slides={[
					<Testimonial
						key="a"
						{...CITA}
						quote="Ya no cuadramos las cuentas a mano."
						image={<Fondo tono="bg-utility-brand-300" />}
						className="min-h-180 pb-14 sm:min-h-140 @md:pb-14"
					/>,
					<Testimonial
						key="b"
						{...CITA}
						quote="Ya no cuadramos las cuentas a mano."
						name="Marvin"
						image={<Fondo tono="bg-utility-sky-300" />}
						className="min-h-180 pb-14 sm:min-h-140 @md:pb-14"
					/>,
				]}
			/>
		</div>
	);
}
