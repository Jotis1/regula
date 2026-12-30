import { render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { DatePicker, type DatePickerPreset, RegulaMessages } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const TODAY = new Date(2026, 9, 29);
const PRESETS: DatePickerPreset[] = [
	{ label: "Hoy", start: TODAY },
	{ label: "Este mes", start: new Date(2026, 9, 1), end: new Date(2026, 9, 31) },
	{ label: "Mes pasado", start: new Date(2026, 8, 1), end: new Date(2026, 8, 30) },
];

/** Cell of day `n` of the visible month. */
const cell = (n: number) =>
	within(screen.getByRole("grid")).getByText(String(n), {
		selector: "[role=button]:not([data-outside-month])",
	}) as HTMLElement;
/** The date boxes at the foot of the panel. */
const boxes = () =>
	within(
		screen.getByRole("button", { name: "Aplicar" }).closest(".justify-between") as HTMLElement,
	).getAllByRole<HTMLInputElement>("textbox");
const values = () => boxes().map((b) => b.value);
const field = () => screen.getByRole<HTMLInputElement>("textbox");
const opener = () => screen.getByRole("button", { name: "Elegir fecha" });
const monthButton = () => screen.getByRole("button", { name: /Mes$/ });
const yearBox = () => screen.getByRole<HTMLInputElement>("combobox", { name: "Año" });
const month = () => `${monthButton().textContent} ${yearBox().value}`;
const options = () => screen.getAllByRole("option").map((o) => o.textContent);

describe("DatePicker", () => {
	it("el campo y el botón de rango muestran el texto por defecto, el placeholder o la fecha en es-ES", () => {
		const { rerender } = render(<DatePicker />);
		expect(field().placeholder).toBe("dd/mm/aaaa");
		expect(screen.getByRole("textbox", { name: "Elegir fecha" })).toBeTruthy();
		rerender(<DatePicker key="r" range />);
		expect(screen.getByRole("button").textContent).toBe("Elegir fechas");
		rerender(<DatePicker key="p" placeholder="Fecha de cobro" />);
		expect(field().placeholder).toBe("Fecha de cobro");
		rerender(<DatePicker key="v" defaultValue={{ start: TODAY }} />);
		expect(field().value).toBe("29/10/2026");
		rerender(
			<DatePicker
				key="rv"
				range
				defaultValue={{ start: new Date(2026, 9, 6), end: new Date(2026, 9, 17) }}
			/>,
		);
		expect(screen.getByRole("button").textContent).toBe("6 oct 2026 - 17 oct 2026");
	});

	it("mes en castellano, semana desde el lunes y punto en el día de hoy", () => {
		render(<DatePicker inline today={TODAY} />);
		expect(month()).toBe("Octubre 2026");
		// The header is aria-hidden: each cell is already announced with the full day of the week
		const heads = [...document.querySelectorAll("thead th")].map((th) => th.textContent);
		expect(heads).toEqual(["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"]);
		// 1 October 2026 is a Thursday: fourth column of the first week
		const firstWeek = screen.getAllByRole("row")[0] as HTMLElement;
		const days = within(firstWeek)
			.getAllByRole("gridcell")
			.map((td) => td.querySelector("[role=button]:not([data-outside-month])")?.textContent ?? "");
		expect(days).toEqual(["", "", "", "1", "2", "3", "4"]);
		expect(cell(29).className).toContain("bg-tertiary");
		expect(cell(29).className).toContain("after:bg-fg-brand-primary");
		expect(cell(28).className).not.toContain("bg-tertiary");
	});

	it("con teclado: abre, mueve con flechas, elige con Enter y aplica", async () => {
		const onApply = vi.fn();
		render(<DatePicker defaultValue={{ start: TODAY }} today={TODAY} onApply={onApply} />);
		const trigger = opener();
		expect(trigger.getAttribute("aria-haspopup")).toBe("dialog");
		expect(trigger.getAttribute("aria-expanded")).toBe("false");
		await userEvent.tab();
		await userEvent.keyboard("{Enter}");
		expect(trigger.getAttribute("aria-expanded")).toBe("true");
		expect(screen.getByRole("dialog", { name: "Selector de fecha" })).toBeTruthy();
		// The focus starts on the chosen day
		expect(document.activeElement).toBe(cell(29));
		await userEvent.keyboard("{ArrowRight}");
		expect(document.activeElement).toBe(cell(30));
		await userEvent.keyboard("{ArrowDown}");
		expect(month()).toBe("Noviembre 2026");
		expect(document.activeElement).toBe(cell(6));
		await userEvent.keyboard("{ArrowUp}{Enter}");
		expect(values()).toEqual(["30/10/2026"]);
		// Nothing is applied until Aplicar is pressed
		expect(onApply).not.toHaveBeenCalled();
		expect(screen.getByDisplayValue("29/10/2026")).toBeTruthy();
		await userEvent.click(screen.getByRole("button", { name: "Aplicar" }));
		expect(onApply).toHaveBeenCalledWith({ start: new Date(2026, 9, 30) });
		expect(field().value).toBe("30/10/2026");
		expect(screen.queryByRole("dialog")).toBeNull();
	});

	it("Escape cierra sin aplicar y devuelve el foco al disparador", async () => {
		const onApply = vi.fn();
		render(<DatePicker defaultValue={{ start: TODAY }} today={TODAY} onApply={onApply} />);
		const trigger = opener();
		await userEvent.click(trigger);
		await userEvent.keyboard("{ArrowLeft}{Enter}{Escape}");
		expect(screen.queryByRole("dialog")).toBeNull();
		expect(document.activeElement).toBe(trigger);
		expect(field().value).toBe("29/10/2026");
		// On opening again, the discarded draft does not come back
		await userEvent.click(trigger);
		expect(values()).toEqual(["29/10/2026"]);
		expect(onApply).not.toHaveBeenCalled();
	});

	it("Cancelar descarta el borrador y cierra", async () => {
		render(<DatePicker defaultOpen defaultValue={{ start: TODAY }} today={TODAY} />);
		await userEvent.click(cell(2));
		expect(values()).toEqual(["02/10/2026"]);
		await userEvent.click(screen.getByRole("button", { name: "Cancelar" }));
		expect(screen.queryByRole("dialog")).toBeNull();
		expect(field().value).toBe("29/10/2026");
	});

	it("rango: dos clics marcan inicio, tramo y fin; Aplicar espera al segundo", async () => {
		const onApply = vi.fn();
		render(<DatePicker range inline today={TODAY} onApply={onApply} />);
		const apply = screen.getByRole("button", { name: "Aplicar" }) as HTMLButtonElement;
		expect(apply.disabled).toBe(true);
		await userEvent.click(cell(6));
		await userEvent.click(cell(17));
		expect(apply.disabled).toBe(false);
		// Ends: a brand circle drawn with a gradient on a transparent background, not a whole brand cell
		expect(cell(6).className.split(" ")).toContain("bg-transparent");
		expect(cell(6).className.split(" ")).not.toContain("bg-brand-solid");
		expect(cell(6).className).toContain("radial-gradient(circle,var(--bg-brand-solid)");
		expect(cell(6).className).toContain("linear-gradient(to_right");
		expect(cell(17).className).toContain("linear-gradient(to_left");
		expect(cell(10).className).toContain("bg-secondary_hover");
		expect(cell(18).className).not.toContain("bg-secondary_hover");
		expect(values()).toEqual(["06/10/2026", "17/10/2026"]);
		await userEvent.click(apply);
		expect(onApply).toHaveBeenCalledWith({ start: new Date(2026, 9, 6), end: new Date(2026, 9, 17) });
	});

	it("presets: cambian el borrador y el mes visible, y marcan el activo", async () => {
		render(<DatePicker range inline today={TODAY} presets={PRESETS} />);
		const last = screen.getByRole("button", { name: "Mes pasado" });
		await userEvent.click(last);
		expect(last.getAttribute("aria-pressed")).toBe("true");
		expect(month()).toBe("Septiembre 2026");
		expect(values()).toEqual(["01/09/2026", "30/09/2026"]);
		// Without `end`, the preset is a single day and can be applied
		await userEvent.click(screen.getByRole("button", { name: "Hoy" }));
		expect(month()).toBe("Octubre 2026");
		expect(values()).toEqual(["29/10/2026", "29/10/2026"]);
		expect((screen.getByRole("button", { name: "Aplicar" }) as HTMLButtonElement).disabled).toBe(false);
		expect(last.getAttribute("aria-pressed")).toBe("false");
	});

	it("open controlado y textos sustituibles", () => {
		const { rerender } = render(<DatePicker open={false} labels={{ pickDate: "Elige día" }} />);
		expect(screen.getByRole("button", { name: "Elige día" })).toBeTruthy();
		expect(screen.queryByRole("dialog")).toBeNull();
		rerender(<DatePicker open labels={{ apply: "Guardar", previousMonth: "Atrás" }} />);
		expect(screen.getByRole("button", { name: "Guardar" })).toBeTruthy();
		expect(screen.getByRole("button", { name: "Atrás" })).toBeTruthy();
	});

	it("se renderiza en servidor", () => {
		const html = renderToString(
			<DatePicker
				range
				inline
				today={TODAY}
				defaultValue={{ start: new Date(2026, 9, 6), end: new Date(2026, 9, 17) }}
			/>,
		);
		expect(html).toContain("Octubre");
		expect(html).toContain('value="17/10/2026"');
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<DatePicker
				range
				inline
				today={TODAY}
				presets={PRESETS}
				defaultValue={{ start: new Date(2026, 9, 6), end: new Date(2026, 9, 17) }}
			/>,
		);
		await expectAccessibleInThemes(
			<DatePicker defaultOpen today={TODAY} defaultValue={{ start: TODAY }} />,
		);
		await expectAccessibleInThemes(
			<DatePicker label="Nacimiento" hint="Como en tu DNI" required error="Falta" />,
		);
	});
});

