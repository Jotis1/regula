// The variables of `brandCss` as a `style` attribute. The site's CSP admits no `<style>` written on the fly, and an
// attribute also keeps the color inside the sample.
import { brandCss } from "@jotis-me/tokens/brand";

export type Mode = "light" | "dark";

export interface Brand {
	color: string;
	/** The color of the buttons: the brand's, or a darker one if white text cannot be read on it. */
	solid: string;
	/** The `--brand-*` variables, for the `style` of an element with its theme class. */
	style: Record<string, string>;
}

export function brandOf(color: string): Brand {
	const style = Object.fromEntries(
		[...brandCss(color).matchAll(/(--[\w-]+): ([^;]+);/g)].map(([, name, value]) => [name, value]),
	);
	return { color, solid: style["--brand-600"] ?? color, style };
}
