// What the site shows of the Untitled UI packages (change adopt-untitled-ui-icons): the list of line icons, of flags
// and of file types, calculated from the packages themselves in the build. It is only imported from Astro pages and
// endpoints (the server): the islands receive the names already calculated, never these modules, which load the
// 1,181 icons.
// biome-ignore lint/performance/noNamespaceImport: iterates over every export of the module
import * as flags from "@untitledui/country-flags";
// biome-ignore lint/performance/noNamespaceImport: iterates over every export of the module
import * as lineIcons from "@untitledui/icons";
import { type ComponentType, createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

type Drawable = ComponentType<Record<string, unknown>>;

/** The names of the line icons (`SearchLg`), in alphabetical order. */
export const ICON_NAMES: string[] = Object.keys(lineIcons)
	.filter((k) => /^[A-Z]/.test(k))
	.sort();

/** The codes of the flags (`es`) with the name of the country in Spanish. */
export const FLAGS: { code: string; title: string }[] = (() => {
	const names = new Intl.DisplayNames(["es"], { type: "region" });
	return Object.keys(flags)
		.filter((k) => /^Flag[A-Z]/.test(k))
		.map((k) => {
			const code = k.slice(4).toLowerCase();
			let title = code;
			try {
				title = names.of(code.toUpperCase()) ?? code;
			} catch {
				// `earth`, `bq1`, `gb2`…: without a region name, the code stays
			}
			if (code === "earth") title = "Mundo";
			return { code, title: title === code ? code : title };
		})
		.sort((a, b) => a.title.localeCompare(b.title, "es"));
})();

export { FILE_GROUP as FILE_TYPES } from "./gallery";

/** A single icon as a file SVG (with `xmlns`: as an `<img>` it does not work without it). */
export function svgOf(component: unknown, props: Record<string, unknown> = {}): string {
	return `${renderToStaticMarkup(createElement(component as Drawable, { xmlns: "http://www.w3.org/2000/svg", ...props }))}\n`;
}

export const lineIconComponent = (name: string) => (lineIcons as unknown as Record<string, unknown>)[name];
export const flagComponent = (code: string) =>
	(flags as unknown as Record<string, unknown>)[`Flag${code.charAt(0).toUpperCase()}${code.slice(1)}`];
