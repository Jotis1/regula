import { DotsVertical } from "@untitledui/icons";
import { isValidElement, type ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Line } from "../internal/line.js";
import { es } from "../messages/es.js";
import { Avatar, type AvatarProps } from "./Avatar.js";
import { Badge, type BadgeColor } from "./Badge.js";
import { Button } from "./Button.js";

export interface CardHeaderProps {
	/** Título de la tarjeta (`text-lg` semibold). */
	title: ReactNode;
	/**
	 * Nivel del encabezado del título. Solo cambia la etiqueta, no el aspecto.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Insignia junto al título, como "12 activas". */
	badge?: ReactNode;
	/**
	 * Color de la insignia.
	 * @default "brand"
	 */
	badgeColor?: BadgeColor;
	/** Una frase en `text-tertiary` bajo el título. */
	description?: ReactNode;
	/** Botones a la derecha, o debajo si no caben: la acción principal, la última. */
	actions?: ReactNode;
	/**
	 * Menú de la tarjeta: un nodo, como un `Dropdown` con `trigger`, en lugar del botón de tres puntos de `onMenu`.
	 * `false` esconde ese botón (ampliación sobre la guía, como en `MetricCard`).
	 */
	menu?: boolean | ReactNode;
	/** Pinta el botón de tres puntos, y se llama al pulsarlo. */
	onMenu?: () => void;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Accessible name of the button with three dots. @default "Más opciones" */
		menu?: string;
	};
	/** Avatar de 48px a la izquierda, para fichas de persona (props de `Avatar`). */
	avatar?: AvatarProps;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Cabecera de una tarjeta: título con insignia opcional, descripción, acciones y menú, con línea inferior. No pinta fondo:
 * el fondo es el de la tarjeta, y así no tapa su borde (a menudo una sombra interior, que va debajo de los hijos) ni su radio.
 */
export function CardHeader({
	title,
	badge,
	badgeColor = "brand",
	description,
	actions,
	menu,
	onMenu,
	labels,
	avatar,
	className,
	headingLevel = 3,
}: CardHeaderProps) {
	const Heading = `h${headingLevel}` as "h1";
	return (
		<div className={cx("flex flex-col gap-5 font-body", className)}>
			<div className="flex items-start gap-4 px-6 pt-5">
				{avatar ? <Avatar size="lg" {...avatar} /> : null}
				{/* The title asks for 192px: if the buttons leave it less, they go to their own row */}
				<div className="flex min-w-0 flex-1 flex-wrap items-start gap-4">
					<div className="flex min-w-0 flex-1 basis-48 flex-col gap-0.5 wrap-anywhere">
						<Heading className="m-0 flex flex-wrap items-center gap-x-2 text-lg font-semibold text-primary text-balance">
							{title}
							{badge != null ? (
								<Badge size="sm" color={badgeColor}>
									{badge}
								</Badge>
							) : null}
						</Heading>
						{description ? (
							<p className="m-0 text-sm text-tertiary text-pretty">{description}</p>
						) : null}
					</div>
					{actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
				</div>
				{menu === true || (menu === undefined && onMenu) ? (
					<Button
						hierarchy="tertiary"
						size="sm"
						iconOnly={DotsVertical}
						label={labels?.menu ?? es.moreOptions}
						onClick={onMenu}
					/>
				) : isValidElement(menu) ? (
					menu
				) : null}
			</div>
			<Line />
		</div>
	);
}