describe("DatePicker: open controlado", () => {
	it("Escape y Cancelar avisan con onOpenChange(false)", async () => {
		const onOpenChange = vi.fn();
		render(<DatePicker open onOpenChange={onOpenChange} today={TODAY} />);
		await userEvent.click(screen.getByRole("button", { name: "Cancelar" }));
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
		onOpenChange.mockClear();
		await userEvent.keyboard("{Escape}");
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
	});

	it("un rango con times se puede aplicar sin hora", async () => {
		const onApply = vi.fn();
		render(<DatePicker inline range today={TODAY} times={["09:00"]} onApply={onApply} />);
		await userEvent.click(cell(6));
		await userEvent.click(cell(17));
		await userEvent.click(screen.getByRole("button", { name: "Aplicar" }));
		expect(onApply).toHaveBeenCalledWith({ start: new Date(2026, 9, 6), end: new Date(2026, 9, 17) });
	});
});

describe("DatePicker: month and year", () => {
	it("reaches a far year in two choices", async () => {
		const onApply = vi.fn();
		render(<DatePicker inline today={TODAY} onApply={onApply} />);
		await userEvent.click(yearBox());
		expect(options()[0]).toBe("1926");
		await userEvent.clear(yearBox());
		await userEvent.type(yearBox(), "198");
		expect(options()).toEqual(Array.from({ length: 10 }, (_, i) => `198${i}`));
		await userEvent.click(screen.getByRole("option", { name: "1989" }));
		await userEvent.click(monthButton());
		await userEvent.click(screen.getByRole("option", { name: "Marzo" }));
		expect(month()).toBe("Marzo 1989");
		await userEvent.click(cell(14));
		await userEvent.click(screen.getByRole("button", { name: "Aplicar" }));
		expect(onApply).toHaveBeenCalledWith({ start: new Date(1989, 2, 14) });
	});

	it("the year follows the arrows of the calendar", async () => {
		render(<DatePicker inline today={new Date(2026, 11, 23)} />);
		await userEvent.click(screen.getByRole("button", { name: "Mes siguiente" }));
		expect(month()).toBe("Enero 2027");
	});

	it("Escape closes the list of years and leaves the calendar open", async () => {
		render(<DatePicker today={TODAY} />);
		await userEvent.click(opener());
		await userEvent.click(yearBox());
		expect(screen.getByRole("listbox")).toBeTruthy();
		await userEvent.keyboard("{Escape}");
		expect(screen.queryByRole("listbox")).toBeNull();
		expect(month()).toBe("Octubre 2026");
	});

	it("min and max cut the years and the days, also in a range", async () => {
		render(<DatePicker inline range today={TODAY} min={new Date(1950, 0, 1)} max={TODAY} />);
		expect(cell(30).getAttribute("aria-disabled")).toBe("true");
		expect(cell(29).getAttribute("aria-disabled")).toBeNull();
		await userEvent.click(yearBox());
		expect([options()[0], options().at(-1)]).toEqual(["1950", "2026"]);
	});
});

