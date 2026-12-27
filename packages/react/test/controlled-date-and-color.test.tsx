// DatePicker, ColorPicker and ColorPickerDropdown when the app rules, and the color in a form.
import { act, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { ColorPicker, ColorPickerDropdown, DatePicker, type DateRange } from "../src/index.js";

const button = (name: string | RegExp) => screen.getByRole<HTMLButtonElement>("button", { name });
const sent = () => new FormData(screen.getByRole("form") as HTMLFormElement).get("campo");
const reset = () => act(() => (screen.getByRole("form") as HTMLFormElement).reset());

/** Keeps what the picker tells, and puts `to` from outside. */
function Dates({ to, told, ...rest }: { to: DateRange; told?: (v: DateRange) => void; range?: boolean }) {
	const [value, setValue] = useState<DateRange>(to);
	return (
		<>
			<DatePicker
				{...rest}
				label="Fecha"
				name="campo"
				// Another object and other dates each time, as many apps do
				value={{ ...value, start: value.start && new Date(value.start) }}
				onApply={(next) => {
					setValue(next);
					told?.(next);
				}}
			/>
			<button type="button" onClick={() => setValue({ start: null, end: null })}>
				Vaciar
			</button>
			<button type="button" onClick={() => setValue({ start: new Date(2027, 0, 2) })}>
				Dos de enero
			</button>
		</>
	);
}

describe("DatePicker with value", () => {
	it("shows and sends what the app says", async () => {
		const told = vi.fn();
		render(
			<form aria-label="Alta">
				<Dates to={{ start: new Date(2026, 9, 15) }} told={told} />
			</form>,
		);
		const field = screen.getByRole<HTMLInputElement>("textbox", { name: "Fecha" });
		expect([field.value, sent()]).toEqual(["15/10/2026", "2026-10-15"]);
		await userEvent.click(button("Dos de enero"));
		expect([field.value, sent()]).toEqual(["02/01/2027", "2027-01-02"]);
		await userEvent.click(button("Vaciar"));
		expect([field.value, sent()]).toEqual(["", ""]);
		expect(told).not.toHaveBeenCalled();
		await userEvent.type(field, "03022027{Enter}");
		expect(told).toHaveBeenCalledExactlyOnceWith({ start: new Date(2027, 1, 3) });
		expect(sent()).toBe("2027-02-03");
	});

	it("keeps a wrong text while the app gives back the empty date it was told", async () => {
		const told = vi.fn();
		render(<Dates to={{ start: new Date(2026, 9, 15) }} told={told} />);
		const field = screen.getByRole<HTMLInputElement>("textbox", { name: "Fecha" });
		await userEvent.clear(field);
		await userEvent.type(field, "31022026");
		await userEvent.tab();
		expect(told).toHaveBeenCalledExactlyOnceWith({ start: null });
		expect(field.value).toBe("31/02/2026");
		expect(screen.getByText("Esa fecha no existe.")).toBeTruthy();
		await userEvent.click(button("Dos de enero"));
		expect(field.value).toBe("02/01/2027");
		expect(screen.queryByText("Esa fecha no existe.")).toBeNull();
	});

	it("does not move if the app does not take the date", async () => {
		render(<DatePicker label="Fecha" value={{ start: new Date(2026, 9, 15) }} />);
		const field = screen.getByRole<HTMLInputElement>("textbox", { name: "Fecha" });
		await userEvent.clear(field);
		await userEvent.type(field, "01/01/2026{Enter}");
		expect(field.value).toBe("15/10/2026");
	});

	it("takes the time from the date, and a date that is not one is empty", () => {
		const { rerender } = render(<DatePicker time value={{ start: new Date(2026, 9, 15, 10, 30) }} />);
		const field = () => screen.getByRole<HTMLInputElement>("textbox").value;
		expect(field()).toBe("15/10/2026, 10:30");
		rerender(<DatePicker time value={{ start: new Date("") }} />);
		expect(field()).toBe("");
	});

	it("takes the time only if it is in times", () => {
		const { rerender } = render(
			<DatePicker times={["10:30"]} value={{ start: new Date(2026, 9, 15, 10, 30) }} />,
		);
		const field = () => screen.getByRole<HTMLInputElement>("textbox").value;
		expect(field()).toBe("15/10/2026, 10:30");
		rerender(<DatePicker times={["10:30"]} value={{ start: new Date(2026, 9, 15) }} />);
		expect(field()).toBe("15/10/2026");
	});

	it("a range is taken away from outside, also with its panel open", async () => {
		const { rerender } = render(
			<DatePicker range open value={{ start: new Date(2026, 9, 6), end: new Date(2026, 9, 17) }} />,
		);
		const start = () => screen.getByRole<HTMLInputElement>("textbox", { name: "Inicio" }).value;
		expect(start()).toBe("06/10/2026");
		rerender(<DatePicker range open value={{ start: null, end: null }} />);
		expect(start()).toBe("");
		rerender(<DatePicker range open={false} value={{ start: null, end: null }} />);
		expect(button("Elegir fechas")).toBeTruthy();
	});

	it("ref gives the field, or the button of a range", () => {
		const ref = createRef<HTMLElement>();
		const { rerender } = render(<DatePicker ref={ref} label="Fecha" />);
		expect(ref.current).toBe(screen.getByRole("textbox", { name: "Fecha" }));
		rerender(<DatePicker key="r" range ref={ref} />);
		expect(ref.current).toBe(button("Elegir fechas"));
	});
});

function Color({ type }: { type?: "solid" }) {
	const [value, setValue] = useState("#ff0000");
	return (
		<>
			<ColorPicker type={type} value={value} onChange={setValue} />
			<button type="button" onClick={() => setValue("#0f0")}>
				Verde
			</button>
		</>
	);
}

describe("ColorPicker with value", () => {
	const hex = () => screen.getByRole<HTMLInputElement>("textbox", { name: "Hex" }).value.replace("#", "");
	const hue = () => screen.getByRole<HTMLInputElement>("slider", { name: "Tono" }).value;

	it.each([undefined, "solid"] as const)("shows what the app says, with type %s", async (type) => {
		render(<Color type={type} />);
		expect(hex()).toBe("FF0000");
		await userEvent.click(button("Verde"));
		expect([hex(), hue()]).toEqual(["00FF00", "120"]);
		// A gray has no hue in hex: the bar stays where it was
		const saturation = screen.getAllByRole<HTMLInputElement>("slider")[0] as HTMLInputElement;
		act(() => saturation.focus());
		await userEvent.keyboard("{Home}");
		for (let i = 0; i < 12; i++) await userEvent.keyboard("{Shift>}{ArrowLeft}{/Shift}");
		expect([hex(), hue()]).toEqual(["FFFFFF", "120"]);
		await userEvent.keyboard("{Shift>}{ArrowRight}{/Shift}");
		expect(hex()).toMatch(/^(..)FF\1$/);
	});

	it("does not move if the app does not take the color, and follows alpha", async () => {
		const { rerender } = render(
			<ColorPicker type="solid" value="#ff0000" alpha={0.5} swatches={["#00f"]} />,
		);
		await userEvent.click(button("#00F"));
		expect(hex()).toBe("FF0000");
		const opacity = () => screen.getByRole<HTMLInputElement>("textbox", { name: "Opacidad" }).value;
		expect(opacity()).toBe("50%");
		rerender(<ColorPicker type="solid" value="#ff0000" alpha={1} />);
		expect(opacity()).toBe("100%");
	});
});

describe("ColorPickerDropdown in a form", () => {
	it("sends the color, with the opacity only if it is not whole, and goes back on reset", async () => {
		const onChange = vi.fn();
		const field = (props: object) => (
			<form aria-label="Alta">
				<ColorPickerDropdown
					name="campo"
					pickerProps={{ swatches: ["#f00"] }}
					onChange={onChange}
					{...props}
				/>
			</form>
		);
		const { rerender } = render(field({}));
		expect(sent()).toBe("#7f56d9");
		await userEvent.click(button(/^Color/));
		await userEvent.click(button("#F00"));
		await userEvent.keyboard("{Escape}");
		expect(sent()).toBe("#ff0000");
		reset();
		expect(sent()).toBe("#7f56d9");
		expect(onChange).toHaveBeenLastCalledWith("#7f56d9", 1);
		rerender(field({ alpha: 0.5 }));
		expect(sent()).toBe("#7f56d980");
		rerender(field({ disabled: true }));
		expect(sent()).toBeNull();
		await userEvent.click(button(/^Color/));
		expect(screen.queryByRole("dialog")).toBeNull();
	});

	it("the open panel follows value", () => {
		const { rerender } = render(<ColorPickerDropdown isOpen value="#f00" />);
		const hex = () => screen.getByRole<HTMLInputElement>("textbox", { name: "Hex" }).value;
		expect(hex()).toBe("FF0000");
		rerender(<ColorPickerDropdown isOpen value="#0f0" />);
		expect(hex()).toBe("00FF00");
	});
});
