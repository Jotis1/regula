import { fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ActivityGauge, BarChart, LineChart, PieChart, RadarChart } from "../src/index.js";
import { wrapText } from "../src/internal/chart.js";
import { expectAccessibleInThemes } from "./helpers.js";

const labels = ["Ene", "Feb", "Mar", "Abr"];
const GREY = "var(--utility-neutral-500)";
const plain = (text?: string | null) => text?.replace(/\u00a0/g, " ");
const tip = (c: HTMLElement) => plain(c.querySelector("[data-chart-tip]")?.textContent);
const plot = () => screen.getByRole("application");
const cells = (c: HTMLElement) => [...c.querySelectorAll("td")].map((td) => plain(td.textContent));
/** Without motion, what is drawn is already the end of the change. */
const still = () => vi.stubGlobal("matchMedia", () => ({ matches: true }));

afterEach(() => vi.unstubAllGlobals());

describe("text in lines", () => {
	it.each([
		["Sala interior", 20, 2, ["Sala interior"]],
		["Reservado para grupos grandes", 16, 2, ["Reservado para", "grupos grandes"]],
		["Reservas de la terraza en fin de semana", 16, 2, ["Reservas de la", "terraza en fin…"]],
		["Restaurante", 7, 2, ["Restau-", "rante"]],
		["Restaurante", 7, 1, ["Restau…"]],
		["", 7, 2, [""]],
	])("%s in %d letters and %d lines", (text, chars, max, expected) => {
		expect(wrapText(text, chars, max)).toEqual(expected);
	});
});

describe("missing data", () => {
	it("the line stops, and the gap is read as «Sin datos»", async () => {
		const { container } = render(
			<LineChart categories={labels} series={[{ name: "Reservas", data: [40, null, 61, 70] }]} />,
		);
		const d = container.querySelector('path[fill="none"]')?.getAttribute("d") ?? "";
		expect(d.match(/M/g)).toHaveLength(2);
		expect(cells(container)).toEqual(["40", "Sin datos", "61", "70"]);
		await userEvent.tab();
		await userEvent.keyboard("{Home}{ArrowRight}");
		expect(tip(container)).toBe("FebSin datosReservas");
		expect(screen.getByText("Feb: Reservas Sin datos")).toBeTruthy();
	});

	it("a value between two gaps is a point, and the last one with data ends the line", () => {
		const { container } = render(
			<LineChart categories={labels} series={[{ data: [40, Number.NaN, 61] }]} interactive={false} />,
		);
		expect(container.querySelectorAll("[data-alone]")).toHaveLength(2);
		expect(container.querySelectorAll('circle[r="4.5"]')).toHaveLength(1);
	});

	it("measuring from a gap makes nothing up", async () => {
		render(<LineChart categories={labels} series={[{ name: "A", data: [null, 5, 9, 4] }]} />);
		await userEvent.tab();
		await userEvent.keyboard("{Home}{Shift>}{ArrowRight}{/Shift}");
		expect(screen.getByText(/De Ene a Feb/).textContent).toBe("De Ene a Feb: A Sin datos");
	});

	it("a real zero is a zero", () => {
		const { container } = render(<BarChart categories={["Ene", "Feb"]} series={[{ data: [0, null] }]} />);
		expect(cells(container)).toEqual(["0", "Sin datos"]);
	});

	it("bars: the sum and the mean count only what there is", () => {
		const { rerender } = render(
			<BarChart categories={labels} series={[{ data: [10, null, 30] }]} selected={[0, 1, 2]} />,
		);
		expect(screen.getByText("3 barras: 40").parentElement?.textContent).toBe("3 barras: 40. Media de 20");
		rerender(<BarChart categories={labels} series={[{ data: [10, null, 30] }]} selected={[2]} />);
		// Without data in February there is nothing to compare with
		expect(screen.getByText("Mar: 30").parentElement?.textContent).toBe("Mar: 30");
		rerender(<BarChart categories={labels} series={[{ data: [10, null, 30] }]} selected={[1]} />);
		expect(screen.getByText("Feb: Sin datos")).toBeTruthy();
	});

	it("the radar leaves that axis out of the polygon", () => {
		const { container } = render(<RadarChart axes={labels} series={[{ data: [1, null, 3, 4] }]} />);
		expect(container.querySelector("[data-series]")?.getAttribute("points")?.split(" ")).toHaveLength(3);
		expect(cells(container)).toEqual(["1", "Sin datos", "3", "4"]);
	});
});

