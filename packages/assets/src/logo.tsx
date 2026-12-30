import type { SVGProps } from "react";

/** `store`: badges of the app stores (Google Play, App Store…), filled and outlined. */
export type LogoSet = "app" | "integration" | "social" | "store";

export interface LogoProps extends Omit<SVGProps<SVGSVGElement>, "children" | "dangerouslySetInnerHTML"> {
	/**
	 * Height in px; the width follows the logo's proportions. By default, its size in the Figma (32, 20 or 24; 40 for
	 * the store badges).
	 */
	size?: number;
	/** Accessible name («GitHub»). Without it, the logo is decorative and stays hidden from screen readers. */
	title?: string;
}

const escapeText = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/**
 * Creates the component of a logo from its SVG. The generated ones in `logos.generated.tsx` call it with
 * `@__PURE__`: a bundler leaves out the logos that are not imported.
 */
export function makeLogo(width: number, height: number, viewBox: string, inner: string) {
	// biome-ignore lint/correctness/noComponentHookFactories: called once per logo when the module loads, not on render
	function Logo({ size, title, ...rest }: LogoProps) {
		const h = size ?? height;
		return (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width={(h * width) / height}
				height={h}
				viewBox={viewBox}
				fill="none"
				aria-hidden={title ? undefined : true}
				role={title ? "img" : undefined}
				focusable="false"
				{...rest}
				// biome-ignore lint/security/noDangerouslySetInnerHtml: the package's own SVG, generated from the Figma
				dangerouslySetInnerHTML={{
					__html: (title ? `<title>${escapeText(title)}</title>` : "") + inner,
				}}
			/>
		);
	}
	return Logo;
}
