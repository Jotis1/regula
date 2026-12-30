import { act, fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
	AppIcon,
	Button,
	CalendarView,
	ChatBox,
	DatePicker,
	FilterBar,
	Input,
	Modal,
	MultiSelect,
	Notification,
	NumberInput,
	ProgressBar,
	Select,
	StreamPinnedMessage,
	Table,
	TagInput,
	TreeView,
} from "../src/index.js";
import { MarkerOverlay } from "../src/internal/chart-marker.js";

afterEach(() => vi.useRealTimers());

const FOODS = [
	{ value: "food", label: "Comida" },
	{ value: "home", label: "Casa" },
];

describe("a notice with a button", () => {
	const notice = (props = {}) => {
		const onClose = vi.fn();
		render(
			<Notification title="Borrado" onClose={onClose} actions={<Button>Deshacer</Button>} {...props} />,
		);
		return onClose;
	};

	it("goes away at 10 s, later than the others", () => {
		vi.useFakeTimers();
		const onClose = notice();
		act(() => vi.advanceTimersByTime(9900));
		expect(onClose).not.toHaveBeenCalled();
		act(() => vi.advanceTimersByTime(100));
		expect(onClose).toHaveBeenCalledOnce();
	});

	it("waits while the focus is inside, and stays with autoClose false", () => {
		vi.useFakeTimers();
		const onClose = notice();
		act(() => vi.advanceTimersByTime(9000));
		fireEvent.focus(screen.getByRole("button", { name: "Deshacer" }));
		act(() => vi.advanceTimersByTime(60000));
		expect(onClose).not.toHaveBeenCalled();
	});

	it("stays with autoClose false", () => {
		vi.useFakeTimers();
		const onClose = notice({ autoClose: false });
		act(() => vi.advanceTimersByTime(60000));
		expect(onClose).not.toHaveBeenCalled();
	});
});

describe("Escape in a field of a layer", () => {
	it.each<[string, ReactElement]>([
		["MultiSelect", <MultiSelect key="f" label="Campo" options={FOODS} />],
		["Select", <Select key="f" label="Campo" options={FOODS} />],
		["Input", <Input key="f" label="Campo" />],
		["NumberInput", <NumberInput key="f" label="Campo" />],
		["TagInput", <TagInput key="f" label="Campo" />],
		["DatePicker", <DatePicker key="f" label="Campo" />],
	])("closes the layer from a closed %s", (_, field) => {
		const onClose = vi.fn();
		render(
			<Modal title="Filtros" onClose={onClose}>
				{field}
			</Modal>,
		);
		const control = screen
			.getByRole("dialog")
			.querySelector<HTMLElement>(
				"input:not([aria-hidden]), select, [aria-labelledby*='-value'], button[id]",
			);
		if (!control) throw new Error("no control");
		act(() => control.focus());
		fireEvent.keyDown(control, { key: "Escape" });
		expect(onClose).toHaveBeenCalledOnce();
	});
});

describe("NumberInput", () => {
	const shown = () => (screen.getByRole("textbox") as HTMLInputElement).value;

	it.each([
		[2000, 1, 50, "2000"],
		[2010, 1, 50, "2010"],
		[15, 5, 10, "15"],
	])("shows %i as it is with min %i and step %i", (value, min, step, text) => {
		render(<NumberInput label="Meta" value={value} min={min} step={step} />);
		expect(shown().replace(/\D/g, "")).toBe(text);
	});

	it("goes on to the next step from it", () => {
		const onChange = vi.fn();
		render(<NumberInput label="Meta" value={2000} min={1} step={50} onChange={onChange} />);
		fireEvent.keyDown(screen.getByRole("textbox"), { key: "ArrowUp" });
		expect(onChange).toHaveBeenCalledWith(2050);
	});
});

describe("FilterBar", () => {
	it("names each field and clears from one button", () => {
		render(
			<FilterBar
				variant="dropdowns"
				fields={[{ label: "Categorías", control: <Button>Comida</Button> }]}
				activeFilters={["Comida"]}
				onClear={() => {}}
			/>,
		);
		const field = screen.getByRole("group", { name: "Categorías" });
		expect(within(field).getByRole("button", { name: "Comida" })).toBeTruthy();
		expect(screen.getAllByRole("button", { name: "Limpiar todo" })).toHaveLength(1);
	});
});