describe("grouped bars", () => {
	const money = [
		{ name: "Ingresos", data: [2000, 2100, 2200] },
		{ name: "Gastos", data: [1500, 1700, 1400] },
	];

	it("each series on its own, with its change", () => {
		const { container, rerender } = render(
			<BarChart stacked={false} categories={labels} series={money} selected={[2]} />,
		);
		expect(screen.getByText(/Mar frente a Feb/).textContent).toBe(
			"Mar frente a Feb: Ingresos 2.200 (+100), Gastos 1.400 (-300)",
		);
		expect(container.textContent).not.toContain("3.600");
		rerender(<BarChart stacked={false} categories={labels} series={money} selected={[0, 2]} />);
		expect(screen.getByText(/2 barras/).textContent).toBe("2 barras: Ingresos 4.200, Gastos 2.900");
	});

	it("with one series in view, the summary is the usual one", async () => {
		render(<BarChart stacked={false} categories={labels} series={money} selected={[2]} />);
		await userEvent.click(screen.getByRole("button", { name: "Gastos" }));
		expect(screen.getByText("Mar: 2.200")).toBeTruthy();
	});
});

describe("horizontal bars", () => {
	const places = ["Terraza", "Sala", "Reservado para grupos grandes"];
	const series = [{ name: "Reservas", data: [120, -40, 65] }];

	it("44 px for each bar, unless the app gives a height", () => {
		const { rerender } = render(
			<BarChart orientation="horizontal" categories={["A", "B", "C", "D", "E"]} series={series} />,
		);
		expect(plot().style.height).toBe(`${4 + 5 * 44 + 28}px`);
		rerender(<BarChart orientation="horizontal" categories={places} series={series} height={300} />);
		expect(plot().style.height).toBe("300px");
	});

	it("up and down move through the bars, and Enter selects", async () => {
		const onSelect = vi.fn();
		const { container } = render(
			<BarChart orientation="horizontal" categories={places} series={series} onSelect={onSelect} />,
		);
		await userEvent.tab();
		await userEvent.keyboard("{ArrowUp}{Enter}");
		expect(onSelect).toHaveBeenLastCalledWith([1]);
		expect(tip(container)).toBe("Sala-40Reservas");
		await userEvent.keyboard("{ArrowDown}");
		expect(tip(container)).toContain("Reservado para grupos grandes");
	});

	it("the pointer chooses by its height, not by its width", () => {
		const { container } = render(
			<BarChart orientation="horizontal" categories={places} series={series} />,
		);
		plot().getBoundingClientRect = () => new DOMRect(0, 0, 640, 164);
		fireEvent.pointerMove(plot(), { clientX: 630, clientY: 10, pointerType: "mouse" });
		expect(tip(container)).toContain("Terraza");
	});

	it("the header of the names is the title of the vertical axis", () => {
		render(
			<BarChart
				orientation="horizontal"
				categories={places}
				series={series}
				axisLabels={{ x: "Mesas", y: "Zona" }}
			/>,
		);
		expect(screen.getByRole("columnheader", { name: "Zona" })).toBeTruthy();
	});
});

