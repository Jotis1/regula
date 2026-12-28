import { Check, XClose } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { es } from "../messages/es.js";
import { Badge } from "./Badge.js";
import { TransparencyGrid, type TransparencyGridSize } from "./TransparencyGrid.js";

/** What the example says: do it, avoid it, or one of the pair «instead of» and «better». */
export type ExampleCardVerdict = "do" | "dont" | "instead" | "better";

export interface ExampleCardProps {
	/** El veredicto, como palabra e icono: «Esto sí», «Esto no», «En lugar de» o «Mejor». */
	verdict: ExampleCardVerdict;
	/** El texto que explica el ejemplo, junto al veredicto. */
	caption: ReactNode;
	/** El espécimen: lo que se enseña sobre el damero. Es interactivo salvo que le pongas `inert`. */
	children?: ReactNode;
	/**
	 * Alto mínimo del espécimen, en px.
	 * @default 168
	 */
	minHeight?: number;
	/**
	 * Tamaño del damero (`sm` o `md`), o `false` para un fondo liso.
	 * @default "sm"
	 */
	grid?: TransparencyGridSize | false;
	/** La palabra de cada veredicto, para sustituirla. */
	labels?: Partial<Record<ExampleCardVerdict, string>>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const GOOD = new Set<ExampleCardVerdict>(["do", "better"]);

const SPECIMEN = "flex flex-1 items-center justify-center p-6";

/**
 * Tarjeta de ejemplo para enseñar un uso bueno o malo: el espécimen sobre el damero de transparencia y, debajo, un
 * veredicto con palabra e icono (nunca solo el color) y su texto. Es una `<figure>` con su `<figcaption>` y se pinta
 * en el servidor.
 */
export function ExampleCard({
	verdict,
	caption,
	children,
	minHeight = 168,
	grid = "sm",
	labels,
	className,
}: ExampleCardProps) {
	const good = GOOD.has(verdict);
	const words: Record<ExampleCardVerdict, string> = {
		do: es.exampleDo,
		dont: es.exampleDont,
		instead: es.exampleInstead,
		better: es.exampleBetter,
		...labels,
	};
	return (
		<figure
			className={cx(
				"m-0 flex flex-col overflow-hidden rounded-xl border border-secondary bg-primary font-body",
				className,
			)}
		>
			{grid ? (
				<TransparencyGrid size={grid} className={SPECIMEN} style={{ minHeight }}>
					{children}
				</TransparencyGrid>
			) : (
				<div className={cx(SPECIMEN, "bg-primary")} style={{ minHeight }}>
					{children}
				</div>
			)}
			<figcaption className="flex items-start gap-3 border-t border-secondary px-4 py-3 text-sm text-tertiary">
				<Badge color={good ? "success" : "error"} icon={good ? Check : XClose} className="shrink-0">
					{words[verdict]}
				</Badge>
				<span className="min-w-0 wrap-anywhere">{caption}</span>
			</figcaption>
		</figure>
	);
}