describe("DatePicker: typing in the field", () => {
	const form = () => new FormData(document.querySelector("form") as HTMLFormElement);

	it("takes the date on leaving, opens the calendar on it and sends it in ISO", async () => {
		const onApply = vi.fn();
		render(
			<form>
				<DatePicker label="Nacimiento" name="nacimiento" today={TODAY} onApply={onApply} />
			</form>,
		);
		const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Nacimiento" });
		await userEvent.type(input, "14031989");
		expect(input.value).toBe("14/03/1989");
		expect(onApply).not.toHaveBeenCalled();
		await userEvent.click(opener());
		expect(onApply).toHaveBeenCalledTimes(1);
		expect(onApply).toHaveBeenCalledWith({ start: new Date(1989, 2, 14) });
		expect(form().get("nacimiento")).toBe("1989-03-14");
		expect(month()).toBe("Marzo 1989");
		expect(cell(14).className).toContain("bg-brand-solid");
	});

	it("follows the language of the catalog, not that of the browser", async () => {
		render(
			<RegulaMessages messages={{ locale: "en-US" }}>
				<DatePicker defaultValue={{ start: new Date(1989, 2, 14) }} />
			</RegulaMessages>,
		);
		expect(field().value).toBe("03/14/1989");
	});

	it("pastes, and changing one digit does not move the others", async () => {
		const onApply = vi.fn();
		render(<DatePicker onApply={onApply} />);
		await userEvent.click(field());
		await userEvent.paste("1989-03-14");
		expect(field().value).toBe("14/03/1989");
		await userEvent.type(field(), "{Backspace}5", { initialSelectionStart: 2, initialSelectionEnd: 2 });
		expect(field().value).toBe("15/03/1989");
		await userEvent.keyboard("{Enter}");
		expect(onApply).toHaveBeenLastCalledWith({ start: new Date(1989, 2, 15) });
	});

	it("a date that does not exist stays as typed, shows the error and is not sent", async () => {
		const onApply = vi.fn();
		render(
			<form>
				<DatePicker name="d" hint="Pista" defaultValue={{ start: TODAY }} onApply={onApply} />
			</form>,
		);
		await userEvent.clear(field());
		await userEvent.type(field(), "3102");
		expect(screen.queryByText(/Escribe la fecha/)).toBeNull();
		await userEvent.type(field(), "1989");
		await userEvent.tab();
		expect(field().value).toBe("31/02/1989");
		expect(screen.getByText("Esa fecha no existe.")).toBeTruthy();
		expect(field().getAttribute("aria-invalid")).toBe("true");
		expect(document.querySelector("form")?.checkValidity()).toBe(false);
		expect(form().get("d")).toBe("");
		// The app no longer has the date from before
		expect(onApply.mock.calls).toEqual([[{ start: null }]]);
	});

	it("says what is wrong with an unfinished date or one out of the limits, and the error of the app wins", async () => {
		const props = { min: new Date(1900, 0, 1), max: new Date(2026, 11, 23) };
		const { rerender } = render(<DatePicker {...props} />);
		await userEvent.type(field(), "1403");
		await userEvent.tab();
		expect(screen.getByText("Escribe la fecha completa: dd/mm/aaaa")).toBeTruthy();
		await userEvent.clear(field());
		await userEvent.type(field(), "14032030");
		await userEvent.tab();
		expect(screen.getByText("Tiene que ser el 23/12/2026 o antes.")).toBeTruthy();
		await userEvent.clear(field());
		await userEvent.type(field(), "14031899");
		await userEvent.tab();
		expect(screen.getByText("Tiene que ser el 01/01/1900 o después.")).toBeTruthy();
		rerender(<DatePicker {...props} error="Revisa la fecha" />);
		expect(screen.getByText("Revisa la fecha")).toBeTruthy();
		expect(screen.queryByText(/Tiene que ser/)).toBeNull();
	});

	it("emptying an optional field is not an error", async () => {
		const onApply = vi.fn();
		render(<DatePicker defaultValue={{ start: TODAY }} onApply={onApply} />);
		await userEvent.clear(field());
		await userEvent.tab();
		expect(onApply).toHaveBeenCalledWith({ start: null });
		expect(field().getAttribute("aria-invalid")).toBeNull();
	});

	it("has the size, the label and the disabled state of the other fields", () => {
		render(<DatePicker label="Fecha" size="lg" disabled name="d" defaultValue={{ start: TODAY }} />);
		expect(field().closest(".min-h-11")).toBeTruthy();
		expect(field().disabled).toBe(true);
		expect((opener() as HTMLButtonElement).disabled).toBe(true);
	});
});

