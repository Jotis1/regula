import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { Bold01 } from "@untitledui/icons";
import { describe, expect, it, vi } from "vitest";
import { ButtonGroup, type ButtonGroupProps, ToggleButton } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const items = [
	{ value: "bold", label: "Negrita" },
	{ value: "italic", label: "Cursiva" },
	{ value: "underline", label: "Subrayado" },
];
const pressed = () =>
	screen
		.getAllByRole("button")
		.filter((b) => b.getAttribute("aria-pressed") === "true")
		.map((b) => b.textContent);

describe("ToggleButton", () => {
	it("goes on and off, and its name does not change", async () => {
		const onChange = vi.fn();
		render(<ToggleButton iconOnly={Bold01} label="Negrita" onChange={onChange} />);
		const button = screen.getByRole("button", { name: "Negrita" });
		expect(button.getAttribute("aria-pressed")).toBe("false");
		await userEvent.click(button);
		expect(screen.getByRole("button", { name: "Negrita", pressed: true })).toBe(button);
		await userEvent.click(button);
		expect(button.getAttribute("aria-pressed")).toBe("false");
		expect(onChange.mock.calls).toEqual([[true], [false]]);
	});

	it("with fill, the icon takes the colour and the grey background goes away", () => {
		const { rerender } = render(
			<ToggleButton iconOnly={Bold01} label="Me gusta" fill="red" defaultSelected />,
		);
		const button = screen.getByRole("button", { name: "Me gusta", pressed: true });
		expect(button.className).toContain("aria-pressed:[&_svg]:text-fg-error-primary");
		expect(button.className).not.toContain("aria-pressed:bg-secondary_hover");
		// An icon alone loses its box; with a counter it keeps it
		expect(button.className).toContain("bg-transparent");
		rerender(
			<ToggleButton iconLeading={Bold01} label="Me gusta" fill="red">
				128
			</ToggleButton>,
		);
		expect(screen.getByRole("button").className).not.toContain("bg-transparent");
	});

	it("the icon moves only when someone turns it on", async () => {
		const animate = vi.fn();
		SVGElement.prototype.animate = animate;
		render(
			<>
				<ToggleButton iconOnly={Bold01} label="Me gusta" fill="red" defaultSelected />
				<ToggleButton iconOnly={Bold01} label="Negrita" />
			</>,
		);
		expect(animate).not.toHaveBeenCalled();
		const like = screen.getByRole("button", { name: "Me gusta" });
		await userEvent.click(like);
		expect(animate).not.toHaveBeenCalled();
		await userEvent.click(like);
		expect(animate).toHaveBeenCalledTimes(1);
		await userEvent.click(screen.getByRole("button", { name: "Negrita" }));
		expect(animate).toHaveBeenCalledTimes(1);
	});

	it("with selected, the parent decides; disabled, it does nothing", async () => {
		const onChange = vi.fn();
		const { rerender } = render(
			<ToggleButton selected={false} onChange={onChange}>
				Fijar
			</ToggleButton>,
		);
		await userEvent.click(screen.getByRole("button"));
		expect(onChange).toHaveBeenCalledWith(true);
		expect(pressed()).toEqual([]);
		rerender(
			<ToggleButton selected={false} onChange={onChange} disabled>
				Fijar
			</ToggleButton>,
		);
		await userEvent.click(screen.getByRole("button"));
		expect(onChange).toHaveBeenCalledTimes(1);
	});

	it("is accessible in both themes", async () => {
		await expectAccessibleInThemes(<ToggleButton defaultSelected>Fijar</ToggleButton>);
	});
});

describe("ButtonGroup", () => {
	it("with several options, each goes on and off by itself, in the order of items", async () => {
		const onChange = vi.fn();
		render(<ButtonGroup selection="multiple" aria-label="Formato" items={items} onChange={onChange} />);
		await userEvent.click(screen.getByRole("button", { name: "Cursiva" }));
		await userEvent.click(screen.getByRole("button", { name: "Negrita" }));
		expect(pressed()).toEqual(["Negrita", "Cursiva"]);
		expect(onChange).toHaveBeenLastCalledWith(["bold", "italic"]);
		await userEvent.click(screen.getByRole("button", { name: "Cursiva" }));
		expect(onChange).toHaveBeenLastCalledWith(["bold"]);
	});

	it("without selection, choosing one leaves the one before", async () => {
		const onChange = vi.fn();
		render(<ButtonGroup aria-label="Formato" items={items} defaultValue="bold" onChange={onChange} />);
		await userEvent.click(screen.getByRole("button", { name: "Cursiva" }));
		expect(pressed()).toEqual(["Cursiva"]);
		expect(onChange).toHaveBeenCalledWith("italic");
	});

	it("does not let the two ways be mixed", () => {
		// @ts-expect-error: with several, the value is a list
		const mixed: ButtonGroupProps = { items, selection: "multiple", value: "bold" };
		expect(mixed).toBeTruthy();
	});
});
