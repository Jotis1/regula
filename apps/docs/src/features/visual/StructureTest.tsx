// Test page of headers and cards with long texts and many buttons. See e2e/cross-browser/structure.spec.ts.
import {
	Button,
	ButtonGroup,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	CardImage,
	ContentDivider,
	Dropdown,
	InlineCTA,
	Input,
	PageHeader,
	SectionHeader,
} from "@jotis-me/react";
import { DotsVertical } from "@untitledui/icons";
import type { ReactNode } from "react";
import { PHOTOS } from "./photos";

const WORD = "Electroencefalografistasinternacionalmentees";
const TEXT = "Miércoles, 30 de diciembre de 2026, a las diez de la noche en Barcelona";
const actions = (
	<>
		<Button hierarchy="secondary" size="sm">
			Exportar
		</Button>
		<Button size="sm">Añadir gasto</Button>
	</>
);
const menu = <Button hierarchy="tertiary" size="sm" iconOnly={DotsVertical} label="Menú" />;
const image = <div className="size-full bg-brand-solid" />;

/** A card with all its parts. */
const parts = (size: "sm" | "md", text: string, line?: boolean) => (
	<Card size={size}>
		<CardImage>
			<img src={PHOTOS[0]?.src} alt={PHOTOS[0]?.alt} />
		</CardImage>
		<CardHeader
			title="Sala grande"
			divider={line}
			menu={
				<Dropdown
					trigger={
						<Button hierarchy="tertiary" size="sm" iconOnly={DotsVertical} label="Opciones" />
					}
					items={[{ value: "ocultar", label: "Ocultar" }]}
				/>
			}
		/>
		<CardBody>
			<p className="m-0">{text}</p>
		</CardBody>
		<CardFooter divider={line} start={<span>Hoy</span>} actions={<Button size="sm">Reservar</Button>} />
	</Card>
);

/** Every one of them has to fit in its own box. */
const CASES: Record<string, ReactNode> = {
	card: <CardHeader title="Suscripciones" badge="12 activas" description={TEXT} actions={actions} menu />,
	"card-avatar": (
		<CardHeader
			title="Arthur Dent"
			avatar={{ initials: "AD" }}
			description={TEXT}
			actions={actions}
			menu
		/>
	),
	"card-word": <CardHeader title={WORD} badge="12 activas" menu />,
	"parts-sm": parts("sm", TEXT),
	"parts-md": parts("md", TEXT),
	"parts-plain": parts("md", TEXT, false),
	"parts-word": parts("sm", WORD),
	"parts-row": (
		<div className="grid grid-cols-2 gap-4">
			{parts("md", "Libre")}
			{parts("md", `${TEXT}. ${TEXT}. ${TEXT}`)}
		</div>
	),
	section: <SectionHeader title="Miembros del equipo" description={TEXT} actions={actions} />,
	"section-word": <SectionHeader title={WORD} actions={actions} />,
	"section-full": (
		<SectionHeader
			title="Miembros del equipo"
			description={TEXT}
			search={<Input size="sm" aria-label="Buscar" />}
			actions={
				<>
					<ButtonGroup
						size="sm"
						aria-label="Periodo"
						items={[
							{ value: "12m", label: "12 meses" },
							{ value: "30d", label: "30 días" },
						]}
					/>
					{actions}
				</>
			}
			menu={menu}
		/>
	),
	"section-menu-word": <SectionHeader title={WORD} menu={menu} />,
	page: <PageHeader title={WORD} description={TEXT} actions={actions} />,
	"page-banner": <PageHeader banner title={WORD} description={TEXT} actions={actions} />,
	"page-centered": <PageHeader centered title={WORD} description={TEXT} actions={actions} />,
	cta: <InlineCTA title="Conecta tu banco" description={TEXT} image={image} actions={actions} />,
	"cta-word": <InlineCTA title={WORD} actions={actions} />,
	single: <ContentDivider label={TEXT} />,
	dual: <ContentDivider variant="dual" heading label={TEXT} />,
	fill: <ContentDivider variant="fill" label={TEXT} />,
};

export function StructureTest() {
	return (
		<main className="flex flex-col gap-6 bg-primary py-6 font-body">
			{Object.entries(CASES).map(([name, node]) => (
				<section key={name} data-case={name} aria-label={name}>
					{node}
				</section>
			))}
		</main>
	);
}
