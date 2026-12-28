import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { es } from "../messages/es.js";
import { HelpIcon } from "./HelpIcon.js";

export type SectionLabelSize = "sm" | "md";

export interface SectionLabelProps {
	/** Nombre de la sección: «Equipo», «Notificaciones». */
	title: ReactNode;
	/** Una línea que explica qué se ajusta aquí. */
	description?: ReactNode;
	/** Marca la sección como obligatoria: asterisco de marca y «obligatorio» para lectores de pantalla. */
	required?: boolean;
	/** Texto del icono de ayuda junto al título. Sin él, no hay icono. */
	help?: ReactNode;
	/** Acciones bajo el texto, normalmente `Button` `link-gray` y `link-color` de tamaño `sm`. */
	actions?: ReactNode;
	/**
	 * `sm` título y apoyo de 14 - `md` de 16.
	 * @default "sm"
	 */
	size?: SectionLabelSize;
	/**
	 * Nivel del encabezado del título. Solo cambia la etiqueta, no el aspecto.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Textos que trae el componente, para sustituirlos: la marca de obligatorio y el nombre del icono de ayuda. */
	labels?: { required?: string; help?: (title: string) => string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Título de una sección de ajustes, con su texto de apoyo, y si hace falta la marca de obligatorio, un icono de ayuda
 * y acciones debajo. Va en la columna de la izquierda, junto a los campos de la sección.
 */
export function SectionLabel({
	title,
	description,
	required,
	help,
	actions,
	size = "sm",
	headingLevel = 3,
	labels,
	className,
}: SectionLabelProps) {
	const Heading = `h${headingLevel}` as "h1";
	const md = size === "md";
	return (
		<div className={cx("flex flex-col items-start gap-3 font-body", className)}>
			<div className="flex flex-col">
				<div className={cx("flex items-center", md ? "gap-1" : "gap-0.5")}>
					<Heading className={cx("m-0 font-semibold text-secondary", md ? "text-md" : "text-sm")}>
						{title}
						{required ? (
							<>
								<span
									aria-hidden="true"
									className={cx("text-sm text-brand-tertiary", md ? "ml-1" : "ml-0.5")}
								>
									*
								</span>
								<span className="sr-only"> ({labels?.required ?? es.required})</span>
							</>
						) : null}
					</Heading>
					{help ? (
						<HelpIcon
							title={help}
							label={typeof title === "string" ? (labels?.help ?? es.help)(title) : undefined}
							className="ml-0.5"
						/>
					) : null}
				</div>
				{description ? (
					<p className={cx("m-0 text-tertiary", md ? "text-md" : "text-sm")}>{description}</p>
				) : null}
			</div>
			{actions ? <div className="flex items-start gap-2">{actions}</div> : null}
		</div>
	);
}
