"use client";

import { useCopy } from "../hooks/use-copy.js";
import { cx } from "../internal/cx.js";
import { useMessages } from "./RegulaMessages.js";

export type TokenSwatchVariant = "row" | "card";

export interface TokenSwatchProps {
	/** The name of the token ("text-primary"). */
	name: string;
	/** Light value, as a six-digit hexadecimal with its hash sign. */
	light: string;
	/** Dark value, as a six-digit hexadecimal with its hash sign. */
	dark: string;
	/** What the token is for. */
	usage?: string;
	/** The Tailwind utility that is copied when it is pressed ("text-primary"). Without it there is no button. */
	utility?: string;
	/**
	 * How its parts are laid out.
	 * - `row`: in one line, for a cell of `Table`.
	 * - `card`: the name, the samples, the utility and the use one under another, in a card.
	 * @default "row"
	 */
	variant?: TokenSwatchVariant;
	/** Called after the utility is copied, with what was copied and whether the clipboard accepted it. */
	onCopy?: (utility: string, ok: boolean) => void;
	/** Accessible names of the two samples. By default, "Tema claro" and "Tema oscuro". */
	labels?: { light?: string; dark?: string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Filo de cada muestra: el `border-primary` de SU tema (packages/tokens/src/tokens.json), no el de la página, para que se
// distinga de su propio color y de cualquier fondo. Un test los compara con los tokens.
const EDGE = {
	// color-fijo: el filo es el border-primary claro, valor del token, sea cual sea el tema de la página
	light: "#d4d4d8",
	// color-fijo: el filo es el border-primary oscuro, valor del token, sea cual sea el tema de la página
	dark: "#3f3f46",
} as const;

const SIZE: Record<TokenSwatchVariant, string> = { row: "size-5", card: "size-6" };

/**
 * Un token de color con sus dos valores a la vez, cada uno con su muestra y su hexadecimal, y su utilidad lista para
 * copiar. Las muestras llevan sus colores y su filo en línea: se ven igual en una página clara que en una oscura.
 * Monta un `CopyTooltip` en la página para que la copia avise.
 */
export function TokenSwatch({
	name,
	light,
	dark,
	usage,
	utility,
	variant = "row",
	onCopy,
	labels,
	className,
}: TokenSwatchProps) {
	const m = useMessages();
	const copy = useCopy();
	const t = { light: m.themeLight, dark: m.themeDark, ...labels };
	const card = variant === "card";

	const swatch = (theme: "light" | "dark", value: string, label: string) => (
		<span className="inline-flex items-center gap-2" data-theme-swatch={theme}>
			<span
				aria-hidden="true"
				className={cx("shrink-0 rounded-md", SIZE[variant])}
				style={{ backgroundColor: value, boxShadow: `inset 0 0 0 1px ${EDGE[theme]}` }}
			/>
			<span className="font-mono text-xs text-tertiary">
				<span className="sr-only">{label}: </span>
				{value}
			</span>
		</span>
	);

	return (
		<div
			data-layout={variant}
			className={cx(
				card
					? "flex flex-col items-start gap-3 rounded-xl border border-secondary bg-primary p-4"
					: "flex flex-wrap items-center gap-x-4 gap-y-2",
				className,
			)}
		>
			<span className="text-sm font-semibold text-primary">{name}</span>
			<div className={cx("flex items-center gap-4", card && "flex-wrap")}>
				{swatch("light", light, t.light)}
				{swatch("dark", dark, t.dark)}
			</div>
			{utility ? (
				<button
					type="button"
					onClick={(event) => {
						const target = event.currentTarget;
						void copy(utility, target).then((ok) => onCopy?.(utility, ok));
					}}
					className="rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-xs text-secondary outline-none hover:bg-secondary_hover focus-visible:shadow-focus-ring"
				>
					{utility}
				</button>
			) : null}
			{usage ? <p className="text-sm text-tertiary">{usage}</p> : null}
		</div>
	);
}
