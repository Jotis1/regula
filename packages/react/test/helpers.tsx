import { type RenderResult, render } from "@testing-library/react";
import axe from "axe-core";
import type { ReactElement } from "react";
import { expect } from "vitest";

/** Renders the component twice, in light and inside `.dark-mode`, and returns both containers. */
export function renderInThemes(ui: ReactElement): RenderResult & { light: HTMLElement; dark: HTMLElement } {
	const result = render(
		<>
			<div data-theme-root="light">{ui}</div>
			<div data-theme-root="dark" className="dark-mode">
				{ui}
			</div>
		</>,
	);
	const light = result.container.querySelector<HTMLElement>('[data-theme-root="light"]') as HTMLElement;
	const dark = result.container.querySelector<HTMLElement>('[data-theme-root="dark"]') as HTMLElement;
	return { ...result, light, dark };
}

/** Serious or critical axe violations. The contrast is measured in Playwright: jsdom has no real CSS. */
export async function axeViolations(node: Element) {
	const result = await axe.run(node, {
		rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
		resultTypes: ["violations"],
	});
	return result.violations
		.filter((v) => v.impact === "serious" || v.impact === "critical")
		.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

/** Renders in both themes and requires zero serious or critical violations in each one. */
export async function expectAccessibleInThemes(ui: ReactElement) {
	const { light, dark } = renderInThemes(ui);
	expect(await axeViolations(light), "tema claro").toEqual([]);
	expect(await axeViolations(dark), "tema oscuro").toEqual([]);
	return { light, dark };
}

/** ARIA references (`aria-labelledby`, `aria-describedby`, `aria-controls`) to an id that is not in `root`. */
export function danglingAriaRefs(root: ParentNode): string[] {
	const out: string[] = [];
	for (const el of root.querySelectorAll("[aria-labelledby],[aria-describedby],[aria-controls]")) {
		for (const attr of ["aria-labelledby", "aria-describedby", "aria-controls"]) {
			for (const ref of (el.getAttribute(attr) ?? "").split(/\s+/).filter(Boolean)) {
				if (!root.querySelector(`[id="${ref}"]`))
					out.push(`${el.tagName.toLowerCase()} ${attr} → ${ref}`);
			}
		}
	}
	return out;
}

/** Renders on the server and returns the broken ARIA references of the resulting HTML (without hydrating). */
export function danglingAriaRefsOnServer(html: string): string[] {
	const host = document.createElement("div");
	host.innerHTML = html;
	return danglingAriaRefs(host);
}
