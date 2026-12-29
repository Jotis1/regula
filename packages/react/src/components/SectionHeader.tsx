import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Line } from "../internal/line.js";

export interface SectionHeaderProps {
	/** Título de la sección: `text-lg` semibold, `text-md` en `sm`. */
	title: ReactNode;
	/**
	 * Nivel del encabezado del título. Solo cambia la etiqueta, no el aspecto.
	 * @default 2
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Una frase en `text-tertiary` bajo el título. */
	description?: ReactNode;
	/** Botones a la derecha, o debajo si no caben: la acción principal, la última. */
	actions?: ReactNode;
	/**
	 * Tamaño del título.
	 * @default "md"
	 */
	size?: "sm" | "md";
	/**
	 * Línea inferior en `border-secondary`.
	 * @default true
	 */
	divider?: boolean;
	/** Lo que va bajo el título, como unas `Tabs` o una búsqueda. */
	children?: ReactNode;
	/**
	 * Pestañas bajo el título, como unas `Tabs` de tipo `button-border` (las del Figma, `Section header`, `1214:38`). En
	 * pantallas estrechas pasan bajo las acciones.
	 */
	tabs?: ReactNode;
	/** Búsqueda a la derecha, como un `Input` con la lupa y el atajo. En estrecho, a todo el ancho bajo el título. */
	search?: ReactNode;
	/** Grupo de botones a la derecha, como un `ButtonGroup` de periodos. */
	buttonGroup?: ReactNode;
	/** Menú de la sección a la derecha del todo, como un `Button` de tres puntos o un `Dropdown`. */
	menu?: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Cabecera de una sección dentro de una página: título, descripción, acciones y línea. */
export function SectionHeader(props: SectionHeaderProps) {
	const { tabs, search, buttonGroup, menu } = props;
	return tabs || search || buttonGroup || menu ? (
		<TypedSectionHeader {...props} />
	) : (
		<ClassicSectionHeader {...props} />
	);
}

function ClassicSectionHeader({
	title,
	description,
	actions,
	size = "md",
	divider = true,
	children,
	headingLevel = 2,
	className,
}: SectionHeaderProps) {
	const Heading = `h${headingLevel}` as "h1";
	return (
		<div className={cx("flex flex-col gap-5 font-body", className)}>
			<div className={cx("flex flex-wrap gap-4", description ? "items-start" : "items-center")}>
				{/* The title asks for 192px: if the buttons leave it less, they go to their own row */}
				<div className="min-w-0 flex-1 basis-48 wrap-anywhere">
					<Heading
						className={cx(
							"m-0 font-semibold text-primary text-balance",
							size === "sm" ? "text-md" : "text-lg",
						)}
					>
						{title}
					</Heading>
					{description ? (
						<p className="mt-0.5 mb-0 text-sm text-tertiary text-pretty">{description}</p>
					) : null}
				</div>
				{actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
			</div>
			{children ?? null}
			{divider ? <Line /> : null}
		</div>
	);
}

function TypedSectionHeader({
	title,
	description,
	actions,
	size = "md",
	divider = true,
	children,
	tabs,
	search,
	buttonGroup,
	menu,
	headingLevel = 2,
	className,
}: SectionHeaderProps) {
	const Heading = `h${headingLevel}` as "h1";
	return (
		<div className={cx("@container flex flex-col gap-4 font-body", className)}>
			{/* Rejilla: en ancho, título, controles y menú en una fila; en estrecho, el menú junto al título y los controles debajo */}
			<div
				className={cx(
					"grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-4",
					description ? "items-start" : "items-center",
					menu
						? "@md:grid-cols-[minmax(--spacing(32),1fr)_auto_auto]"
						: "@md:grid-cols-[minmax(--spacing(32),1fr)_auto]",
				)}
			>
				<div className="col-start-1 row-start-1 min-w-0 wrap-anywhere">
					<Heading
						className={cx(
							"m-0 font-semibold text-primary text-balance",
							size === "sm" ? "text-md" : "text-lg",
						)}
					>
						{title}
					</Heading>
					{description ? (
						<p className="mt-0.5 mb-0 text-sm text-tertiary text-pretty">{description}</p>
					) : null}
				</div>
				{search || buttonGroup || actions ? (
					<div className="col-span-2 row-start-2 flex flex-wrap items-center gap-3 @md:col-span-1 @md:col-start-2 @md:row-start-1">
						{search ? (
							<div className="w-60 max-w-full @max-md:w-full @xl:w-80">{search}</div>
						) : null}
						{buttonGroup}
						{actions}
					</div>
				) : null}
				{menu ? <div className="col-start-2 row-start-1 flex @md:col-start-3">{menu}</div> : null}
			</div>
			{tabs ? <div className="min-w-0 overflow-x-auto">{tabs}</div> : null}
			{children ?? null}
			{divider ? <Line /> : null}
		</div>
	);
}
