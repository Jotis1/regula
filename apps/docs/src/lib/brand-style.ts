// The tokens of `brandCss` as `style` attributes. The site's CSP admits no `<style>` written on the fly, and an attribute
// also keeps the color inside the sample.
import { brandCss } from "@jotis-me/tokens/brand";

export type Mode = "light" | "dark";

export interface Brand {
	color: string;
	/** The color of the buttons: the brand's, or a darker one if white text cannot be read on it. */
	solid: string;
	/** The tokens of each theme, for a `style`. */
	light: Record<string, string>;
	dark: Record<string, string>;
}

export function brandOf(color: string): Brand {
	const css = brandCss(color);
	const tokens = (mode: Mode): Record<string, string> => {
		const block = css.split(`.${mode}-mode.${mode}-mode {`)[1]?.split("}")[0] ?? "";
		return Object.fromEntries(
			[...block.matchAll(/(--[\w-]+): ([^;]+);/g)].map(([, name, value]) => [name, value]),
		);
	};
	const light = tokens("light");
	return { color, solid: light["--bg-brand-solid"] ?? color, light, dark: tokens("dark") };
}
