import { CheckCircle, File04, Mail01 } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { InlineCTAEmail } from "../internal/inline-cta-email.js";
import { PHOTO } from "../internal/photo.js";
import { es } from "../messages/es.js";
import { FeaturedIcon } from "./FeaturedIcon.js";

/** Los siete tipos del Figma (`Inline CTA`, `1255:131915`). */
export type InlineCTAType =
	"image" | "actions" | "email" | "change-plan" | "upgrade-plan" | "payment-method" | "receipt";

/** A plan, with its price. */
export interface InlineCTAPlan {
	/** The plan name. */
	name: ReactNode;
	/** Icono del plan, en un `FeaturedIcon` pequeño. */
	icon?: IconProp;
	/** Precio, como «10 €». */
	price: ReactNode;
	/** Tras el precio, como «al mes». */
	period?: ReactNode;
	/** A short line about the plan. */
	description?: ReactNode;
}

/** Something that the offer includes. */
export interface InlineCTAFeature {
	/** The feature name. */
	title: ReactNode;
	/** A short line about the feature. */
	description?: ReactNode;
}

/** The card that will be charged. */
export interface InlineCTAPayment {
	/** Logo de la tarjeta, como `<PaymentVisaMd />` de `@jotis-me/assets/payments`. */
	logo?: ReactNode;
	/** «Visa terminada en 1234». */
	label: ReactNode;
	/** «Caduca el 06/2028». */
	expiry?: ReactNode;
	/** Correo de facturación. */
	email?: ReactNode;
}

/** The file that is offered. */
export interface InlineCTAFile {
	/** The file name. */
	name: ReactNode;
	/** Tamaño ya escrito, como «200 KB». */
	size?: ReactNode;
	/** Icono del tipo de archivo, como `<FileIcon type="pdf" />` de `@untitledui/file-icons`. */
	icon?: ReactNode;
}

