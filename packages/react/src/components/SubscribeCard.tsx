"use client";

import { Mail01, Send01 } from "@untitledui/icons";
import { type FormEvent, type ReactNode, useId } from "react";
import { cx } from "../internal/cx.js";
import { Button } from "./Button.js";
import { FeaturedIcon } from "./FeaturedIcon.js";
import { useMessages } from "./RegulaMessages.js";

export interface SubscribeCardProps {
	/**
	 * Title of the card.
	 * @default "Boletín semanal"
	 */
	title?: ReactNode;
	/** Supporting text under the title. */
	description?: ReactNode;
	/**
	 * `default` con el avión de papel - `line` con el sobre y una raya de marca arriba.
	 * @default "default"
	 */
	type?: "default" | "line";
	/** Recibe el correo al enviar el formulario. */
	onSubscribe?: (email: string) => void;
	/**
	 * Example inside the email field.
	 * @default "Tu correo"
	 */
	placeholder?: string;
	/**
	 * Text of the button.
	 * @default "Suscribirme"
	 */
	buttonLabel?: string;
	/** Bajo el campo: «Lee nuestra política de privacidad», con su enlace. */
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
	description,
	type = "default",
	onSubscribe,
	placeholder: placeholderProp,
	buttonLabel: buttonLabelProp,
	privacy,
	className,
}: SubscribeCardProps) {
	const m = useMessages();
	const title = titleProp ?? m.newsletter;
	const placeholder = placeholderProp ?? m.yourEmail;
	const buttonLabel = buttonLabelProp ?? m.subscribe;
	const id = useId();
	const submit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const email = new FormData(e.currentTarget).get("email");
		if (typeof email === "string" && email) onSubscribe?.(email);
	};
	return (
		<section
			aria-labelledby={`${id}-title`}
			className={cx(
				"flex flex-col gap-8 rounded-2xl bg-secondary p-8 font-body @container",
				type === "line"
					? "rounded-t-none shadow-[inset_0_4px_0_var(--fg-brand-primary_alt)]"
					: "shadow-[inset_0_0_0_1px_var(--border-secondary)]",
				className,
			)}
		>
			<FeaturedIcon icon={type === "line" ? Mail01 : Send01} variant="modern" color="gray" size="xl" />
			<div className="flex flex-col gap-2">
				<h3 id={`${id}-title`} className="m-0 text-xl font-semibold text-primary text-balance">
					{title}
				</h3>
				{description ? <p className="m-0 text-md text-tertiary text-pretty">{description}</p> : null}
			</div>
			{/* `post`: si se envía antes de que cargue JavaScript, el correo no acaba en la dirección */}
			<form method="post" onSubmit={submit} className="flex flex-col gap-4">
				<div className="flex flex-col gap-1.5">
					<label htmlFor={`${id}-email`} className="sr-only">
						{placeholder}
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
				<Button type="submit" size="lg" className="w-full">
					{buttonLabel}
				</Button>
			</form>
		</section>
	);
}
