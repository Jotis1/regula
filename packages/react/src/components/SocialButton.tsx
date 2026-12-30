import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { es } from "../messages/es.js";
import { Button } from "./Button.js";

export type SocialProvider = "google" | "facebook" | "apple" | "x" | "figma" | "dribbble";
export type SocialButtonVariant = "brand" | "color" | "gray";
export type SocialButtonSize = "md" | "lg";

interface SocialButtonBase {
	/** The network: it decides the default text and, with `variant="brand"`, the background. */
	provider: SocialProvider;
	/**
	 * The logo, from `@jotis-me/assets/logos` (the package does not import them). With `brand`, the `…LogoGray` ones
	 * come out in white (except Google and Figma, which go in colour); with `color`, the ones in colour (for Apple and
	 * X, the `…LogoGray` ones, which take the colour of the text); with `gray`, the `…LogoGray` ones.
	 */
	logo: ReactNode;
	/**
	 * Its background and its logo.
	 * - `brand`: the background of the brand, such as the blue of Facebook. Google is as in `color`.
	 * - `color`: a neutral button with a border, and the logo in its colours.
	 * - `gray`: the same neutral button, with the logo in grey. The quietest one.
	 * @default "brand"
	 */
	variant?: SocialButtonVariant;
	/**
	 * Height: `md` 40 (logo 16) - `lg` 44 (logo 20).
	 * @default "md"
	 */
	size?: SocialButtonSize;
	/** Shows a spinner in place of the logo and ignores the press meanwhile, without losing the focus. */
	loading?: boolean;
	/** Only the logo; the text is left for screen readers. */
	iconOnly?: boolean;
	/** Text in place of the default one ("Entrar con Google"); with `iconOnly`, the name for screen readers. */
	children?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

type AsButton = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
	/** Where it goes: with it, it is a link. */
	href?: undefined;
};
type AsLink = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
	/** Where it goes: with it, it is a link. */
	href: string;
};

export type SocialButtonProps = SocialButtonBase & (AsButton | AsLink);

// Fondos de marca del Figma (`Theme=Brand`), con su hover. Google va como `color`: su marca es el logo sobre blanco.
const BLACK =
	// color-fijo: negro de Apple, X y Figma (Figma `Social button`, `base/black`), también en oscuro, donde lleva un borde para no perderse en el fondo, y su hover más claro
	"bg-[#000000] dark:inset-ring dark:inset-ring-(color:--border-primary) not-disabled:not-aria-disabled:hover:bg-[#262626]";
const BRAND: Record<SocialProvider, string | undefined> = {
	google: undefined,
	// color-fijo: azul de Facebook y su hover (Figma `Social button`), el mismo en los dos temas
	facebook: "bg-[#1877F2] not-disabled:not-aria-disabled:hover:bg-[#0C63D4]",
	apple: BLACK,
	x: BLACK,
	figma: BLACK,
	// color-fijo: rosa de Dribbble y su hover (Figma `Social button`), el mismo en los dos temas
	dribbble: "bg-[#EA4C89] not-disabled:not-aria-disabled:hover:bg-[#E62872]",
};

/**
 * Botón de entrar con una red (Figma `Social button`, `1256:130788`): Google, Facebook, Apple, X, Figma y Dribbble,
 * en `md` y `lg`, con texto o solo logo, en los temas marca, color y gris. Es un `Button`: con `href`, un enlace.
 */
export function SocialButton({
	provider,
	logo,
	variant = "brand",
	size = "md",
	iconOnly,
	children,
	className,
	...rest
}: SocialButtonProps) {
	const text = children ?? es.signInWith[provider];
	const brand = variant === "brand" ? BRAND[provider] : undefined;
	const mark = (
		<span
			aria-hidden="true"
			className={cx(
				"flex shrink-0",
				size === "md" ? "[&>svg]:size-4" : "[&>svg]:size-5",
				brand ? "text-white" : variant === "gray" ? "text-fg-quaternary" : "text-fg-primary",
			)}
		>
			{logo}
		</span>
	);
	const classes = cx(
		// The spinner takes the size of the logo, so the button keeps its width
		size === "md" ? "gap-1.5 [&>svg]:size-4" : "gap-2",
		iconOnly && "p-3",
		brand,
		// El logo pone su color: el gris de los iconos del secundario no lo pisa
		!brand && "[&_svg]:text-current",
		className,
	);
	const common = { hierarchy: brand ? "primary" : "secondary", size, className: classes } as const;
	return iconOnly ? (
		<Button {...rest} {...common} iconOnly={mark} label={text} />
	) : (
		<Button {...rest} {...common} iconLeading={mark}>
			{text}
		</Button>
	);
}
