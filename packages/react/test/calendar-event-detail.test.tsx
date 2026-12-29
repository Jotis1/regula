import { act, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
	Button,
	type CalendarEvent,
	CalendarView,
	type CalendarViewProps,
	EventDetail,
} from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const TODAY = new Date(2026, 11, 29);
const events: CalendarEvent[] = [
	{ id: 1, date: new Date(2026, 11, 10, 9, 30), title: "Revisión de diseño", time: "09:30" },
	{ id: 2, date: new Date(2026, 11, 10, 14), title: "Comida con Ford" },
	{ id: 3, date: new Date(2026, 11, 10, 17), title: "Llamada con la imprenta" },
	{ id: 4, date: new Date(2026, 11, 10, 18), title: "Cerrar el presupuesto" },
	{ id: 5, date: new Date(2026, 11, 21), title: "Cumpleaños de Trillian" },
];

function App({ onClose, ...props }: Partial<CalendarViewProps> & { onClose?: () => void }) {
	const [open, setOpen] = useState<CalendarEvent>();
	const close = () => {
		onClose?.();
		setOpen(undefined);
	};
	return (
		<CalendarView
			today={TODAY}
			events={events}
			onSelectEvent={setOpen}
			selectedEvent={open?.id}
			onCloseDetail={close}
			detail={open ? <EventDetail title={open.title} onClose={close} /> : undefined}
			{...props}
		/>
	);
}

/** jsdom measures nothing: this is the width the calendar sees. */
const wide = (px: number) =>
	vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(() => px);
afterEach(() => vi.restoreAllMocks());

describe("CalendarView: el detalle de un evento", () => {
	it("se abre dentro del calendario, con el nombre del evento y el foco en él", async () => {
		render(<App />);
		await userEvent.click(screen.getByTitle("Revisión de diseño"));
		const detail = screen.getByRole("complementary", { name: "Revisión de diseño" });
		expect(document.activeElement).toBe(detail);
		expect(screen.getByRole("table")).toBeTruthy();
		expect(screen.getByTitle("Revisión de diseño").getAttribute("aria-current")).toBe("true");
		expect(screen.getByTitle("Comida con Ford").hasAttribute("aria-current")).toBe(false);
	});

	it("Escape lo cierra y el foco vuelve al evento, también si se abrió con el teclado", async () => {
		const onClose = vi.fn();
		render(<App onClose={onClose} />);
		const chip = screen.getByTitle("Comida con Ford");
		chip.focus();
		await userEvent.keyboard("{Enter}{Escape}");
		expect(onClose).toHaveBeenCalledTimes(1);
		expect(screen.queryByRole("complementary")).toBeNull();
		expect(document.activeElement).toBe(chip);
	});

	it("la X también devuelve el foco", async () => {
		render(<App />);
		await userEvent.click(screen.getByTitle("Comida con Ford"));
		await userEvent.click(screen.getByRole("button", { name: "Cerrar" }));
		expect(document.activeElement).toBe(screen.getByTitle("Comida con Ford"));
	});

	it("con el detalle abierto se pasa a otro evento sin cerrar", async () => {
		const onClose = vi.fn();
		render(<App onClose={onClose} />);
		await userEvent.click(screen.getByTitle("Revisión de diseño"));
		await userEvent.click(screen.getByTitle("Comida con Ford"));
		expect(document.activeElement).toBe(screen.getByRole("complementary", { name: "Comida con Ford" }));
		expect(onClose).not.toHaveBeenCalled();
	});

	it("si la página carga con él abierto, no se lleva el foco", () => {
		render(<CalendarView today={TODAY} events={events} detail={<p>Detalle</p>} />);
		expect(screen.getByRole("complementary", { name: "Detalle del evento" })).toBeTruthy();
		expect(document.activeElement).toBe(document.body);
	});

	it("en la vista de día ocupa el sitio de aside, y en la de semana también sale", () => {
		const { rerender } = render(<CalendarView today={TODAY} view="day" aside={<p>Panel fijo</p>} />);
		expect(screen.getByText("Panel fijo")).toBeTruthy();
		for (const view of ["day", "week"] as const) {
			rerender(
				<CalendarView today={TODAY} view={view} aside={<p>Panel fijo</p>} detail={<p>Detalle</p>} />,
			);
			expect(screen.queryByText("Panel fijo")).toBeNull();
			expect(screen.getByText("Detalle")).toBeTruthy();
		}
	});

	it("en un calendario estrecho se abre en una ventana, y Escape la cierra", async () => {
		wide(358);
		render(<App />);
		await userEvent.click(screen.getByRole("button", { name: /lunes, 21 de diciembre/ }));
		await userEvent.click(
			screen.getAllByRole("button", { name: "Cumpleaños de Trillian" }).at(-1) as HTMLElement,
		);
		expect(screen.getByRole("dialog", { name: "Cumpleaños de Trillian" })).toBeTruthy();
		expect(screen.queryByRole("complementary")).toBeNull();
		await userEvent.keyboard("{Escape}");
		expect(screen.queryByRole("dialog")).toBeNull();
	});
});

