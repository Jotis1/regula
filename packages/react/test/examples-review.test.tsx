// What the review of the interactive examples found in the components.
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AvatarGroup, BackgroundPattern, CardHeader, MetricCard, SidebarNav } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

describe("MetricCard: goodWhen", () => {
	const html = (props: Partial<Parameters<typeof MetricCard>[0]>) =>
		render(<MetricCard label="Gasto" value="940 €" change="8%" {...props} />).container.innerHTML;

	it.each([
		["down", undefined, "error"],
		["up", undefined, "success"],
		["down", "down", "success"],
		["up", "down", "error"],
	] as const)("trend %s with goodWhen %s is %s", (trend, goodWhen, color) => {
		const other = color === "error" ? "success" : "error";
		for (const props of [{}, { chart: [3, 2, 1] }, { icon: "Zap" as never, changeBadge: true }]) {
			const out = html({ trend, goodWhen, ...props });
			expect(out).toContain(color);
			expect(out).not.toContain(other);
			expect(out).toContain(trend === "down" ? "Baja" : "Sube");
		}
	});

	it("what stays the same is gray in both", () => {
		expect(html({ trend: "flat", goodWhen: "down" })).not.toMatch(/success|error/);
	});

	it("is accessible in both themes", async () => {
		await expectAccessibleInThemes(
			<MetricCard label="Gasto" value="940 €" change="8%" trend="down" goodWhen="down" />,
		);
	});
});

describe("onMenu paints the button", () => {
	it.each([
		["CardHeader", (p: object) => <CardHeader title="Suscripciones" {...p} />],
		["MetricCard", (p: object) => <MetricCard label="Gasto" value="1 €" {...p} />],
	])("%s", async (_, card) => {
		const onMenu = vi.fn();
		const { rerender } = render(card({ onMenu }));
		await userEvent.click(screen.getByRole("button", { name: "Más opciones" }));
		expect(onMenu).toHaveBeenCalledOnce();
		rerender(card({ onMenu, menu: false }));
		expect(screen.queryByRole("button")).toBeNull();
		rerender(card({ onMenu, menu: <button type="button">Mío</button> }));
		expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual(["Mío"]);
	});
});

describe("AvatarGroup", () => {
	it("overlaps 8px when there are only photos, which have no letters to cover", () => {
		const group = (item: object) =>
			render(<AvatarGroup items={[item, item, { initials: "+3" }]} />).container.firstElementChild;
		expect(group({ src: "/a.webp", alt: "Ada" })?.className).toContain("-ml-2");
		expect(group({ initials: "AD" })?.className).toContain("-ml-0.5");
	});
});

describe("BackgroundPattern", () => {
	it.each([
		["grid", [80, 96, 128]],
		["grid-check", [80, 96, 128]],
		["grid-dot", [24, 32, 40]],
		["tech-grid", [8 * 24, 12 * 24, 16 * 24]],
	] as const)("%s has three sizes", (pattern, sizes) => {
		const cells = (["sm", "md", "lg"] as const).map((size) =>
			Number(
				render(<BackgroundPattern pattern={pattern} size={size} />)
					.container.querySelector("pattern")
					?.getAttribute("width"),
			),
		);
		expect(cells).toEqual(sizes);
	});
});

describe("a line does not touch the rounded corners of the box at its side", () => {
	const LINE = /shadow-\[inset_(0_1px|1px_0)_0/;

	it("the footer of MetricCard has a line, except under the box of `header`", () => {
		const footerOf = (chartVariant: "line" | "header") =>
			render(
				<MetricCard
					label="Gasto"
					value="10 €"
					chart={[1, 2]}
					chartVariant={chartVariant}
					footer={<p>{chartVariant}</p>}
				/>,
			).getByText(chartVariant).parentElement?.className;
		expect(footerOf("line")).toMatch(LINE);
		expect(footerOf("header")).not.toMatch(LINE);
	});

	it("the second panel of SidebarNav has a line, except next to `slim`", () => {
		const panelOf = (type: "dual-tier" | "slim") => {
			const label = `Panel ${type}`;
			const items = [{ label, defaultOpen: true, children: [{ label: "Resumen", href: "#" }] }];
			return render(<SidebarNav variant={type} items={items} />).getByRole("group", { name: label })
				.className;
		};
		expect(panelOf("dual-tier")).toMatch(LINE);
		expect(panelOf("slim")).not.toMatch(LINE);
	});
});
