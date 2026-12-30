import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Link } from "../internal/link.js";

export interface LinkCardProps {
	/** Where the whole card goes. */
	href: string;
	/** `_blank` opens the link in another tab, and a screen reader says so. */
	target?: string;
	/** The name, on the first line of the link. */
	title: ReactNode;
	/** A supporting line under the title, in `text-tertiary`. It is part of the accessible name of the link. */
	description?: ReactNode;
	/**
	 * A sample above the text, at full width. It goes outside the link, inert and hidden from screen readers: it can
	 * contain drawn buttons or links without them getting focus or clicks.
	 */
	preview?: ReactNode;
	/**
	 * The root element: `li` if the card is an item of a list.
	 * @default "div"
	 */
	as?: "div" | "li";
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const CARD =
	"group relative flex flex-col overflow-hidden rounded-xl border border-secondary text-primary transition-shadow duration-100 has-[a:hover]:border-primary has-[a:hover]:shadow-sm has-[a:focus-visible]:shadow-focus-ring";
// The link stretches its ::after over the whole card: this way pressing anywhere, also over the sample, opens it
const LINK =
	"flex flex-1 flex-col gap-0.5 p-4 text-primary no-underline outline-none after:absolute after:inset-0 after:content-['']";

/**
 * Card whose link covers its whole surface. The sample at the top is not interactive and stays out of the link (valid
 * HTML, with nothing interactive inside a link); the focus and the mouse mark the whole card.
 */
export function LinkCard({
	href,
	target,
	title,
	description,
	preview,
	as: Root = "div",
	className,
}: LinkCardProps) {
	return (
		<Root className={cx(CARD, className)}>
			{preview ? (
				<div aria-hidden="true" inert className="pointer-events-none">
					{preview}
				</div>
			) : null}
			<Link href={href} target={target} className={LINK}>
				<span className="text-md font-semibold group-hover:underline">{title}</span>
				{description ? <span className="text-sm text-tertiary">{description}</span> : null}
			</Link>
		</Root>
	);
}