describe("Table", () => {
	const rows = [{ id: "a", name: "Alquiler", kind: "Casa", when: "29 dic" }];

	it("names the box of a row with its first column", () => {
		render(<Table selection="checkbox" columns={[{ key: "name", label: "Concepto" }]} rows={rows} />);
		expect(screen.getByRole("checkbox", { name: "Seleccionar Alquiler" })).toBeTruthy();
	});

	it("falls back to the number of the row", () => {
		render(<Table selection="radio" columns={[{ key: "x", label: "X" }]} rows={[{ x: 3 }]} />);
		expect(screen.getByRole("radio", { name: "Seleccionar la fila 1" })).toBeTruthy();
	});

	it("puts a column under the first one, with its name, only when narrow", () => {
		render(
			<Table
				title="Gastos"
				headingLevel={2}
				columns={[
					{ key: "name", label: "Concepto" },
					{ key: "kind", label: "Categoría", narrow: "below" },
					{ key: "when", label: "Fecha", narrow: "hide" },
				]}
				rows={rows}
			/>,
		);
		expect(screen.getByRole("heading", { level: 2, name: "Gastos" })).toBeTruthy();
		const [first, kind, when] = screen.getAllByRole("cell");
		expect(first?.textContent).toBe("AlquilerCategoría: Casa");
		expect(first?.querySelector("div")?.className).toContain("hidden");
		for (const cell of [kind, when]) expect(cell?.className).toContain("@max-xl:hidden");
	});
});

describe("CalendarView", () => {
	const day = new Date(2026, 11, 29);
	const event = { id: 7, date: day, title: "Entrega" };

	it("opens an event of the month without choosing its day", () => {
		const onSelectEvent = vi.fn();
		const onSelectDate = vi.fn();
		render(
			<CalendarView
				today={day}
				events={[event]}
				onSelectEvent={onSelectEvent}
				onSelectDate={onSelectDate}
			/>,
		);
		fireEvent.click(within(screen.getByRole("table")).getByRole("button", { name: "Entrega" }));
		expect(onSelectEvent).toHaveBeenCalledWith(event);
		expect(onSelectDate).not.toHaveBeenCalled();
	});

	it("only lists the events when a day is touched on a phone", () => {
		const onSelectDate = vi.fn();
		render(<CalendarView today={day} events={[event]} onSelectDate={onSelectDate} />);
		fireEvent.click(screen.getByRole("button", { name: /1 evento/ }));
		expect(onSelectDate).not.toHaveBeenCalled();
	});

	it("keeps the headings in order", () => {
		render(<CalendarView today={day} headingLevel={2} />);
		expect(screen.getAllByRole("heading").map((h) => h.tagName)).toEqual(["H2", "H3"]);
	});
});

it("ProgressBar paints a limit in its color", () => {
	const { container } = render(<ProgressBar value={100} color="error" aria-label="Ocio" />);
	expect(container.querySelector(".bg-fg-error-primary")).toBeTruthy();
});

it("ChatBox shows another icon, and StreamPinnedMessage the letters of a small chat", () => {
	const message = { id: 1, user: "nora", text: "Hola" };
	const { container } = render(
		<ChatBox messages={[message]} onSelect={() => {}} selectIcon={() => <svg data-mine="" />} />,
	);
	expect(container.querySelector("[data-chat-action] [data-mine]")).toBeTruthy();
	render(<StreamPinnedMessage message={message} size="sm" />);
	expect(screen.getByText("Mensaje destacado").parentElement?.querySelector("p")?.className).toContain(
		"text-md",
	);
});

