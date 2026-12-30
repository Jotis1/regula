import { render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
	ActivityFeed,
	CalendarView,
	FilterBar,
	type FilterCondition,
	FilterPanel,
	MetricCard,
	Table,
	type TableCellType,
	type TableColumn,
} from "../src/index.js";
import { initialsOf } from "../src/internal/initials.js";
import { expectAccessibleInThemes } from "./helpers.js";

type Row = { id: string; v?: unknown };
const rows = (...values: unknown[]): Row[] => values.map((v, i) => ({ id: String(i), v }));
const ids = () =>
	screen
		.getAllByRole("row")
		.slice(1)
		.map((r) => r.getAttribute("data-id") ?? within(r).getByTestId("id").textContent);

function Sorted({ values, column }: { values: unknown[]; column?: Partial<TableColumn<Row>> }) {
	return (
		<Table<Row>
			aria-label="Datos"
			columns={[
				{ key: "v", label: "Dato", sortable: true, ...column },
				{ key: "id", label: "Id", render: (r) => <span data-testid="id">{r.id}</span> },
			]}
			rows={rows(...values)}
		/>
	);
}

describe("Table: sorted by what is read", () => {
	const person = (name: string) => ({ name });
	const cases: [TableCellType, unknown[], string[]][] = [
		["avatar", [person("Zoe"), person("Ada"), undefined, person("Mar")], ["1", "3", "0", "2"]],
		["file", [person("b.pdf"), person("a.pdf")], ["1", "0"]],
		["payment", [{ label: "Visa" }, { label: "Bizum" }], ["1", "0"]],
		["badge", [{ label: "Pendiente" }, "Confirmada"], ["1", "0"]],
		["badges", [{ labels: ["b"] }, { labels: ["a", "c"] }], ["1", "0"]],
		[
			"trend",
			[
				{ value: 30, change: "1%", direction: "up" },
				{ value: 4, change: "1%", direction: "up" },
			],
			["1", "0"],
		],
		["avatar-group", [{ avatars: [{}, {}, {}] }, { avatars: [{}] }], ["1", "0"]],
		[
			"select",
			[
				{ label: "Estado", value: "a", options: [{ value: "a", label: "Zeta" }] },
				{ label: "Estado", value: "z", options: [{ value: "z", label: "Alfa" }] },
			],
			["1", "0"],
		],
		["text", [{ title: "Zoe" }, "Ada", null], ["1", "0", "2"]],
		["rating", [4, Number.NaN, 2], ["2", "0", "1"]],
	];
	it.each(cases)("%s", async (type, values, ascending) => {
		render(<Sorted values={values} column={{ type }} />);
		await userEvent.click(screen.getByRole("button", { name: "Dato" }));
		expect(ids()).toEqual(ascending);
	});

	it("the rows with nothing go last both ways", async () => {
		render(<Sorted values={[null, 5, undefined, -3, 10]} />);
		const header = screen.getByRole("button", { name: "Dato" });
		await userEvent.click(header);
		expect(ids()).toEqual(["3", "1", "4", "0", "2"]);
		await userEvent.click(header);
		expect(ids()).toEqual(["4", "1", "3", "0", "2"]);
	});

	it("dates go by date, in the column and in sortValue", async () => {
		const dates = ["2026-12-28", "2026-01-02", "2026-04-05"].map((d) => new Date(d));
		const { unmount } = render(<Sorted values={dates} column={{ render: () => "fecha" }} />);
		await userEvent.click(screen.getByRole("button", { name: "Dato" }));
		expect(ids()).toEqual(["1", "2", "0"]);
		unmount();
		render(
			<Sorted
				values={["28 dic", "2 ene", "5 abr"]}
				column={{ sortValue: (r) => dates[Number(r.id)] }}
			/>,
		);
		await userEvent.click(screen.getByRole("button", { name: "Dato" }));
		expect(ids()).toEqual(["1", "2", "0"]);
	});
});

describe("Table: with data missing", () => {
	it.each<TableCellType>([
		"avatar",
		"file",
		"payment",
		"badge",
		"badges",
		"trend",
		"avatar-group",
		"select",
		"progress",
		"rating",
		"actions",
		"action-icons",
	])("%s: the cell is empty", (type) => {
		render(<Sorted values={[undefined, null]} column={{ type }} />);
		expect(screen.getAllByRole("cell")[0]?.textContent).toBe("");
		expect(screen.getAllByRole("cell")[2]?.textContent).toBe("");
	});

	it("with no rows it says so, or shows `empty`", async () => {
		const columns = [
			{ key: "v", label: "Dato" },
			{ key: "id", label: "Id" },
		];
		const { rerender } = render(<Table aria-label="Datos" columns={columns} rows={[]} />);
		expect(screen.getByRole("cell", { name: "Sin datos" }).getAttribute("colspan")).toBe("2");
		rerender(
			<Table aria-label="Datos" selection="checkbox" columns={columns} rows={[]} empty="Nada hoy" />,
		);
		expect(screen.getByRole("cell", { name: "Nada hoy" }).getAttribute("colspan")).toBe("3");
		expect(screen.getByRole<HTMLInputElement>("checkbox").disabled).toBe(true);
		await expectAccessibleInThemes(<Table aria-label="Datos" columns={columns} rows={[]} />);
	});
});