describe("DatePicker: typing the time", () => {
	it("a free time goes after the date, and is sent with it", async () => {
		const onApply = vi.fn();
		render(
			<form>
				<DatePicker time name="empieza" onApply={onApply} />
			</form>,
		);
		expect(field().placeholder).toBe("dd/mm/aaaa, hh:mm");
		await userEvent.type(field(), "160420281030");
		await userEvent.tab();
		expect(field().value).toBe("16/04/2028, 10:30");
		expect(onApply).toHaveBeenCalledWith({ start: new Date(2028, 3, 16, 10, 30), time: "10:30" });
		expect(new FormData(document.querySelector("form") as HTMLFormElement).get("empieza")).toBe(
			"2028-04-16T10:30",
		);
	});

	it("reads the time of the starting date", () => {
		render(<DatePicker time defaultValue={{ start: new Date(2027, 0, 8, 9) }} />);
		expect(field().value).toBe("08/01/2027, 09:00");
	});

	it("changing only the time applies it, and leaving with no change does not", async () => {
		const onApply = vi.fn();
		render(<DatePicker time defaultValue={{ start: new Date(2028, 3, 16, 10, 30) }} onApply={onApply} />);
		await userEvent.clear(field());
		await userEvent.type(field(), "160420281145");
		await userEvent.tab();
		expect(field().value).toBe("16/04/2028, 11:45");
		expect(onApply).toHaveBeenCalledExactlyOnceWith({
			start: new Date(2028, 3, 16, 11, 45),
			time: "11:45",
		});
		await userEvent.clear(field());
		await userEvent.type(field(), "160420281145");
		await userEvent.tab();
		expect(onApply).toHaveBeenCalledTimes(1);
	});

	it("with times, only takes the ones on the list", async () => {
		render(<DatePicker times={["09:00", "09:30"]} />);
		await userEvent.type(field(), "160420281015");
		await userEvent.tab();
		expect(screen.getByText("Esa hora no está disponible.")).toBeTruthy();
	});
});

