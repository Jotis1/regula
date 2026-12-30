import { cleanup } from "@testing-library/react";
import { afterEach, expect } from "vitest";

// React test environment: turns act() on outside Testing Library's render() too (e.g. when hydrating)
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => cleanup());

// The «HTML de antes» of the variant tests (change adopt-untitled-ui-icons): the icons went from our own to the ones
// of `@untitledui/icons`, which draw differently, so the HTML is compared with each SVG reduced to `<svg/>`. The
// rest (classes, attributes, structure) is as strict as before.
const withoutSvg = (html: string) => html.replace(/<svg\b[\s\S]*?<\/svg>/g, "<svg/>");

expect.extend({
	toMatchBefore(received: string, expected: string | undefined = "") {
		const a = withoutSvg(received);
		const b = withoutSvg(expected);
		return {
			pass: a === b,
			message: () => `el HTML no es el de antes (sin contar los SVG)\n${this.utils.diff(b, a) ?? ""}`,
		};
	},
});

declare module "vitest" {
	interface Assertion<R, T> {
		/** The same as the HTML saved before, leaving out the drawing of the icons. */
		toMatchBefore(expected: string | undefined): R extends void | Promise<void> ? R : never;
	}
}
