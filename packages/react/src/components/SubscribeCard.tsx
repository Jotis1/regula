"use client";

import { Mail01, Send01 } from "@untitledui/icons";
import { type FormEvent, type ReactNode, useId, useRef, useState } from "react";
import { cx } from "../internal/cx.js";
import { Button } from "./Button.js";
import { FeaturedIcon } from "./FeaturedIcon.js";
import { useMessages } from "./RegulaMessages.js";

/** The texts that the component brings, to replace or translate them. */
export interface SubscribeCardLabels {
	/** Text of the button. @default "Suscribirme" */
	submit: string;
	/** Said when the promise of `onSubscribe` ends well. @default "Gracias por suscribirte." */
	success: ReactNode;
	/** Said when the promise of `onSubscribe` fails, with the email still written. @default "No se ha podido enviar. Prueba otra vez." */
	error: ReactNode;
}

export interface SubscribeCardProps {
	/**
	 * Title of the card.
	 * @default "Boletín semanal"
	 */
	title?: ReactNode;
	/**
	 * Heading level of the title. It only changes the tag, not the look.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Supporting text under the title. */
	description?: ReactNode;
	/**
	 * How the card is seen.
	 * - `default`: a border around it, and the icon of a paper plane.
	 * - `line`: a thick line of the brand colour on top, and the icon of an envelope.
	 * @default "default"
	 */
	variant?: "default" | "line";
	/**
	 * Gets the email when the form is sent. If it returns a promise, the button shows that it is loading until it ends,
	 * and the card says whether it went well (`labels.success`) or badly (`labels.error`).
	 */
	onSubscribe?: (email: string) => unknown;
	/** Fields of your own between the email and the button, such as the consent checkbox. */
	children?: ReactNode;
	/**
	 * Example inside the email field.
	 * @default "Tu correo"
	 */
	placeholder?: string;
	/** The texts that the component brings, to replace or translate them. */
	labels?: Partial<SubscribeCardLabels>;
	/** Under the field: "Read our privacy policy", with its link. */
	privacy?: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Tarjeta de suscripción al blog (Figma `Blog subscribe card`, `1391:213014`): icono, título, texto, el campo del
 * correo, una nota de privacidad y el botón a todo el ancho. Es un formulario.
 */
export function SubscribeCard({
	title: titleProp,
	headingLevel = 3,
	description,
	variant = "default",
	onSubscribe,
	children,
	placeholder: placeholderProp,
	labels,
	privacy,
	className,
}: SubscribeCardProps) {
	const m = useMessages();
	const Heading = `h${headingLevel}` as "h3";
	const [state, setState] = useState<"pending" | "done" | "failed">();
	// Two presses can come before the button is painted loading
	const busy = useRef(false);
	const title = titleProp ?? m.newsletter;
	const placeholder = placeholderProp ?? m.yourEmail;
	const buttonLabel = labels?.submit ?? m.subscribe;
	const id = useId();
	const submit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const form = e.currentTarget;
		const email = new FormData(form).get("email");
		if (busy.current || typeof email !== "string" || !email) return;
		const sent = onSubscribe?.(email);
		if (!(sent instanceof Promise)) return;
		busy.current = true;
		setState("pending");
		try {
			await sent;
			form.reset();
			setState("done");
		} catch {
			setState("failed");
		}
		busy.current = false;
	};
	return (
		<section
			aria-labelledby={`${id}-title`}
			className={cx(
				"flex flex-col gap-8 rounded-2xl bg-secondary p-8 font-body wrap-break-word @container",
				variant === "line"
					? "rounded-t-none shadow-[inset_0_4px_0_var(--fg-brand-primary_alt)]"
					: "shadow-[inset_0_0_0_1px_var(--border-secondary)]",
				className,
			)}
		>
			<FeaturedIcon
				icon={variant === "line" ? Mail01 : Send01}
				variant="modern"
				color="gray"
				size="xl"
			/>
			<div className="flex flex-col gap-2">
				<Heading id={`${id}-title`} className="m-0 text-xl font-semibold text-primary text-balance">
					{title}
				</Heading>
				{description ? <p className="m-0 text-md text-tertiary text-pretty">{description}</p> : null}
			</div>
			{/* `post`: si se envía antes de que cargue JavaScript, el correo no acaba en la dirección */}
			<form
				method="post"
				onSubmit={submit}
				onInput={state && state !== "pending" ? () => setState(undefined) : undefined}
				className="flex flex-col gap-4"
			>
				<div className="flex flex-col gap-1.5">
					<label htmlFor={`${id}-email`} className="sr-only">
						{m.yourEmail}
					</label>
					<input
						id={`${id}-email`}
						name="email"
						type="email"
						required
						autoComplete="email"
						placeholder={placeholder}
						aria-describedby={privacy ? `${id}-privacy` : undefined}
						className="h-11 w-full rounded-lg border-0 bg-primary px-3.5 text-md text-primary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] placeholder:text-placeholder focus-visible:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)] focus-visible:outline-none"
					/>
					{privacy ? (
						<p id={`${id}-privacy`} className="m-0 text-sm text-tertiary">
							{privacy}
						</p>
					) : null}
				</div>
				{children}
				<div>
					<Button type="submit" size="lg" className="w-full" loading={state === "pending"}>
						{buttonLabel}
					</Button>
					{/* Always there, so that a screen reader hears what comes in */}
					<div role="status" className="text-sm">
						{state === "done" ? (
							<p className="m-0 pt-3 text-success-primary">{labels?.success ?? m.subscribed}</p>
						) : state === "failed" ? (
							<p className="m-0 pt-3 text-error-primary">
								{labels?.error ?? m.subscribeFailed}
							</p>
						) : null}
					</div>
				</div>
			</form>
		</section>
	);
}
