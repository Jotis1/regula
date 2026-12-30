import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";

export type KbdVariant = "menu" | "field";

export interface KbdProps {
	/**
	 * Where the shortcut goes.
	 * - `menu`: at the end of an option of a menu. Small text with a thin border and no background.
	 * - `field`: inside a search field or button, such as "Ctrl K". Taller, on grey and in a monospaced font.
	 * @default "menu"
	 */
	variant?: KbdVariant;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** The key or keys, as text. */
	children: ReactNode;
}

const BASE =
	"rounded-sm text-xs font-medium text-quaternary shadow-[inset_0_0_0_1px_var(--border-secondary)]";

const VARIANT: Record<KbdVariant, string> = {
	menu: "px-1 font-body",
	field: "inline-flex h-[22px] items-center bg-secondary px-1.5 font-mono",
};

/**
 * Tecla o atajo de teclado. Solo se muestra: no registra nada. Dropdown y CommandMenu lo usan con `menu` para los
 * atajos de sus opciones.
 */
export function Kbd({ variant = "menu", className, children }: KbdProps) {
	return <kbd className={cx(BASE, VARIANT[variant], className)}>{children}</kbd>;
}