describe("DatePicker: typing in the panel", () => {
	it("cancelling keeps the error of a wrong date in the field", async () => {
		render(<DatePicker today={TODAY} />);
		await userEvent.type(field(), "31021989");
		await userEvent.click(opener());
		await userEvent.click(screen.getByRole("button", { name: "Cancelar" }));
		expect(field().value).toBe("31/02/1989");
		expect(screen.getByText("Esa fecha no existe.")).toBeTruthy();
	});

	it("a day without its time says what is missing, and the time can be typed after it", async () => {
		const onApply = vi.fn();
		render(<DatePicker inline time today={TODAY} onApply={onApply} />);
		await userEvent.click(cell(15));
		expect(screen.getByRole("alert").textContent).toBe("Escribe la fecha completa: dd/mm/aaaa, hh:mm");
		await userEvent.type(field(), "1030");
		expect(field().value).toBe("15/10/2026, 10:30");
		await userEvent.keyboard("{Enter}");
		expect(onApply).toHaveBeenCalledWith({ start: new Date(2026, 9, 15, 10, 30), time: "10:30" });
	});

	it("a typed range shows in the calendar and waits for Apply", async () => {
		const onApply = vi.fn();
		render(<DatePicker range inline today={TODAY} onApply={onApply} />);
		await userEvent.type(screen.getByRole("textbox", { name: "Inicio" }), "01032026");
		await userEvent.type(screen.getByRole("textbox", { name: "Fin" }), "15042026");
		expect(month()).toBe("Abril 2026");
		expect(onApply).not.toHaveBeenCalled();
		await userEvent.click(screen.getByRole("button", { name: "Aplicar" }));
		expect(onApply).toHaveBeenCalledWith({ start: new Date(2026, 2, 1), end: new Date(2026, 3, 15) });
	});

	it("an end before the start, or a date that does not exist, cannot be applied", async () => {
		render(<DatePicker range inline today={TODAY} />);
		const apply = screen.getByRole<HTMLButtonElement>("button", { name: "Aplicar" });
		const end = screen.getByRole("textbox", { name: "Fin" });
		await userEvent.type(screen.getByRole("textbox", { name: "Inicio" }), "15042026");
		await userEvent.type(end, "01032026");
		expect(screen.getByRole("alert").textContent).toBe("El fin no puede ser anterior al inicio.");
		expect(apply.disabled).toBe(true);
		await userEvent.clear(end);
		await userEvent.type(end, "31042026");
		await userEvent.tab();
		expect(screen.getByRole("alert").textContent).toBe("Esa fecha no existe.");
		expect(apply.disabled).toBe(true);
	});
});