const fields = [{ value: "nombre", label: "Nombre" }];
const operators = [{ value: "es", label: "Es" }];

function Advanced() {
	const one = { field: "nombre", operator: "es", value: "" };
	const [conditions, setConditions] = useState<FilterCondition[]>([one, one]);
	return (
		<FilterBar
			variant="advanced"
			conditions={conditions}
			conditionFields={fields}
			conditionOperators={operators}
			onConditionsChange={setConditions}
		/>
	);
}

describe("filters", () => {
	it("the buttons of FilterBar with nothing to do are not there", () => {
		const { rerender } = render(<FilterBar activeFilters={["Mesa 4"]} />);
		expect(screen.queryAllByRole("button")).toEqual([]);
		rerender(<FilterBar variant="dropdowns-date" activeFilters={["Mesa 4"]} />);
		expect(screen.queryAllByRole("button")).toEqual([]);
		expect(screen.getByText("Mesa 4")).toBeTruthy();
	});

	it("removing the only filter takes the focus to «Añadir filtro»", async () => {
		render(
			<FilterPanel
				fields={fields}
				operators={operators}
				defaultValue={[{ field: "nombre", operator: "es", value: "Ada" }]}
			/>,
		);
		screen.getByRole("button", { name: "Quitar el filtro 1" }).focus();
		await userEvent.keyboard("{Enter}");
		await waitFor(() =>
			expect(document.activeElement).toBe(screen.getByRole("button", { name: "Añadir filtro" })),
		);
	});

	it("advanced: removing the last condition keeps the focus in the bar", async () => {
		render(<Advanced />);
		screen.getByRole("button", { name: "Quitar el filtro 2" }).focus();
		await userEvent.keyboard("{Enter}");
		await waitFor(() =>
			expect(document.activeElement).toBe(screen.getByRole("button", { name: "Quitar el filtro 1" })),
		);
		await userEvent.keyboard("{Enter}");
		await waitFor(() =>
			expect(document.activeElement).toBe(screen.getByRole("button", { name: "Añadir un filtro" })),
		);
	});
});

describe("CalendarView", () => {
	const today = new Date(2026, 11, 28, 12);
	const at = (d: number, h: number, title: string, duration?: number) => ({
		date: new Date(2026, 11, d, h),
		title,
		duration,
	});
	const five = [
		at(28, 21, "Quinto"),
		at(28, 9, "Primero"),
		at(28, 14, "Tercero"),
		at(28, 10, "Segundo"),
		at(28, 20, "Cuarto"),
	];
	const names = (list: HTMLElement) =>
		within(list)
			.getAllByRole("listitem")
			.map((li) => li.textContent);

	it("«2 más…» opens all the events of the day, by hour", async () => {
		const onSelectDate = vi.fn();
		const onSelectEvent = vi.fn();
		render(
			<CalendarView
				today={today}
				events={five}
				onSelectDate={onSelectDate}
				onSelectEvent={onSelectEvent}
			/>,
		);
		await userEvent.click(screen.getByRole("button", { name: "2 más…" }));
		const dialog = await screen.findByRole("dialog", { name: "Lunes, 28 de diciembre" });
		expect(names(dialog)).toEqual([
			"09:00 Primero",
			"10:00 Segundo",
			"14:00 Tercero",
			"20:00 Cuarto",
			"21:00 Quinto",
		]);
		await userEvent.click(within(dialog).getByRole("button", { name: /Cuarto/ }));
		expect(onSelectEvent).toHaveBeenCalledWith(five[4]);
		// Neither the button nor the list choose the day that is under them
		expect(onSelectDate).not.toHaveBeenCalled();
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	});

	it("on a phone each day is a button that says how many events it has, and lists them below", async () => {
		const onSelectDate = vi.fn();
		render(
			<CalendarView
				today={today}
				events={[...five, at(24, 0, "Festivo")]}
				onSelectDate={onSelectDate}
			/>,
		);
		const below = () => screen.getByRole("heading", { level: 4 }).parentElement as HTMLElement;
		expect(names(below())).toHaveLength(5);
		const day = screen.getByRole("button", { name: "jueves, 24 de diciembre, 1 evento" });
		await userEvent.click(day);
		expect(day.getAttribute("aria-pressed")).toBe("true");
		// With no time of its own, it shows none
		expect(names(below())).toEqual([" Festivo"]);
		expect(onSelectDate).not.toHaveBeenCalled();
		await userEvent.click(screen.getByRole("button", { name: "viernes, 25 de diciembre, Sin eventos" }));
		expect(within(below()).getByText("Sin eventos")).toBeTruthy();
		await userEvent.click(screen.getByRole("button", { name: "Mes siguiente" }));
		expect(screen.getByRole("heading", { level: 4 }).textContent).toBe("Viernes, 1 de enero");
		await userEvent.click(screen.getByRole("button", { name: "Hoy" }));
		expect(names(below())).toHaveLength(5);
	});

	it("the hour next to the current time gives it its place", () => {
		render(<CalendarView today={new Date(2026, 11, 28, 12, 5)} view="day" />);
		const hour = (text: string) => screen.getAllByText(text)[0] as HTMLElement;
		expect(hour("12:00").className).toContain("invisible");
		expect(hour("13:00").className).not.toContain("invisible");
	});

	it("an event past midnight goes on the next day, with its whole time", () => {
		const { rerender } = render(
			<CalendarView today={today} view="week" events={[at(28, 23, "Cena", 180)]} />,
		);
		const parts = screen.getAllByLabelText("Cena, 23:00-02:00");
		expect(parts.map((p) => p.textContent)).toEqual(["Cena23:00", "Cena23:00-02:00"]);
		expect(parts.map((p) => [p.style.top, p.style.height])).toEqual([
			["2210px", "92px"],
			["2px", "188px"],
		]);
		rerender(<CalendarView today={today} view="week" events={[at(28, 23, "Cena", 60)]} />);
		expect(screen.getAllByLabelText("Cena, 23:00-00:00")).toHaveLength(1);
	});
});