describe("CalendarView: añadir desde un día", () => {
	it("pulsar un día abre su lista, con la hora delante, y «Añadir» da la fecha", async () => {
		const onAddEvent = vi.fn();
		const onSelectDate = vi.fn();
		render(<App onAddEvent={onAddEvent} onSelectDate={onSelectDate} />);
		await userEvent.click(screen.getByRole("button", { name: "jueves, 10 de diciembre" }));
		const card = screen.getByRole("dialog", { name: "Jueves, 10 de diciembre" });
		expect(onSelectDate).toHaveBeenCalledTimes(1);
		expect(within(card).getByText("Jueves 10")).toBeTruthy();
		expect(
			within(card)
				.getAllByRole("listitem")
				.map((li) => li.textContent?.replace(/\s+/g, " ")),
		).toEqual([
			"09:30 Revisión de diseño",
			"14:00 Comida con Ford",
			"17:00 Llamada con la imprenta",
			"18:00 Cerrar el presupuesto",
		]);
		await userEvent.click(within(card).getByRole("button", { name: "Añadir" }));
		expect(onAddEvent).toHaveBeenCalledWith(new Date(2026, 11, 10));
	});

	it("un día vacío, pulsando en su celda", async () => {
		const onAddEvent = vi.fn();
		render(<App onAddEvent={onAddEvent} />);
		const day = screen.getByRole("button", { name: "martes, 1 de diciembre" });
		await userEvent.click(day.closest("td") as HTMLElement);
		const card = screen.getByRole("dialog", { name: "Martes, 1 de diciembre" });
		expect(within(card).getByText("Sin eventos")).toBeTruthy();
		await userEvent.click(within(card).getByRole("button", { name: "Añadir" }));
		expect(onAddEvent).toHaveBeenCalledWith(new Date(2026, 11, 1));
	});

	it("elegir un evento de la lista cierra la lista y lleva el foco al detalle", async () => {
		render(<App onAddEvent={() => {}} />);
		await userEvent.click(screen.getByRole("button", { name: "jueves, 10 de diciembre" }));
		await userEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: /imprenta/ }));
		await act(() => new Promise((r) => setTimeout(r, 50)));
		expect(document.activeElement).toBe(
			screen.getByRole("complementary", { name: "Llamada con la imprenta" }),
		);
		await userEvent.keyboard("{Escape}");
		expect(document.activeElement).toBe(screen.getByRole("button", { name: "jueves, 10 de diciembre" }));
	});

	it("en estrecho, «Añadir» va junto a la lista de debajo del mes", async () => {
		const onAddEvent = vi.fn();
		render(<App onAddEvent={onAddEvent} />);
		await userEvent.click(screen.getByRole("button", { name: /lunes, 21 de diciembre, 1 evento/ }));
		await userEvent.click(screen.getByRole("button", { name: "Añadir" }));
		expect(onAddEvent).toHaveBeenCalledWith(new Date(2026, 11, 21));
	});
});

describe("EventDetail", () => {
	it("la hora es lo más grande; sin hora, lo es el día", () => {
		const { rerender } = render(
			<EventDetail title="Revisión" time="09:30" endTime="10:30" date="Jueves, 10 de diciembre" />,
		);
		const time = screen.getByText(/09:30/);
		expect(time.textContent).toBe("09:30 a 10:30");
		expect(time.className).toContain("text-display-sm");
		expect(screen.getByText("Jueves, 10 de diciembre").className).toContain("text-md");
		rerender(<EventDetail title="Cumpleaños" date="Lunes, 21 de diciembre" />);
		expect(screen.getByText("Lunes, 21 de diciembre").className).toContain("text-xl");
	});

	it("solo salen los botones que hacen algo", async () => {
		const onEdit = vi.fn();
		const { rerender } = render(<EventDetail title="Revisión" />);
		expect(screen.queryAllByRole("button")).toHaveLength(0);
		rerender(<EventDetail title="Revisión" onEdit={onEdit} onDelete={() => {}} onClose={() => {}} />);
		expect(screen.getAllByRole("button").map((b) => b.getAttribute("aria-label"))).toEqual([
			"Editar",
			"Eliminar",
			"Cerrar",
		]);
		await userEvent.click(screen.getByRole("button", { name: "Editar" }));
		expect(onEdit).toHaveBeenCalledTimes(1);
	});

	it("un grupo tiene nombre aunque no lleve etiqueta a la vista", () => {
		render(
			<EventDetail
				title="Revisión"
				sections={[{ name: "Archivos", content: <a href="/portada">Propuesta de portada</a> }]}
			/>,
		);
		expect(screen.getByRole("region", { name: "Archivos" }).textContent).toBe("Propuesta de portada");
	});

	it("axe, suelto y dentro del calendario", async () => {
		const detail = (
			<EventDetail
				title="Revisión"
				time="09:30"
				date="Jueves"
				place="Sala 42"
				actions={<Button>Unirse</Button>}
				onEdit={() => {}}
				onClose={() => {}}
				sections={[{ name: "Personas", label: "Van 3 de 4", content: "Trillian" }]}
			/>
		);
		await expectAccessibleInThemes(
			<CalendarView
				today={TODAY}
				events={events}
				detail={detail}
				onSelectEvent={() => {}}
				selectedEvent={1}
			/>,
		);
	});
});