describe("what the second round found", () => {
	it("Table puts the buttons of a column at its right when it says so", () => {
		render(
			<Table
				columns={[
					{ key: "name", label: "Concepto" },
					{ key: "actions", label: "", type: "action-icons", align: "right" },
				]}
				rows={[{ name: "Pizza", actions: [{ icon: () => null, label: "Borrar" }] }]}
			/>,
		);
		const cell = screen.getByRole("button", { name: "Borrar" }).closest("td");
		expect(cell?.className).toContain("[&>.flex]:justify-end");
		expect(cell?.firstElementChild?.className).toMatch(/(^| )flex( |$)/);
	});

	it("the select of a cell shows the value of the app, also when the app does not take the new one", () => {
		const onChange = vi.fn();
		const role = {
			value: "admin",
			options: [
				{ value: "admin", label: "Administra" },
				{ value: "edit", label: "Edita" },
			],
			label: "Permiso",
			onChange,
		};
		render(<Table columns={[{ key: "role", label: "Permiso", type: "select" }]} rows={[{ role }]} />);
		const field = screen.getByRole("button", { name: /Permiso/ });
		fireEvent.click(field);
		fireEvent.click(screen.getByRole("option", { name: "Edita" }));
		expect(onChange).toHaveBeenCalledWith("edit");
		expect(field.textContent).toContain("Administra");
	});

	it("TreeView names its controls in the language of Regula, not in that of the browser", () => {
		render(
			<TreeView
				aria-label="Páginas"
				defaultOpen={["a"]}
				items={[{ id: "a", label: "Web", children: [{ id: "b", label: "Inicio" }] }]}
			/>,
		);
		expect(navigator.language).toMatch(/^en/);
		expect(screen.queryByRole("button", { name: /Collapse/ })).toBeNull();
		expect(screen.getByRole("button", { name: /Contraer|Colapsar/ })).toBeTruthy();
	});

	it("asks over a Modal, and Escape only closes the question", () => {
		const onClose = vi.fn();
		const onKeep = vi.fn();
		const layers = (asking: boolean) => (
			<>
				<Modal title="Editar gasto" onClose={onClose}>
					<Input label="Concepto" />
				</Modal>
				<Modal
					open={asking}
					title="¿Descartar los cambios?"
					onClose={onKeep}
					actions={<Button>Seguir</Button>}
				/>
			</>
		);
		const { rerender } = render(layers(false));
		rerender(layers(true));
		fireEvent.keyDown(screen.getByRole("button", { name: "Seguir" }), { key: "Escape" });
		expect(onKeep).toHaveBeenCalledOnce();
		expect(onClose).not.toHaveBeenCalled();
	});
});

describe("a chat where somebody chooses a message", () => {
	const messages = (from: number, to: number) =>
		Array.from({ length: to - from }, (_, i) => ({ id: from + i, user: `u${from + i}`, text: "Hola" }));
	const names = () => screen.getAllByRole("button").map((b) => b.querySelector("bdi")?.textContent);
	const chat = (list: ReturnType<typeof messages>) => <ChatBox onSelect={() => {}} messages={list} />;

	it("waits with the mouse over it, says so, and goes on when it leaves", () => {
		const { rerender } = render(chat(messages(0, 4)));
		const box = screen.getAllByRole("button")[0]?.parentElement?.parentElement as HTMLElement;
		fireEvent.pointerEnter(box, { pointerType: "mouse" });
		expect(screen.queryByText("Chat en pausa")).toBeNull();
		// Two old ones that the app no longer keeps, and one of the others that was deleted
		rerender(chat(messages(2, 8).filter((m) => m.id !== 3)));
		expect(names()).toEqual(["u0", "u1", "u2"]);
		expect(screen.getByText("Chat en pausa")).toBeTruthy();
		fireEvent.pointerLeave(box, { pointerType: "mouse" });
		expect(names()).toEqual(["u2", "u4", "u5", "u6", "u7"]);
		expect(screen.queryByText("Chat en pausa")).toBeNull();
	});

	it("does not stop with a finger", () => {
		const { rerender } = render(chat(messages(0, 2)));
		const box = screen.getAllByRole("button")[0]?.parentElement?.parentElement as HTMLElement;
		fireEvent.pointerEnter(box, { pointerType: "touch" });
		rerender(chat(messages(1, 4)));
		expect(names()).toEqual(["u1", "u2", "u3"]);
	});
});

it("AppIcon without a name is an ornament", () => {
	const { container } = render(<AppIcon label="" {...{ app: "regula" }} />);
	const svg = container.querySelector("svg");
	expect(svg?.getAttribute("aria-hidden")).toBe("true");
	expect(svg?.hasAttribute("role")).toBe(false);
});

it("a field with autoFocus has the focus when its Modal opens", () => {
	render(
		<Modal open title="Gasto" onClose={() => {}}>
			<Input label="Concepto" autoFocus />
		</Modal>,
	);
	expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Concepto" }));
});

it("the bubble of a marker near the top goes under its point", () => {
	const bubble = (y: number) => {
		const { container } = render(
			<MarkerOverlay
				at={{ index: 0 }}
				x={50}
				y={y}
				width={100}
				height={200}
				value="395"
				label="Pico"
			/>,
		);
		return (container.firstElementChild as HTMLElement).style;
	};
	expect(bubble(10).top).toContain("+ 14px");
	expect(bubble(10).transform).not.toContain("-100%)");
	expect(bubble(120).top).toContain("- 14px");
});
