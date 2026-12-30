import { ChevronRight } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { FOLD_DETAILS, FOLD_DETAILS_INNER } from "../internal/motion.js";

export type DisclosureSize = "sm" | "md";

export interface DisclosureProps {
	/** The title, always visible: it is what you press to open and close. */
	title: ReactNode;
	/** What goes on the right of the title: a counter, a `Badge`. */
	aside?: ReactNode;
	/** Starts open. */
	defaultOpen?: boolean;
	/**
	 * Height of the header: `sm` 40px and `md` 48px.
	 * @default "md"
	 */
	size?: DisclosureSize;
	/**
	 * Bottom line.
	 * @default true
	 */
	divider?: boolean;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** The content shown on opening. */
	children?: ReactNode;
}

const HEADER: Record<DisclosureSize, string> = {
	sm: "min-h-10",
	md: "min-h-12",
};

/**
 * Bloque plegable con contenido libre y denso (controles, listas, propiedades): un `<details>` con su `<summary>`, que
 * se abre y se cierra sin JavaScript y se pinta en el servidor. Para una lista de preguntas con respuestas de texto,
 * `Accordion`.
 */
export function Disclosure({
	title,
	aside,
	defaultOpen,
	size = "md",
	divider = true,
	className,
	children,
}: DisclosureProps) {
	return (
		<details
			open={defaultOpen}
			className={cx(
				"group/disclosure font-body",
				FOLD_DETAILS,
				divider && "border-b border-secondary",
				className,
			)}
		>
			<summary
				className={cx(
					"flex cursor-pointer list-none items-center gap-2 rounded-md text-sm font-semibold text-primary [&::-webkit-details-marker]:hidden",
					"focus-visible:shadow-focus-ring focus-visible:outline-none",
					HEADER[size],
				)}
			>
				<ChevronRight
					size={16}
					aria-hidden="true"
					className="shrink-0 text-fg-quaternary transition-transform duration-100 group-open/disclosure:rotate-90 motion-reduce:transition-none"
				/>
				<span className="min-w-0 grow">{title}</span>
				{aside ? <span className="ml-auto flex shrink-0 items-center">{aside}</span> : null}
			</summary>
			<div className={FOLD_DETAILS_INNER}>
				<div className="pb-4 pl-6 text-sm text-tertiary">{children}</div>
			</div>
		</details>
	);
}
