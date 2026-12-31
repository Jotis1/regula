import { CheckCircle, Mail01 } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import type { IconProp } from "../internal/icon.js";
import { InlineCTAEmail } from "../internal/inline-cta-email.js";
import { PHOTO_FILL } from "../internal/photo.js";
import { Named } from "../internal/said.js";
import { say } from "../internal/say.js";
import { FeaturedIcon } from "./FeaturedIcon.js";
import { FileAttachment } from "./FileAttachment.js";

/** The seven types of the Figma (`Inline CTA`, `1255:131915`). */
export type InlineCTAType =
	"image" | "actions" | "email" | "change-plan" | "upgrade-plan" | "payment-method" | "receipt";

/** A plan, with its price. */
export interface InlineCTAPlan {
	/** The plan name. */
	name: ReactNode;
	/** Icon of the plan, in a small `FeaturedIcon`. */
	icon?: IconProp;
	/** Price, such as "€10". */
	price: ReactNode;
	/** After the price, such as "per month". */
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
	/** Logo of the card, such as `<PaymentVisaMd />` from `@jotis-me/assets/payments`. */
	logo?: ReactNode;
	/** "Visa ending in 1234". */
	label: ReactNode;
	/** "Expires 06/2028". */
	expiry?: ReactNode;
	/** Billing email. */
	email?: ReactNode;
}

/** The file that is offered. */
export interface InlineCTAFile {
	/** The file name. */
	name: ReactNode;
	/** Size, already written out, such as "200 KB". */
	size?: ReactNode;
	/** Icon of the file type, such as `<FileIcon type="pdf" />` from `@untitledui/file-icons`. */
	icon?: ReactNode;
}

/** The texts that the component brings, to replace or translate them. */
export interface InlineCTALabels {
	/** Label of the field of `email`. @default "Suscríbete a las novedades" */
	email: string;
	/** Example inside the field of `email`. @default "tu@correo.com" */
	emailPlaceholder: string;
	/** Text of the button of `email`. @default "Suscribirse" */
	submit: string;
}

export interface InlineCTAProps {
	/** What is being proposed, such as "Connect your bank". */
	title: ReactNode;
	/**
	 * Heading level of the title. It only changes the tag, not the look.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** What whoever does it gains. */
	description?: ReactNode;
	/** The buttons: always one to dismiss ("Not now") and the action, which goes last. */
	actions?: ReactNode;
	/** Featured icon (a grey modern `FeaturedIcon` of 48px) above the title. */
	icon?: IconProp;
	/** Image on the left (240px wide), or on top if the card is narrow: a URL or a node. */
	image?: string | ReactNode;
	/** Alternative text of the image when it is a URL. Without it, the image is decorative. */
	imageAlt?: string;
	/**
	 * What the card carries. Without it, `image` if there is `image`, and `actions` if not. The buttons fill a narrow card.
	 * - `image`: the text and the buttons, next to a photo.
	 * - `actions`: the text and the buttons, with an optional icon above.
	 * - `email`: a field for the email with its button, in place of `actions`.
	 * - `change-plan`: a box with a `plan`, its price and the buttons.
	 * - `upgrade-plan`: the list of `features` that the better plan has, each with a check.
	 * - `payment-method`: a box with the card that will be charged (`payment`), and the buttons in it.
	 * - `receipt`: a box with a `file` to download, and the buttons next to it.
	 */
	type?: InlineCTAType;
	/** The texts that the component brings, to replace or translate them. */
	labels?: Partial<InlineCTALabels>;
	/** Called with the email that was written when the button (or Enter) is pressed in `email`. */
	onSubmit?: (email: string) => void;
	/** The plan of `change-plan`. */
	plan?: InlineCTAPlan;
	/** What the plan of `upgrade-plan` includes, each thing with its check. */
	features?: InlineCTAFeature[];
	/** The payment method of `payment-method`. */
	payment?: InlineCTAPayment;
	/** The file of `receipt`. */
	file?: InlineCTAFile;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** At the left of the text, and above it where the card is narrow. */
function CTAImage({ image, imageAlt }: Pick<InlineCTAProps, "image" | "imageAlt">) {
	return (
		<div
			className={cx(
				"relative shrink-0 grow-0 basis-60 rounded-l-xl bg-tertiary @max-md:aspect-[16/9] @max-md:basis-auto @max-md:rounded-tr-xl @max-md:rounded-bl-none",
				PHOTO_FILL,
			)}
		>
			{typeof image === "string" ? <img src={image} alt={imageAlt ?? ""} /> : image}
		</div>
	);
}

const CARD =
	"overflow-hidden rounded-xl bg-primary font-body shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-secondary)]";

// The buttons go full width and in a column (the action on top) when the card is narrow, like the Figma on mobile
const ACTIONS =
	"flex flex-wrap items-center gap-3 @max-md:flex-col-reverse @max-md:items-stretch @max-md:[&>*]:w-full";
const INNER_CARD = "rounded-xl bg-primary p-4 shadow-[inset_0_0_0_1px_var(--border-secondary)]";

/** Invitation card inside a page to encourage a secondary action. One per screen at most. */
export function InlineCTA({
	type: typeProp,
	title,
	description,
	actions,
	icon,
	image,
	imageAlt,
	labels,
	onSubmit,
	plan,
	features,
	payment,
	file,
	headingLevel = 3,
	className,
}: InlineCTAProps) {
	const type = typeProp ?? (image ? "image" : "actions");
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
				<Named
					as={InlineCTAEmail}
					label={labels?.email ?? say("newsletterSignUp")}
					placeholder={labels?.emailPlaceholder ?? say("emailExample")}
					submitLabel={labels?.submit ?? say("newsletterSubmit")}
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
						{plan.icon ? <FeaturedIcon icon={plan.icon} size="sm" /> : null}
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
							// biome-ignore lint/suspicious/noArrayIndexKey: fixed list of the plan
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
					<FileAttachment name={file.name} detail={file.size} icon={file.icon} className="flex-1" />
					{buttons}
				</div>
			</>
		);
	}

	return (
		<div className={cx("@container w-full", CARD, className)}>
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
