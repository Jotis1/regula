import { ArrowLeft, ArrowRight } from "@untitledui/icons";
import { cx } from "../internal/cx.js";
import { Link } from "../internal/link.js";
import { es } from "../messages/es.js";

/** The page on one side. */
export interface PagerLink {
	/** Where the link goes. */
	href: string;
	/** El nombre de la página a la que lleva. */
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
	/** La página anterior. */
	previous?: PagerLink;
	/** La página siguiente. */
	next?: PagerLink;
	/** Textos que trae el componente, para sustituirlos. */
	labels?: Partial<PagerLabels>;
	/**
	 * Nombre de la navegación para lectores de pantalla.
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
 * Anterior y siguiente al final de una página: una tarjeta por dirección, con la flecha hacia donde lleva y el nombre de
 * la página. Sin ninguna de las dos no pinta nada. Pásale `className` para separarlo del contenido.
 */
export function Pager({ previous, next, labels, className, ...rest }: PagerProps) {
	if (!previous && !next) return null;
	const t = { previous: es.previous, next: es.next, ...labels };
	return (
		<nav
			aria-label={rest["aria-label"] ?? es.prevNext}
			className={cx("flex flex-col gap-3 md:flex-row md:flex-wrap md:gap-4", className)}
		>
			{previous ? (
				<Link href={previous.href} rel="prev" className={LINK}>
					<span className={DIRECTION}>
						<ArrowLeft size={16} className="text-fg-quaternary" />
						{t.previous}
					</span>
					<span className="text-md font-semibold wrap-anywhere">{previous.label}</span>
				</Link>
			) : null}
			{next ? (
				<Link href={next.href} rel="next" className={cx(LINK, "items-end text-right")}>
					<span className={DIRECTION}>
						{t.next}
						<ArrowRight size={16} className="text-fg-quaternary" />
					</span>
					<span className="text-md font-semibold wrap-anywhere">{next.label}</span>
				</Link>
			) : null}
		</nav>
	);
}