describe("MetricCard", () => {
	it("a change of zero neither goes up nor down, unless the app says so", () => {
		const { container, rerender } = render(<MetricCard label="Reservas" value="3" change="0%" />);
		expect(container.textContent).toContain("Sin cambios 0%");
		expect(container.innerHTML).not.toContain("success");
		rerender(<MetricCard label="Reservas" value="3" change="0,0 €" chart={[1, 1]} changeBadge />);
		expect(container.textContent).toContain("Sin cambios 0,0 €");
		expect(container.innerHTML).not.toContain("success");
		rerender(<MetricCard label="Reservas" value="3" change="0%" trend="up" />);
		expect(container.textContent).toContain("Sube 0%");
		for (const change of ["-5%", "\u22125 %", "-50 €", "€-50", "(-5%)", -5]) {
			rerender(<MetricCard label="Reservas" value="3" change={change} />);
			expect(container.textContent).toContain(`Baja ${change}`);
		}
		rerender(<MetricCard label="Reservas" value="3" change="10-20%" />);
		expect(container.textContent).toContain("Sube 10-20%");
		rerender(<MetricCard label="Reservas" value="3" change="10%" />);
		expect(container.textContent).toContain("Sube 10%");
		rerender(
			<MetricCard
				label="Reservas"
				value="3"
				change="igual"
				trend="flat"
				labels={{ unchanged: "Same" }}
			/>,
		);
		expect(container.textContent).toContain("Same igual");
	});

	it("a value of the chart that is not a number is skipped", () => {
		const line = (chart: number[]) => {
			const { container, unmount } = render(
				<MetricCard label="Reservas" value="3" chart={chart} footer="pie" />,
			);
			const d = [...container.querySelectorAll("svg[preserveAspectRatio] path")].map((p) =>
				p.getAttribute("d"),
			);
			unmount();
			return d;
		};
		expect(line([1, Number.NaN, 2])[1]).toBe("M0.0 54.0 L112.0 2.0");
		expect(line([Number.NaN, 1, 2])[0]).toBe("M56.0 54.0 L112.0 2.0 L112 56 L56 56 Z");
		expect(line([Number.NaN])).toEqual([]);
	});
});

describe("initials", () => {
	it.each([
		["ada lovelace", "AL"],
		["Hipatia de Alejandría", "HA"],
		["Ana de la Cruz Pérez", "AC"],
		["Ford", "F"],
		["  Zoe   Barnes ", "ZB"],
		["De la O", "O"],
		["👩‍🚀", "👩"],
		["", ""],
	])("%s", (name, initials) => expect(initialsOf(name)).toBe(initials));

	it("without an avatar, ActivityFeed and Table use them", () => {
		render(<ActivityFeed items={[{ author: "ada lovelace", text: "reservó" }]} />);
		render(<Sorted values={[{ name: "Hipatia de Alejandría" }]} column={{ type: "avatar" }} />);
		expect(screen.getByText("AL")).toBeTruthy();
		expect(screen.getByText("HA")).toBeTruthy();
	});
});