describe("more slices than colours", () => {
	const data = [40, 36, 5, 32, 28, 7, 24, 14, 10].map((value, i) => ({ name: `Zona ${i}`, value }));
	const slices = (c: HTMLElement) =>
		[...c.querySelectorAll("figure > div svg path")].map((p) => p.getAttribute("fill"));
	const rows = () => screen.getAllByRole("button").map((b) => plain(b.textContent));
	beforeEach(still);

	it("the five largest in their order, and the rest in «Otros»; the table has them all", () => {
		const { container } = render(<PieChart data={data} />);
		expect(rows()).toEqual([
			"Zona 04020 %",
			"Zona 13618 %",
			"Zona 33216 %",
			"Zona 42814 %",
			"Zona 62412 %",
			"Otros3618 %",
		]);
		expect(new Set(slices(container)).size).toBe(6);
		expect(slices(container).at(-1)).toBe(GREY);
		expect(cells(container)).toEqual(data.map((d) => String(d.value)));
	});

	it("opens and closes, moves the focus and does not select", async () => {
		const onSelect = vi.fn();
		const { container } = render(<PieChart data={data} onSelect={onSelect} />);
		await userEvent.click(screen.getByRole("button", { name: /^Otros/ }));
		expect(rows()).toEqual(["Volver", "Zona 253 %", "Zona 574 %", "Zona 7147 %", "Zona 8105 %"]);
		expect(document.activeElement?.textContent).toBe("Volver");
		expect(slices(container)).toHaveLength(4);
		expect(slices(container)).not.toContain(GREY);
		expect(onSelect).not.toHaveBeenCalled();
		await userEvent.click(screen.getByRole("button", { name: /^Zona 7/ }));
		expect(onSelect).toHaveBeenLastCalledWith(7);
		// The first Escape releases the slice; the second one goes back
		await userEvent.keyboard("{Escape}");
		expect(onSelect).toHaveBeenLastCalledWith(null);
		expect(screen.getByRole("button", { name: "Volver" })).toBeTruthy();
		await userEvent.keyboard("{Escape}");
		expect(rows()).toHaveLength(6);
		expect(document.activeElement?.textContent).toContain("Otros");
	});

	it("the focus moves too when the click arrives before the effects of the hover", async () => {
		const { container } = render(<PieChart data={data} />);
		const group = screen.getByRole("button", { name: /^Otros/ });
		// Without `act`, React draws and runs the effects at different times, as in a browser
		vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", false);
		const drawn = new Promise<void>((resolve) => {
			const seen = new MutationObserver(() => {
				seen.disconnect();
				group.click();
				resolve();
			});
			seen.observe(container, { subtree: true, childList: true, attributes: true });
		});
		group.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, pointerType: "mouse" }));
		await drawn;
		await vi.waitFor(() => expect(document.activeElement?.textContent).toBe("Volver"));
	});

	it("with a slice of inside selected it comes open, and going back marks «Otros»", async () => {
		const { rerender } = render(<PieChart data={data} selected={7} />);
		expect(screen.getByRole("button", { name: /^Zona 7/ }).getAttribute("aria-pressed")).toBe("true");
		rerender(<PieChart data={data} selected={0} />);
		expect(screen.getByRole("button", { name: /^Zona 0/ }).getAttribute("aria-pressed")).toBe("true");
	});

	it("without a list, with the keyboard and by pressing outside", async () => {
		render(<PieChart data={data} legend={false} />);
		await userEvent.tab();
		await userEvent.keyboard("{End}{Enter}");
		expect(screen.getByText("Zona 2, 5, 3 %")).toBeTruthy();
		await userEvent.keyboard("{Escape}{End}");
		expect(screen.getByText("Otros, 36, 18 %")).toBeTruthy();
		await userEvent.keyboard("{Enter}");
		fireEvent.pointerDown(document.body);
		plot().focus();
		await userEvent.keyboard("{End}");
		expect(screen.getByText("Otros, 36, 18 %")).toBeTruthy();
	});

	it("with six, all have their name and their colour", () => {
		const { container } = render(<PieChart data={data.slice(0, 6)} />);
		expect(rows()).toHaveLength(6);
		expect(screen.queryByText("Otros")).toBeNull();
		expect(new Set(slices(container)).size).toBe(6);
		// The grey is for the smallest
		expect(slices(container)[2]).toBe(GREY);
	});

	it("does not join slices that have their own colour", () => {
		const own = data.map((d, i) => ({ ...d, color: `rgb(${i}, 0, 0)` }));
		render(<PieChart data={own} />);
		expect(rows()).toHaveLength(9);
	});

	it("inside «Otros» there can be another one", async () => {
		const many = Array.from({ length: 14 }, (_, i) => ({ name: `Z${i}`, value: 100 - i }));
		render(<PieChart data={many} />);
		await userEvent.click(screen.getByRole("button", { name: /^Otros/ }));
		expect(rows()).toHaveLength(7);
		await userEvent.click(screen.getByRole("button", { name: /^Otros/ }));
		expect(rows()).toEqual(["Volver", "Z10907 %", "Z11897 %", "Z12887 %", "Z13877 %"]);
		await userEvent.click(screen.getByRole("button", { name: "Volver" }));
		await userEvent.click(screen.getByRole("button", { name: "Volver" }));
		expect(rows()[0]).toContain("Z0");
	});

	it("without JavaScript or with interactive={false}, «Otros» is one more slice", () => {
		const html = renderToString(<PieChart data={data} />);
		expect(html).toContain("Otros");
		expect(html).not.toContain("<button");
		render(<PieChart data={data} selected={7} interactive={false} />);
		expect(screen.getByText("Otros", { selector: "li span" })).toBeTruthy();
	});

	it("is accessible, closed and open", async () => {
		await expectAccessibleInThemes(<PieChart data={data} aria-label="Reservas por zona" />);
		await expectAccessibleInThemes(
			<PieChart data={data} defaultSelected={7} aria-label="Reservas por zona" />,
		);
	});
});

