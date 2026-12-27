// Test page of labels and people with long texts and broken photos. See e2e/cross-browser/labels.spec.ts.
import {
	Avatar,
	AvatarGroup,
	AvatarLabel,
	AvatarProfilePhoto,
	Badge,
	BadgeGroup,
	CheckItem,
	Highlight,
	RatingBadge,
	Tag,
} from "@jotis-me/react";
import type { ReactNode } from "react";
import { useState } from "react";

const EMAIL = "nombre_de_cliente_larguisimo_sin_espacios_que_no_cabe@dominio-largo.example.com";
const TEXT = "Una etiqueta con bastante texto que alguien ha escrito a mano sin pensar en el móvil";
const noop = () => {};

function Tags() {
	const [all, setAll] = useState(["Uno", "Dos", "Tres"]);
	return (
		<div className="flex gap-2">
			{all.map((name) => (
				<Tag key={name} onRemove={() => setAll(all.filter((n) => n !== name))}>
					{name}
				</Tag>
			))}
		</div>
	);
}

/** Every one of them has to fit in its own box. */
const CASES: Record<string, ReactNode> = {
	badge: <Badge>{TEXT}</Badge>,
	"badge-x": (
		<Badge dot onRemove={noop}>
			{TEXT}
		</Badge>
	),
	"badge-group": (
		<BadgeGroup badge="Nuevo" href="#nuevo">
			{TEXT}
		</BadgeGroup>
	),
	"badge-group-long": <BadgeGroup badge={TEXT}>Hola</BadgeGroup>,
	tag: <Tag>{TEXT}</Tag>,
	"tag-x": (
		<Tag count={3} onRemove={noop}>
			{TEXT}
		</Tag>
	),
	"tag-check": <Tag checkable>{TEXT}</Tag>,
	tags: <Tags />,
	"avatar-label": <AvatarLabel name={TEXT} supporting={EMAIL} initials="AD" />,
	"avatar-group": (
		<AvatarGroup max={5} onAdd={noop} items={Array.from({ length: 14 }, () => ({ initials: "AD" }))} />
	),
	"check-item": (
		<ul className="m-0 p-0">
			<CheckItem>{EMAIL}</CheckItem>
		</ul>
	),
	highlight: (
		<p className="m-0">
			Texto <Highlight>{EMAIL}</Highlight>
		</p>
	),
	"rating-badge": <RatingBadge title={TEXT} supportingText="2.000+ reseñas" />,
	broken: (
		<div className="flex gap-3">
			<Avatar src="/visual/no-existe.jpg" alt="Arthur Dent" initials="AD" />
			<AvatarProfilePhoto src="/visual/no-existe.jpg" alt="Ford Prefect" initials="FP" size="sm" />
		</div>
	),
	count: <Avatar initials="AD" badge="count" count={250} size="2xl" />,
};

export function LabelsTest() {
	return (
		<main className="flex flex-col gap-6 bg-primary p-4 font-body text-secondary">
			{Object.entries(CASES).map(([id, node]) => (
				<div key={id} data-case={id}>
					{node}
				</div>
			))}
		</main>
	);
}