export interface InlineCTAProps {
	/** Qué se propone, como "Conecta tu banco". */
	title: ReactNode;
	/**
	 * Nivel del encabezado del título. Solo cambia la etiqueta, no el aspecto.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Qué gana quien lo haga. */
	description?: ReactNode;
	/** Los botones: siempre uno para descartar ("Ahora no") y la acción, la última. */
	actions?: ReactNode;
	/** Icono destacado (`FeaturedIcon` modern gris de 48px) sobre el título. */
	icon?: IconProp;
	/** Imagen a la izquierda (240px de ancho), o arriba si la tarjeta es estrecha: una URL o un nodo. */
	image?: string | ReactNode;
	/** Texto alternativo de la imagen cuando es una URL. Sin él, la imagen es decorativa. */
	imageAlt?: string;
	/**
	 * Plantilla del Figma sobre estas mismas props. Sin él, la tarjeta de siempre. `image` y `actions` son la de siempre
	 * con el diseño adaptable; `email` añade el campo de correo y su botón; `change-plan` la tarjeta de `plan`;
	 * `upgrade-plan` la lista de `features`; `payment-method` la tarjeta de `payment`; `receipt` el archivo de `file`.
	 * En un contenedor estrecho, los botones ocupan todo el ancho.
	 */
	type?: InlineCTAType;
	/** Etiqueta del campo de `email`. @default "Suscríbete a las novedades" */
	emailLabel?: string;
	/**
	 * Example inside the email field.
	 * @default "tu@correo.com"
	 */
	emailPlaceholder?: string;
	/** Texto del botón de `email`. @default "Suscribirse" */
	submitLabel?: string;
	/** Avisa con el correo escrito al pulsar el botón (o Enter) en `email`. */
	onSubmit?: (email: string) => void;
	/** El plan de `change-plan`. */
	plan?: InlineCTAPlan;
	/** Lo que incluye el plan de `upgrade-plan`, cada cosa con su check. */
	features?: InlineCTAFeature[];
	/** El método de pago de `payment-method`. */
	payment?: InlineCTAPayment;
	/** El archivo de `receipt`. */
	file?: InlineCTAFile;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Tarjeta de invitación dentro de una página para animar a una acción secundaria. Una por pantalla como mucho. */
export function InlineCTA(props: InlineCTAProps) {
	return props.type === undefined ? <ClassicInlineCTA {...props} /> : <TypedInlineCTA {...props} />;
}

/** At the left of the text, and above it where the card is narrow. */
function CTAImage({ image, imageAlt }: Pick<InlineCTAProps, "image" | "imageAlt">) {
	return (
		<div
			className={cx(
				"shrink-0 grow-0 basis-60 rounded-l-xl bg-tertiary @max-md:aspect-[16/9] @max-md:basis-auto @max-md:rounded-tr-xl @max-md:rounded-bl-none",
				PHOTO,
			)}
		>
			{typeof image === "string" ? (
				<img src={image} alt={imageAlt ?? ""} className="block size-full object-cover" />
			) : (
				image
			)}
		</div>
	);
}

const CARD =
	"overflow-hidden rounded-xl bg-primary font-body shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-secondary)]";

function ClassicInlineCTA({
	title,
	description,
	actions,
	icon,
	image,
	imageAlt,
	headingLevel = 3,
	className,
}: InlineCTAProps) {
	const Heading = `h${headingLevel}` as "h1";
	const text = (
		<div className="flex min-w-0 flex-1 flex-col gap-5 p-6">
			{icon ? <FeaturedIcon icon={icon} variant="modern" size="lg" color="gray" /> : null}
			<div className="wrap-anywhere">
				<Heading className="m-0 text-lg font-semibold text-primary text-balance">{title}</Heading>
				{description ? (
					<p className="mt-0.5 mb-0 text-sm text-tertiary text-pretty">{description}</p>
				) : null}
			</div>
			{actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
		</div>
	);
	// Only with an image: a container has no width of its own inside a flexible row
	if (!image) return <div className={cx("flex", CARD, className)}>{text}</div>;
	return (
		<div className={cx("@container", CARD, className)}>
			<div className="flex @max-md:flex-col">
				<CTAImage image={image} imageAlt={imageAlt} />
				{text}
			</div>
		</div>
	);
}

// Los botones van a todo el ancho y en columna (la acción arriba) cuando la tarjeta es estrecha, como el Figma en móvil
const ACTIONS =
	"flex flex-wrap items-center gap-3 @max-md:flex-col-reverse @max-md:items-stretch @max-md:[&>*]:w-full";
const INNER_CARD = "rounded-xl bg-primary p-4 shadow-[inset_0_0_0_1px_var(--border-secondary)]";

function TypedInlineCTA({
	type,
	title,
	description,
	actions,
	icon,
	image,
	imageAlt,
	emailLabel = es.newsletterSignUp,
	emailPlaceholder = es.emailExample,
	submitLabel = es.newsletterSubmit,
	onSubmit,
	plan,
	features,
	payment,
	file,
	headingLevel = 3,
	className,
}: InlineCTAProps) {
	const Heading = `h${headingLevel}` as "h1";
	const heading = (
		<div className="wrap-anywhere">
			<Heading className="m-0 text-md font-semibold text-primary text-balance">{title}</Heading>
			{description ? (
				<p className="mt-0.5 mb-0 text-sm text-tertiary text-pretty">{description}</p>
			) : null}
		</div>
	);
	const buttons = actions ? <div className={ACTIONS}>{actions}</div> : null;

	let body: ReactNode = (
		<>
			{icon ? <FeaturedIcon icon={icon} variant="modern" size="lg" color="gray" /> : null}
			{heading}
			{buttons}
		</>
	);
	if (type === "email") {
		body = (
			<>
				{heading}
				<InlineCTAEmail
					label={emailLabel}
					placeholder={emailPlaceholder}
					submitLabel={submitLabel}
					onSubmit={onSubmit}
				/>
			</>
		);
	} else if (type === "change-plan" && plan) {
		body = (
			<>
				{heading}
				<div className={cx(INNER_CARD, "flex flex-col gap-4 p-0")}>
					<div className="flex items-center gap-3 px-4 pt-4">
						{plan.icon ? (
							<span className="inline-flex size-8 items-center justify-center rounded-full bg-brand-secondary text-fg-brand-secondary">
								{iconSlot(plan.icon, 16)}
							</span>
						) : null}
						<span className="text-md font-semibold text-secondary">{plan.name}</span>
					</div>
					<div className="flex flex-col gap-1 border-0 border-t border-solid border-secondary px-4 pt-4">
						<p className="m-0 flex items-baseline gap-1">
							<span className="font-display text-display-xs font-semibold text-primary tabular-nums">
								{plan.price}
							</span>
							{plan.period ? (
								<span className="text-sm text-tertiary">{plan.period}</span>
							) : null}
						</p>
						{plan.description ? (
							<p className="m-0 text-sm text-tertiary">{plan.description}</p>
						) : null}
					</div>
					{actions ? (
						<div className={cx(ACTIONS, "px-4 pb-4 @max-md:flex-row @max-md:[&>*]:w-auto")}>
							{actions}
						</div>
					) : (
						<span className="pb-0" />
					)}
				</div>
			</>
		);
	} else if (type === "upgrade-plan") {
		body = (
			<>
				{heading}
				{features?.length ? (
					<ul className="m-0 flex list-none flex-col gap-4 p-0">
						{features.map((f, i) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: lista fija del plan
							<li key={i} className="flex gap-3">
								<span className="mt-0.5 flex flex-none text-fg-success-primary">
									<CheckCircle size={20} />
								</span>
								<span className="flex flex-col">
									<span className="text-md font-medium text-secondary">{f.title}</span>
									{f.description ? (
										<span className="text-md text-tertiary">{f.description}</span>
									) : null}
								</span>
							</li>
						))}
					</ul>
				) : null}
				{buttons}
			</>
		);
	} else if (type === "payment-method" && payment) {
		body = (
			<>
				{heading}
				<div className={cx(INNER_CARD, "flex items-start gap-4")}>
					{payment.logo ? (
						<span className="flex flex-none [&_svg]:h-8 [&_svg]:w-auto">{payment.logo}</span>
					) : null}
					<div className="flex min-w-0 flex-1 flex-col text-sm">
						<span className="font-medium text-secondary">{payment.label}</span>
						{payment.expiry ? <span className="text-tertiary">{payment.expiry}</span> : null}
						{payment.email ? (
							<span className="mt-2 inline-flex items-center gap-1.5 text-tertiary [&_svg]:text-fg-quaternary">
								<Mail01 size={16} />
								{payment.email}
							</span>
						) : null}
					</div>
					{actions ? <div className="flex flex-none gap-3">{actions}</div> : null}
				</div>
			</>
		);
	} else if (type === "receipt" && file) {
		body = (
			<>
				{heading}
				<div
					className={cx(
						INNER_CARD,
						"flex items-center gap-3 @max-md:flex-col @max-md:items-stretch",
					)}
				>
					<div className="flex min-w-0 flex-1 items-center gap-3">
						<span className="flex size-10 flex-none items-center justify-center [&_svg]:size-10">
							{file.icon ?? <File04 size={24} />}
						</span>
						<span className="flex min-w-0 flex-col text-sm">
							<span className="truncate font-medium text-secondary">{file.name}</span>
							{file.size ? <span className="text-tertiary">{file.size}</span> : null}
						</span>
					</div>
					{buttons}
				</div>
			</>
		);
	}

	return (
		<div className={cx("@container", CARD, className)}>
			<div className={cx("flex", type === "image" && image ? "@max-md:flex-col" : undefined)}>
				{type === "image" && image ? <CTAImage image={image} imageAlt={imageAlt} /> : null}
				<div
					className={cx(
						"flex min-w-0 flex-1 flex-col gap-4",
						type === "image" ? "p-4" : "p-5 @max-md:p-4",
					)}
				>
					{body}
				</div>
			</div>
		</div>
	);
}