describe("DatePicker: days that cannot be chosen", () => {
	// October 2026: the 5th, 12th, 19th and 26th are Mondays
	const mondays = (day: Date) => day.getDay() === 1;
	const CLOSED = "Ese día no está disponible.";
	const BETWEEN = "Hay días no disponibles entre esas fechas.";
	const alert = () => screen.queryByRole("alert")?.textContent;
	const apply = () => screen.getByRole<HTMLButtonElement>("button", { name: "Aplicar" });

	it("is announced, takes the arrows, and is chosen neither with a click nor with Enter", async () => {
		const onApply = vi.fn();
		render(<DatePicker inline today={TODAY} unavailable={mondays} onApply={onApply} />);
		const monday = cell(12);
		expect(monday.getAttribute("aria-label")).toBe("lunes, 12 de octubre de 2026, no disponible");
		expect(monday.getAttribute("aria-disabled")).toBe("true");
		expect(cell(13).getAttribute("aria-label")).not.toContain("no disponible");
		await userEvent.click(monday);
		expect(values()).toEqual([""]);
		await userEvent.click(cell(13));
		await userEvent.keyboard("{ArrowLeft}");
		expect(document.activeElement).toBe(monday);
		await userEvent.keyboard("{Enter}");
		expect(values()).toEqual(["13/10/2026"]);
		await userEvent.click(apply());
		expect(onApply).toHaveBeenCalledExactlyOnceWith({ start: new Date(2026, 9, 13) });
	});

	it("typed in the field, gives its own error and is not applied", async () => {
		const onApply = vi.fn();
		const { container } = render(<DatePicker name="day" unavailable={mondays} onApply={onApply} />);
		await userEvent.type(field(), "12102026");
		await userEvent.tab();
		expect(screen.getByText(CLOSED)).toBeTruthy();
		expect(field().validity.customError).toBe(true);
		expect(container.querySelector<HTMLInputElement>("[name=day]")?.value).toBe("");
		expect(onApply).not.toHaveBeenCalled();
	});

	it("typed in the panel, is not painted as chosen", async () => {
		render(<DatePicker inline today={TODAY} unavailable={mondays} />);
		await userEvent.type(boxes()[0] as HTMLInputElement, "12102026{Tab}");
		expect(alert()).toBe(CLOSED);
		expect(cell(12).hasAttribute("data-selected")).toBe(false);
	});

	it("typed with no time yet, says that the day is closed and not that the time is missing", async () => {
		render(<DatePicker times={["14:30"]} unavailable={mondays} />);
		await userEvent.type(field(), "12102026{Tab}");
		expect(screen.getByText(CLOSED)).toBeTruthy();
	});

	it("its texts can be replaced", async () => {
		render(
			<DatePicker
				unavailable={mondays}
				labels={{ dateNotAvailable: "Closed", unavailableDate: (date) => `${date}, closed` }}
				inline
				today={TODAY}
			/>,
		);
		expect(cell(12).getAttribute("aria-label")).toContain(", closed");
		await userEvent.type(boxes()[0] as HTMLElement, "12102026");
		await userEvent.tab();
		expect(alert()).toBe("Closed");
	});

	it("a preset of a closed day says why it waits", async () => {
		render(
			<DatePicker
				inline
				today={TODAY}
				unavailable={mondays}
				presets={[{ label: "Lunes", start: new Date(2026, 9, 12) }]}
			/>,
		);
		await userEvent.click(screen.getByRole("button", { name: "Lunes" }));
		expect(alert()).toBe(CLOSED);
		expect(apply().disabled).toBe(true);
	});

	it("a range has none inside: with the calendar, typed or from a preset", async () => {
		const onApply = vi.fn();
		render(
			<DatePicker
				range
				inline
				today={TODAY}
				unavailable={mondays}
				presets={PRESETS}
				onApply={onApply}
			/>,
		);
		await userEvent.click(screen.getByRole("button", { name: "Mes pasado" }));
		expect(alert()).toBe(BETWEEN);
		expect(apply().disabled).toBe(true);
		const [start, end] = boxes() as [HTMLInputElement, HTMLInputElement];
		await userEvent.clear(start);
		await userEvent.type(start, "10102026");
		await userEvent.clear(end);
		await userEvent.type(end, "14102026");
		expect(alert()).toBe(BETWEEN);
		expect(apply().disabled).toBe(true);
		// The calendar stops at the closed day
		await userEvent.click(cell(14));
		await userEvent.click(cell(20));
		expect(values()).toEqual(["10/10/2026", "14/10/2026"]);
		await userEvent.click(cell(16));
		expect(values()).toEqual(["14/10/2026", "16/10/2026"]);
		await userEvent.click(apply());
		expect(onApply).toHaveBeenCalledExactlyOnceWith({
			start: new Date(2026, 9, 14),
			end: new Date(2026, 9, 16),
		});
	});

	it("a range chosen over more than a month has none inside either", async () => {
		const only = new Date(2026, 11, 8).getTime();
		render(<DatePicker range inline today={TODAY} unavailable={(day) => day.getTime() === only} />);
		await userEvent.click(cell(15));
		for (let i = 0; i < 2; i++)
			await userEvent.click(screen.getByRole("button", { name: "Mes siguiente" }));
		await userEvent.click(cell(20));
		expect(values()).toEqual(["15/10/2026", "20/12/2026"]);
		expect(alert()).toBe(BETWEEN);
		expect(apply().disabled).toBe(true);
	});

	it("accessible in both themes", async () => {
		await expectAccessibleInThemes(<DatePicker inline today={TODAY} unavailable={mondays} />);
	});
});

