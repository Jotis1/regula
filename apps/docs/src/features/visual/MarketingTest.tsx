// Test page of the marketing pieces with long texts. See e2e/cross-browser/marketing.spec.ts.
import {
	BlogPostCard,
	Button,
	Footer,
	type FooterColumn,
	type FooterVariant,
	Input,
	JobPostCard,
	PricingCard,
	type PricingCardVariant,
	SubscribeCard,
	TeamMemberCard,
	type TeamMemberCardVariant,
	Testimonial,
} from "@jotis-me/react";
import type { ReactNode } from "react";

const WORD = "Electroencefalografistasinternacionalmentees";
const BIO =
	"Diez años ordenando las cuentas de otros; ahora, las tuyas. Antes llevó la contabilidad de una flota de naves, de dos restaurantes y de una biblioteca con goteras.";
const links = (...labels: string[]) => labels.map((label) => ({ label, href: "#" }));

const SPANISH: FooterColumn[] = [
	{ title: "Producto", links: links("Resumen", "Funciones", "Informes", "Precios") },
	{ title: "Empresa", links: links("Quiénes somos", "Empleo", "Prensa") },
	{ title: "Recursos", links: links("Blog", "Ayuda", "Guías") },
	{ title: "Legal", links: links("Términos", "Privacidad", "Cookies") },
	{ title: "Comunidad", links: links("Foro", "Encuentros") },
];
const GERMAN: FooterColumn[] = [
	{ title: "Produkt", links: links("Übersicht", "Funktionen", "Berichterstattung") },
	{ title: "Unternehmen", links: links("Stellenangebote", "Pressemitteilungen") },
	{ title: "Ressourcen", links: links("Veranstaltungen", "Benutzerhandbuch") },
	{ title: "Rechtliches", links: links("Nutzungsbedingungen", "Datenschutzerklärung") },
];
const TYPES: FooterVariant[] = [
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
const form = (
	<div className="flex w-full max-w-[360px] flex-col gap-3">
		<p className="m-0 text-sm font-semibold text-primary">Al día</p>
		<div className="flex gap-3">
			<Input aria-label="Tu correo" placeholder="Tu correo" className="flex-1" />
			<Button>Suscribirme</Button>
		</div>
	</div>
);

const foot = (type: FooterVariant, columns: FooterColumn[], legal: string[]) => (
	<Footer
		variant={type}
		brand={<span className="font-display text-xl font-semibold text-primary">Regula</span>}
		description="Tus cuentas, claras y en un sitio."
		columns={columns}
		links={links("Resumen", "Funciones", "Precios", "Empleo", "Ayuda", "Privacidad")}
		cta={{ title: "Empieza hoy", description: "Gratis 30 días.", actions: <Button>Empezar</Button> }}
		aside={form}
		copyright="© 2027 Regula. Todos los derechos reservados."
		legal={links(...legal)}
		social={<a href="/redes/x">X</a>}
	/>
);

const photo = <div className="size-full bg-utility-brand-300" />;
const picture = (
	<picture>
		<img alt="" src="/visual/marketing-test/photo.svg" width="200" height="200" />
	</picture>
);
const plan = (type: PricingCardVariant, features: number, callout?: string) => (
	<PricingCard
		variant={type}
		name="Básico"
		price="10 €"
		callout={callout}
		banner="El más elegido"
		features={["Informes", WORD, "Ayuda", "Copias", "Reglas"].slice(0, features)}
		actions={<Button>Empezar</Button>}
	/>
);
const person = (type: TeamMemberCardVariant) => (
	<TeamMemberCard
		variant={type}
		name="María Fernanda Etxeberria Goikoetxea"
		role="Fundadora y directora"
		bio={BIO}
		image={photo}
		href="#"
	/>
);
const job = {
	href: "#",
	title: "Atención al cliente",
	location: "En remoto",
	employment: "Jornada completa",
};

/** Each one has to fit in the width of the page. */
const CASES: Record<string, ReactNode> = {
	...Object.fromEntries(
		TYPES.flatMap((type) => [
			[`footer-${type}`, foot(type, SPANISH, ["Términos", "Privacidad", "Cookies"])],
			[
				`footer-${type}-de`,
				foot(type, GERMAN, ["Nutzungsbedingungen", "Datenschutzerklärung", "Cookie-Einstellungen"]),
			],
		]),
	),
	"blog-word": <BlogPostCard variant="card" href="#" title={WORD} description={WORD} image={photo} />,
	"blog-picture": <BlogPostCard variant="card" href="#" title="Con foto" image={picture} />,
	"subscribe-word": <SubscribeCard title={WORD} description={WORD} />,
	testimonial: <Testimonial name={WORD} quote={WORD} rating={2} image={photo} onNext={() => {}} />,
	"testimonial-picture": <Testimonial name="Trillian" image={picture} />,
	"job-01": <JobPostCard {...job} variant="card-link" department="Investigación y desarrollo" />,
	"job-02": <JobPostCard {...job} variant="card-details" department="Investigación y desarrollo" />,
	"job-word": <JobPostCard {...job} variant="card-link" title={WORD} department="Diseño" />,
	"price-word": plan("icon", 2),
};

const PLANS: PricingCardVariant[] = ["icon", "call-out", "banner", "badge", "badge-group", "primary-icon"];

export function MarketingTest() {
	return (
		<div className="flex flex-col gap-6">
			{Object.entries(CASES).map(([name, node]) => (
				<div key={name} data-case={name}>
					{node}
				</div>
			))}
			{PLANS.map((type) => (
				<div key={type} className="overflow-x-auto">
					<div data-plans={type} className="grid grid-cols-[repeat(3,400px)] gap-4">
						{plan(type, 1)}
						{plan(type, 5, "¡El más elegido!")}
						{plan(type, 3)}
					</div>
				</div>
			))}
			<div data-person="narrow" className="flex w-70 flex-col gap-6">
				{person("image-glass-floating")}
				{person("image-glass-full-width")}
			</div>
			<div data-person="left">{person("image-left")}</div>
		</div>
	);
}
