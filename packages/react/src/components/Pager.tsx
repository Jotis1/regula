import { ArrowLeft, ArrowRight } from "@untitledui/icons";
import { cx } from "../internal/cx.js";
import { Link } from "../internal/link.js";
import { Named } from "../internal/said.js";
import { said, say } from "../internal/say.js";

/** The page on one side. */
export interface PagerLink {
	/** Where the link goes. */
	href: string;
	/** The name of the page it goes to. */
	label: string;
}

/** The texts that the component brings, to replace or translate them. */
export interface PagerLabels {
	/** Above the title of the page before. @default "Anterior" */
	previous: string;
	/** Above the title of the page after. @default "Siguiente" */
	next: string;
}

export interface PagerProps {
	/** The previous page. */
	previous?: PagerLink;
	/** The next page. */
	next?: PagerLink;
	/** Texts the component brings, to replace them. */
	labels?: Partial<PagerLabels>;
	/**
	 * Name of the navigation for screen readers.
	 * @default "Anterior y siguiente"
	 */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const LINK =
	"flex flex-1 flex-col gap-0.5 rounded-xl p-4 text-primary no-underline shadow-[inset_0_0_0_1px_var(--border-secondary)] hover:bg-primary_hover focus-visible:shadow-focus-ring focus-visible:outline-none md:basis-60";
const DIRECTION = "flex items-center gap-1.5 text-xs text-tertiary";

/**
 * Previous and next at the end of a page: one card per direction, with the arrow towards where it leads and the name of
 * the page. Without either of the two it paints nothing. Pass it a `className` to separate it from the content.
 */
export function Pager({ previous, next, labels, className, ...rest }: PagerProps) {
	if (!previous && !next) return null;
	return (
		<Named
			as="nav"
			aria-label={rest["aria-label"] ?? say("prevNext")}
			className={cx("flex flex-col gap-3 md:flex-row md:flex-wrap md:gap-4", className)}
		>
			{previous ? (
				<Link href={previous.href} rel="prev" className={LINK}>
					<span className={DIRECTION}>
						<ArrowLeft size={16} className="text-fg-quaternary" />
						{said(labels?.previous ?? say("previous"))}
					</span>
					<span className="text-md font-semibold wrap-anywhere">{previous.label}</span>
				</Link>
			) : null}
			{next ? (
				<Link href={next.href} rel="next" className={cx(LINK, "items-end text-right")}>
					<span className={DIRECTION}>
						{said(labels?.next ?? say("next"))}
						<ArrowRight size={16} className="text-fg-quaternary" />
					</span>
					<span className="text-md font-semibold wrap-anywhere">{next.label}</span>
				</Link>
			) : null}
		</Named>
	);
}