describe("DatePicker: times that are taken, and times of each day", () => {
	const TIMES = [
		"13:30",
		{ time: "14:30", disabled: true, note: "Completa" },
		{ time: "15:00", note: "Última" },
	];
	const time = (name: string | RegExp) => screen.getByRole<HTMLButtonElement>("button", { name });
	const pressed = () =>
		within(screen.getByRole("group", { name: "Horas disponibles" })).queryByRole("button", {
			pressed: true,
		})?.textContent;
	const apply = () => time("Aplicar");
	const byDay = (day: Date | null) => {
		if (!day) return ["13:30", "14:30"];
		if (day.getDate() === 14) return [];
		return ["13:30", { time: "14:30", disabled: day.getDate() === 16, note: "Completa" }];
	};

	it("a taken time is seen with its note and cannot be chosen, nor typed", async () => {
		const onApply = vi.fn();
		render(<DatePicker inline today={TODAY} times={TIMES} onApply={onApply} />);
		await userEvent.click(cell(15));
		const taken = time("14:30 Completa");
		expect(taken.disabled).toBe(true);
		await userEvent.click(taken);
		expect(apply().disabled).toBe(true);
		const box = boxes()[0] as HTMLInputElement;
		await userEvent.clear(box);
		await userEvent.type(box, "151020261430{Tab}");
		expect(screen.getByRole("alert").textContent).toBe("Esa hora no está disponible.");
		expect(apply().disabled).toBe(true);
		await userEvent.click(time("15:00 Última"));
		await userEvent.click(apply());
		expect(onApply).toHaveBeenCalledExactlyOnceWith({
			start: new Date(2026, 9, 15, 15, 0),
			time: "15:00",
		});
	});

	it("a function gives the times of the day being chosen, or of none", async () => {
		const times = vi.fn(byDay);
		render(<DatePicker inline today={TODAY} times={times} />);
		expect(times).toHaveBeenLastCalledWith(null);
		expect(time("14:30").disabled).toBe(false);
		await userEvent.click(cell(16));
		expect(times).toHaveBeenLastCalledWith(new Date(2026, 9, 16));
		expect(time("14:30 Completa").disabled).toBe(true);
		await userEvent.click(cell(14));
		expect(screen.getByText("No hay horas ese día.")).toBeTruthy();
	});

	it("the chosen time goes away on a day that does not have it free, and stays on one that does", async () => {
		render(<DatePicker inline today={TODAY} times={byDay} />);
		await userEvent.click(cell(15));
		await userEvent.click(time(/^14:30/));
		await userEvent.click(cell(17));
		expect(pressed()).toContain("14:30");
		await userEvent.click(cell(16));
		expect(pressed()).toBeUndefined();
		expect(values()).toEqual(["16/10/2026"]);
		expect(apply().disabled).toBe(true);
		expect(screen.getByRole("alert").textContent).toBe("Esa hora no está disponible.");
		await userEvent.click(time("13:30"));
		expect(screen.queryByRole("alert")).toBeNull();
		expect(apply().disabled).toBe(false);
	});

	it("a preset of a single day takes the time away too", async () => {
		render(
			<DatePicker
				inline
				today={TODAY}
				times={byDay}
				defaultValue={{ start: new Date(2026, 9, 15, 14, 30) }}
				presets={[{ label: "Viernes", start: new Date(2026, 9, 16) }]}
			/>,
		);
		expect(pressed()).toContain("14:30");
		await userEvent.click(time("Viernes"));
		expect(pressed()).toBeUndefined();
	});

	it("typed in the field, a time that is taken that day gives its error", async () => {
		const onApply = vi.fn();
		render(<DatePicker times={byDay} onApply={onApply} />);
		await userEvent.type(field(), "161020261430{Tab}");
		expect(screen.getByText("Esa hora no está disponible.")).toBeTruthy();
		expect(onApply).not.toHaveBeenCalled();
		await userEvent.clear(field());
		await userEvent.type(field(), "151020261430{Tab}");
		expect(onApply).toHaveBeenCalledExactlyOnceWith({
			start: new Date(2026, 9, 15, 14, 30),
			time: "14:30",
		});
	});

	it("the time of the app stays in the field when it is taken, and the panel says why Apply waits", () => {
		render(
			<DatePicker
				defaultOpen
				today={TODAY}
				times={TIMES}
				value={{ start: new Date(2026, 9, 15, 14, 30) }}
			/>,
		);
		expect(boxes()[0]?.value).toBe("15/10/2026, 14:30");
		expect(screen.getByRole("alert").textContent).toBe("Esa hora no está disponible.");
		expect(apply().disabled).toBe(true);
	});
});
