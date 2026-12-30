import type { CSSProperties } from "react";
import {
	type AppIconHue,
	type AppIconShape,
	type AppIconVariant,
	type AppName,
	appIcon,
	apps,
} from "../app-icon/index.js";

export type { AppIconHue, AppIconShape, AppIconVariant, AppName };

/** Apps de la suite con su nombre, letras y tono. */
export const appIcons = apps;

export interface AppIconProps {
	/** App de la suite. Para una nueva, `letters` + `hue`. */
	app?: AppName;
	/** Dos letras: mayúscula + minúscula. */
	letters?: string;
	/** Tono de la paleta para una app nueva. Nunca rojo, amarillo ni grises. */
	hue?: AppIconHue;
	/**
	 * Colours of the tile. Without it, `default`, or `solid` under 20 px.
	 * - `default`: a very dark tile with the letters in light tones of the app's hue.
	 * - `solid`: a tile of the app's hue with white letters. It has no tilde. The clearest one at a tiny size.
	 * - `light`: a pale tile of the app's hue with dark letters and a thin border.
	 * - `mono`: a black tile with white and grey letters, without the app's hue.
	 */
	variant?: AppIconVariant;
	/** Lado en px. Por defecto, 48. La virgulilla solo se dibuja desde 32px. */
	size?: number;
	/** `square` para el icono maskable de PWA. */
	shape?: AppIconShape;
	/** Fuerza o quita la virgulilla. */
	tilde?: boolean;
	/** Nombre accesible. Por defecto, el de la app. Vacío si su nombre ya está escrito al lado: el icono queda como adorno. */
	label?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** Inline styles, merged with the component's own. */
	style?: CSSProperties;
}

/** Icono de una app de la suite: baldosa con dos letras en curvas y la virgulilla, en el tono de la app. */
export function AppIcon({ size = 48, className, style, ...options }: AppIconProps) {
	const { label, parts } = appIcon({ ...options, size });
	return (
		// biome-ignore lint/a11y/noSvgWithoutTitle: it has its name in `aria-label`, or none when it is an ornament
		<svg
			width={size}
			height={size}
			viewBox="0 0 128 128"
			{...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
			className={className}
			style={style}
		>
			{parts.map((p, i) => (
				<path
					// biome-ignore lint/suspicious/noArrayIndexKey: las piezas tienen un orden fijo
					key={i}
					d={p.d}
					fill={p.fill}
					stroke={p.stroke}
					strokeWidth={p.strokeWidth}
					strokeLinecap={p.strokeLinecap}
					vectorEffect={p.vectorEffect}
				/>
			))}
		</svg>
	);
}