describe("without data", () => {
	it("says it, without a scale and without controls", () => {
		const { container } = render(
			<>
				<LineChart categories={[]} series={[]} />
				<BarChart categories={labels} series={[{ data: [null, null] }]} />
				<PieChart data={[{ name: "A", value: 0 }]} />
				<RadarChart axes={labels} series={[]} />
			</>,
		);
		const said = [...container.querySelectorAll("figure > div:not(.sr-only)")].filter((d) =>
			d.textContent?.includes("Sin datos"),
		);
		expect(said).toHaveLength(4);
		expect(container.querySelector("[data-scale], [tabindex], button")).toBeNull();
		expect(container.querySelector('text[text-anchor="end"]:not([data-label])')?.textContent).not.toMatch(
			/\d/,
		);
		expect(container.querySelector("[data-empty]")).toBeTruthy();
	});

	it("says what the app wants, and a zero in bars is data", () => {
		render(<BarChart categories={[]} series={[]} empty="Aún no hay reservas" />);
		expect(screen.getByText("Aún no hay reservas")).toBeTruthy();
		render(<BarChart categories={["Ene"]} series={[{ data: [0] }]} />);
		expect(screen.queryByText("Sin datos")).toBeNull();
	});
});

describe("warnings while developing", () => {
	it("a fourth ring and a sixth series, once each", () => {
		const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
		const rings = ["A", "B", "C", "D"].map((name) => ({ name, value: 20 }));
		const { rerender } = render(<ActivityGauge data={rings} />);
		rerender(<ActivityGauge data={rings} size="lg" />);
		expect(warn).toHaveBeenCalledTimes(1);
		expect(warn.mock.calls[0]?.[0]).toContain("ActivityGauge: it draws three rings");
		const six = Array.from({ length: 6 }, () => ({ data: [1] }));
		render(<BarChart categories={["Ene"]} series={six} />);
		expect(warn).toHaveBeenCalledTimes(2);
		expect(warn.mock.calls[1]?.[0]).toContain("more than five series");
		warn.mockRestore();
	});
});
