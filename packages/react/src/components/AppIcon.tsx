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

/** Apps of the suite with their name, letters and hue. */
export const appIcons = apps;

export interface AppIconProps {
	/** App of the suite. For a new one, `letters` + `hue`. */
	app?: AppName;
	/** Two letters: uppercase + lowercase. */
	letters?: string;
	/** Hue of the palette for a new app. Never red, yellow or greys. */
	hue?: AppIconHue;
	/**
	 * Colours of the tile. Without it, `default`, or `solid` under 20 px.
	 * - `default`: a very dark tile with the letters in light tones of the app's hue.
	 * - `solid`: a tile of the app's hue with white letters. It has no tilde. The clearest one at a tiny size.
	 * - `light`: a pale tile of the app's hue with dark letters and a thin border.
	 * - `mono`: a black tile with white and grey letters, without the app's hue.
	 */
	variant?: AppIconVariant;
	/** Side in px. By default, 48. The tilde is only drawn from 32px. */
	size?: number;
	/** `square` for the maskable icon of a PWA. */
	shape?: AppIconShape;
	/** Forces or removes the tilde. */
	tilde?: boolean;
	/**
	 * Accessible name. By default, the app's. Empty if its name is already written next to it: the icon is then
	 * decorative.
	 */
	label?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** Inline styles, merged with the component's own. */
	style?: CSSProperties;
}

/** Icon of an app of the suite: a tile with two letters as curves and the tilde, in the hue of the app. */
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
					// biome-ignore lint/suspicious/noArrayIndexKey: the pieces have a fixed order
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
