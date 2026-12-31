import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { said, say } from "../internal/say.js";

export interface SkipLinkProps {
	/**
	 * Where it goes: the `id` of the main content, with `#`.
	 * @default "#contenido"
	 */
	href?: string;
	/**
	 * Its text.
	 * @default "Saltar al contenido"
	 */
	children?: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Link that jumps over the header to the content. It shows only when it takes the focus, and needs no JavaScript. */
export function SkipLink({
	href = "#contenido",
	children = said(say("skipToContent")),
	className,
}: SkipLinkProps) {
	return (
		<a
			href={href}
			className={cx(
				"fixed -top-24 left-4 z-60 rounded-lg border border-primary bg-primary_alt px-3 py-2 font-body text-sm font-semibold text-primary no-underline shadow-lg focus:top-3 focus-visible:shadow-focus-ring focus-visible:outline-none",
				className,
			)}
		>
			{children}
		</a>
	);
}
