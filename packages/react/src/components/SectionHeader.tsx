import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Line } from "../internal/line.js";

export interface SectionHeaderProps {
	/** Title of the section: semibold `text-lg`, `text-md` in `sm`. */
	title: ReactNode;
	/**
	 * Heading level of the title. It only changes the tag, not the look.
	 * @default 2
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** A sentence in `text-tertiary` under the title. */
	description?: ReactNode;
	/**
	 * Buttons on the right, or below in a narrow place: the main action goes last. Also a `ButtonGroup`, such as one of
	 * periods.
	 */
	actions?: ReactNode;
	/**
	 * Size of the title.
	 * @default "md"
	 */
	size?: "sm" | "md";
	/**
	 * Bottom line in `border-secondary`.
	 * @default true
	 */
	divider?: boolean;
	/** What goes under the title, such as some `Tabs` or a search. */
	children?: ReactNode;
	/**
	 * Tabs under the title, such as some `Tabs` with `variant="button-border"` (the ones in the Figma, `Section
	 * header`, `1214:38`). On narrow screens they go below the actions.
	 */
	tabs?: ReactNode;
	/**
	 * Search on the right, such as an `Input` with the magnifying glass and the shortcut. In a narrow place, at full
	 * width under the title.
	 */
	search?: ReactNode;
	/** Menu of the section at the far right, such as a `Button` with three dots or a `Dropdown`. */
	menu?: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Cabecera de una sección dentro de una página: título, descripción, acciones y línea. */
export function SectionHeader({
	title,
	description,
	actions,
	size = "md",
	divider = true,
	children,
	tabs,
	search,
	menu,
	headingLevel = 2,
	className,
}: SectionHeaderProps) {
	const Heading = `h${headingLevel}` as "h1";
	return (
		<div className={cx("@container flex w-full flex-col gap-4 font-body", className)}>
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
				{search || actions ? (
					<div className="col-span-2 row-start-2 flex flex-wrap items-center gap-3 @md:col-span-1 @md:col-start-2 @md:row-start-1">
						{search ? (
							<div className="w-60 max-w-full @max-md:w-full @xl:w-80">{search}</div>
						) : null}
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
