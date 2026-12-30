import { act, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
	ActivityGauge,
	BarChart,
	type ChartSeries,
	es,
	LineChart,
	PieChart,
	RadarChart,
	RegulaMessages,
} from "../src/index.js";
import { ticks } from "../src/internal/chart.js";
import { useTween } from "../src/internal/use-tween.js";
import { expectAccessibleInThemes } from "./helpers.js";

const labels = ["Ene", "Feb", "Mar", "Abr"];
const series = [
	{ name: "Hogar", data: [100, 200, 300, 400] },
	{ name: "Ocio", data: [10, 20, 30, 40] },
];
const EUR = { style: "currency", currency: "EUR" } as const;
/** `Intl` separates the unit with a non-breaking space. */
const plain = (text?: string | null) => text?.replace(/\u00a0/g, " ");
const tip = (c: HTMLElement) => plain(c.querySelector("[data-chart-tip]")?.textContent);
const plot = () => screen.getByRole("application");
/** jsdom does not measure: the box of the drawing is taken for granted, 640 px as on the server. */
const box = (el: HTMLElement, width = 640, height = 240) => {
	el.getBoundingClientRect = () => new DOMRect(0, 0, width, height);
	el.setPointerCapture = () => {};
};

const Probe = ({ v }: { v: number[] }) => <output>{useTween({ v }).v.map(Math.round).join()}</output>;

afterEach(() => vi.unstubAllGlobals());

describe("escala", () => {
	it.each([
		[0, 1284, [0, 500, 1000, 1500]],
		[0, 0, [0, 0.25, 0.5, 0.75, 1]],
		[-120, 340, [-200, 0, 200, 400]],
		[-5, 0, [-6, -4, -2, 0]],
		[0, 1, [0, 0.25, 0.5, 0.75, 1]],
		[-240, 180, [-400, -200, 0, 200]],
		[0, 0.3, [0, 0.1, 0.2, 0.3]],
		[50, 100, [0, 25, 50, 75, 100]],
	])("de %d a %d", (min, max, expected) => {
		expect(ticks(min, max)).toEqual(expected);
	});
});

describe("recorrer", () => {
	it("con el puntero: la columna entera responde, con todas las series y el total", () => {
		const { container } = render(<BarChart categories={labels} series={series} format={EUR} />);
		box(plot());
		fireEvent.pointerMove(plot(), { clientX: 630, clientY: 5, pointerType: "mouse" });
		expect(tip(container)).toBe("Abr400 €Hogar40 €Ocio440 €Total");
		fireEvent.pointerLeave(plot(), { pointerType: "mouse" });
		expect(tip(container)).toBeUndefined();
	});

	it("con el dedo: la burbuja se queda hasta que se toca fuera", () => {
		const { container } = render(<LineChart categories={labels} series={series} />);
		box(plot());
		fireEvent.pointerDown(plot(), { clientX: 630, pointerType: "touch" });
		fireEvent.pointerUp(plot(), { clientX: 630, pointerType: "touch" });
		fireEvent.pointerLeave(plot(), { pointerType: "touch" });
		expect(tip(container)).toContain("Abr");
		fireEvent.pointerDown(document.body);
		expect(tip(container)).toBeUndefined();
	});

	it("con el teclado: entra por el último, se mueve sin salirse y se anuncia", async () => {
		const { container } = render(<LineChart categories={labels} series={series} legend={false} />);
		await userEvent.tab();
		expect(document.activeElement).toBe(plot());
		await userEvent.keyboard("{ArrowRight}");
		expect(tip(container)).toContain("Abr");
		await userEvent.keyboard("{Home}{ArrowRight}");
		expect(tip(container)).toBe("Feb200Hogar20Ocio");
		expect(screen.getByText("Feb: Hogar 200, Ocio 20")).toBeTruthy();
	});

	it("el radar da la vuelta por los ejes", async () => {
		const { container } = render(<RadarChart axes={labels} series={series} legend={false} />);
		await userEvent.tab();
		await userEvent.keyboard("{ArrowLeft}");
		expect(tip(container)).toBe("Abr400Hogar40Ocio");
	});
});

describe("seleccionar", () => {
	it("barras: Intro selecciona, el resumen compara y suma, y Escape la quita", async () => {
		const onSelect = vi.fn();
		render(
			<BarChart categories={labels} series={series} legend={false} format={EUR} onSelect={onSelect} />,
		);
		expect(screen.getByText("Pulsa una barra para seleccionarla.")).toBeTruthy();
		await userEvent.tab();
		await userEvent.keyboard("{Enter}");
		expect(onSelect).toHaveBeenLastCalledWith([3]);
		expect(plain(screen.getByText("Abr: 440 €").parentElement?.textContent)).toBe(
			"Abr: 440 €. 110 € más que en Mar",
		);
		await userEvent.keyboard("{ArrowLeft} ");
		expect(onSelect).toHaveBeenLastCalledWith([2, 3]);
		expect(plain(screen.getByText("2 barras: 770 €").parentElement?.textContent)).toBe(
			"2 barras: 770 €. Media de 385 €",
		);
		await userEvent.keyboard("{Escape}");
		expect(onSelect).toHaveBeenLastCalledWith([]);
	});

	it("barras controladas: manda el padre", () => {
		const { rerender } = render(<BarChart categories={labels} series={series} selected={[0]} />);
		expect(screen.getByText("Ene: 110")).toBeTruthy();
		box(plot());
		fireEvent.pointerDown(plot(), { clientX: 630 });
		fireEvent.pointerUp(plot(), { clientX: 630 });
		expect(screen.getByText("Ene: 110")).toBeTruthy();
		rerender(<BarChart categories={labels} series={series} selected={[1]} />);
		expect(screen.getByText("Feb: 220")).toBeTruthy();
	});

	it("circular: pulsar la fija, y otra vez la suelta", async () => {
		const onSelect = vi.fn();
		const data = [
			{ name: "Hogar", value: 75 },
			{ name: "Ocio", value: 25 },
		];
		render(<PieChart data={data} onSelect={onSelect} />);
		const ocio = screen.getByRole("button", { name: /Ocio/ });
		await userEvent.click(ocio);
		expect(onSelect).toHaveBeenLastCalledWith(1);
		expect(ocio.getAttribute("aria-pressed")).toBe("true");
		await userEvent.click(ocio);
		expect(onSelect).toHaveBeenLastCalledWith(null);
	});

	it("anillos sin leyenda: el dibujo recibe el foco y el centro enseña el anillo", async () => {
		const onSelect = vi.fn();
		render(
			<ActivityGauge
				data={[
					{ name: "Móvil", value: 72 },
					{ name: "Tableta", value: 38 },
				]}
				label="Activos"
				value="1.000"
				onSelect={onSelect}
			/>,
		);
		expect(screen.getByText("1.000")).toBeTruthy();
		await userEvent.tab();
		await userEvent.keyboard("{ArrowRight}");
		expect(screen.queryByText("1.000")).toBeNull();
		expect(screen.getByText("Tableta, 38 %")).toBeTruthy();
		await userEvent.keyboard("{Enter}");
		expect(onSelect).toHaveBeenLastCalledWith(1);
	});
});

describe("medir y ampliar", () => {
	it("arrastrar mide, avisa al soltar y se puede ampliar y volver", async () => {
		const onSelect = vi.fn();
		const { container } = render(
			<LineChart categories={labels} series={series} format={EUR} onSelect={onSelect} />,
		);
		box(plot());
		fireEvent.pointerDown(plot(), { clientX: 630 });
		fireEvent.pointerMove(plot(), { clientX: 300 });
		expect(onSelect).not.toHaveBeenCalled();
		fireEvent.pointerUp(plot(), { clientX: 300 });
		expect(onSelect).toHaveBeenLastCalledWith([1, 3]);
		expect(plain(screen.getByText(/De Feb a Abr/).textContent)).toBe(
			"De Feb a Abr: Hogar +200 € (+100 %), Ocio +20 € (+100 %)",
		);
		await userEvent.click(screen.getByRole("button", { name: "Ampliar tramo" }));
		const names = () =>
			[...container.querySelectorAll('text[text-anchor="middle"]')].map((t) => t.textContent);
		expect(names()).toEqual(["Feb", "Mar", "Abr"]);
		expect(document.activeElement).toBe(plot());
		await userEvent.click(screen.getByRole("button", { name: "Ver todo" }));
		expect(names()).toEqual(labels);
	});

	it("con Mayús y las flechas, y desde cero no inventa un porcentaje", async () => {
		const onSelect = vi.fn();
		render(
			<LineChart
				categories={labels}
				series={[{ name: "Altas", data: [0, 5, 9, 4] }]}
				onSelect={onSelect}
			/>,
		);
		await userEvent.tab();
		await userEvent.keyboard("{Home}{Shift>}{ArrowRight}{ArrowRight}{/Shift}");
		expect(onSelect).toHaveBeenLastCalledWith([0, 2]);
		expect(screen.getByText(/De Ene a Mar/).textContent).toBe("De Ene a Mar: Altas +9");
	});
});

describe("leyenda", () => {
	it("oculta una serie, la escala se ajusta y siempre queda una", async () => {
		vi.stubGlobal("matchMedia", () => ({ matches: true }));
		const { container } = render(<LineChart categories={labels} series={series} />);
		const top = () =>
			[...container.querySelectorAll('text[text-anchor="end"]')].map((t) => t.textContent).at(-1);
		expect(top()).toBe("400");
		await userEvent.click(screen.getByRole("button", { name: "Hogar" }));
		expect(screen.getByRole("button", { name: "Hogar" }).getAttribute("aria-pressed")).toBe("false");
		expect(top()).toBe("40");
		await userEvent.click(screen.getByRole("button", { name: "Ocio" }));
		expect(screen.getByRole("button", { name: "Ocio" }).getAttribute("aria-pressed")).toBe("true");
	});

	const pressed = () =>
		[...document.querySelectorAll("li button[aria-pressed]")].map(
			(b) => `${b.textContent}:${b.getAttribute("aria-pressed")}`,
		);
	const all = ["Hogar", "Ocio", "Viajes"];

	it.each([
		["BarChart", (s: ChartSeries[]) => <BarChart categories={labels} series={s} />],
		["RadarChart", (s: ChartSeries[]) => <RadarChart axes={labels} series={s} />],
	])("%s: lo oculto sigue a su serie cuando llegan otras", async (_name, chart) => {
		const make = (names: string[]) => chart(names.map((name) => ({ name, data: [1, 2, 3, 4] })));
		const { rerender } = render(make(all));
		await userEvent.click(screen.getByRole("button", { name: "Ocio" }));
		rerender(make(["Ocio", "Viajes"]));
		expect(pressed()).toEqual(["Ocio:false", "Viajes:true"]);
		// If only the hidden one is left, it is shown, and it can be hidden again when there are more
		rerender(make(["Ocio"]));
		rerender(make(all));
		expect(pressed()).toEqual(["Hogar:true", "Ocio:false", "Viajes:true"]);
		// Hiding another one while it is missing does not forget it
		rerender(make(["Hogar", "Viajes"]));
		await userEvent.click(screen.getByRole("button", { name: "Hogar" }));
		rerender(make(all));
		expect(pressed()).toEqual(["Hogar:false", "Ocio:false", "Viajes:true"]);
	});

	it("sin nombre o con uno repetido, cada serie se oculta por su cuenta", async () => {
		render(
			<BarChart
				categories={labels}
				series={[{ name: "A", data: [1] }, { name: "A", data: [2] }, { data: [3] }]}
				legend
			/>,
		);
		await userEvent.click(screen.getAllByRole("button", { name: "A" })[1] as HTMLElement);
		expect(pressed()).toEqual(["A:true", "A:false", "Serie 3:true"]);
	});
});

describe("selección al cambiar de datos", () => {
	it("una barra que ya no existe no atenúa las demás ni sale en onSelect", async () => {
		const onSelect = vi.fn();
		const chart = (n: number) => (
			<BarChart
				categories={labels.slice(0, n)}
				series={series}
				defaultSelected={[3]}
				onSelect={onSelect}
			/>
		);
		const { container, rerender } = render(chart(4));
		const opacities = () =>
			new Set(
				[...container.querySelectorAll("[data-bar] path[opacity]")].map((p) =>
					p.getAttribute("opacity"),
				),
			);
		expect(opacities()).toEqual(new Set(["0.3", "1"]));
		rerender(chart(2));
		expect(opacities()).toEqual(new Set(["1"]));
		plot().focus();
		await userEvent.keyboard("{Home}{Enter}");
		expect(onSelect).toHaveBeenLastCalledWith([0]);
	});
});

describe("animación", () => {
	const frames = () => {
		let now = 0;
		let queue: FrameRequestCallback[] = [];
		vi.stubGlobal("requestAnimationFrame", (f: FrameRequestCallback) => queue.push(f));
		vi.stubGlobal("cancelAnimationFrame", () => {
			queue = [];
		});
		vi.stubGlobal("performance", { now: () => now });
		return (ms: number) =>
			act(() => {
				now += ms;
				const run = queue;
				queue = [];
				for (const f of run) f(now);
			});
	};
	const shown = () => Number(screen.getByRole("status").textContent);

	it("no anima al cargar; al cambiar va de lo que se ve a lo nuevo, y se interrumpe sin saltos", () => {
		const tick = frames();
		const { rerender } = render(<Probe v={[0]} />);
		expect(shown()).toBe(0);
		rerender(<Probe v={[100]} />);
		expect(shown()).toBe(0);
		tick(130);
		const half = shown();
		expect(half).toBeGreaterThan(50);
		expect(half).toBeLessThan(100);
		rerender(<Probe v={[0]} />);
		expect(shown()).toBe(half);
		tick(260);
		expect(shown()).toBe(0);
	});

	it("con movimiento reducido, o si cambia la cantidad de datos, el cambio es inmediato", () => {
		frames();
		const { rerender } = render(<Probe v={[0]} />);
		rerender(<Probe v={[1, 2]} />);
		expect(screen.getByRole("status").textContent).toBe("1,2");
		vi.stubGlobal("matchMedia", () => ({ matches: true }));
		rerender(<Probe v={[5, 6]} />);
		expect(screen.getByRole("status").textContent).toBe("5,6");
	});
});

describe("dibujo", () => {
	const paths = (c: HTMLElement) => [...c.querySelectorAll('[data-bar="0"] path[fill]')];

	it("de apiladas a agrupadas: cada serie acaba en su sitio", () => {
		vi.stubGlobal("matchMedia", () => ({ matches: true }));
		const { container, rerender } = render(<BarChart categories={labels} series={series} />);
		const starts = () => new Set(paths(container).map((p) => p.getAttribute("d")?.split(" ")[0])).size;
		expect(starts()).toBe(1);
		rerender(<BarChart categories={labels} series={series} stacked={false} />);
		expect(starts()).toBe(2);
		expect(container.querySelector("clipPath")).toBeNull();
	});

	it("una porción a cero no se dibuja, y una del 0,1 % sí, con su valor en la lista", () => {
		const data = [
			{ name: "Hogar", value: 999 },
			{ name: "Nada", value: 0 },
			{ name: "Mínima", value: 1 },
		];
		const { container } = render(<PieChart data={data} />);
		expect(container.querySelectorAll("svg path")).toHaveLength(2);
		expect(plain(screen.getByRole("button", { name: /Mínima/ }).textContent)).toBe("Mínima10,1 %");
	});

	it("al ocultar una serie, el resumen de lo seleccionado se recalcula sin ella", async () => {
		render(<BarChart categories={labels} series={series} defaultSelected={[3]} />);
		expect(screen.getByText("Abr: 440")).toBeTruthy();
		await userEvent.click(screen.getByRole("button", { name: "Ocio" }));
		expect(screen.getByText("Abr: 400")).toBeTruthy();
	});
});

describe("datos y formato", () => {
	it("ActivityGauge: un valor que no es un número sale como cero, también con format", () => {
		const { container } = render(
			<ActivityGauge data={[{ name: "A", value: Number.NaN }]} format={{}} legend="right" />,
		);
		expect(container.textContent).not.toContain("NaN");
		expect(container.querySelector("td")?.textContent).toBe("0");
	});

	it("RadarChart: con max a cero, la misma escala que sin max y sin claves repetidas", () => {
		const error = vi.spyOn(console, "error").mockImplementation(() => {});
		const scale = (max?: number) => {
			const { container, unmount } = render(
				<RadarChart axes={labels} max={max} series={[{ data: [0, 0, 0, 0] }]} />,
			);
			const texts = [...container.querySelectorAll("[data-scale]")].map((t) => t.textContent);
			unmount();
			return texts;
		};
		expect(scale(0)).toEqual(scale());
		expect(error).not.toHaveBeenCalled();
		error.mockRestore();
	});

	it("sin format, los separadores del idioma del catálogo", () => {
		const cell = (locale: string) => {
			const { container, unmount } = render(
				<RegulaMessages messages={{ ...es, locale }}>
					<BarChart categories={["Ene"]} series={[{ data: [1284.5] }]} />
				</RegulaMessages>,
			);
			const text = container.querySelector("td")?.textContent;
			unmount();
			return text;
		};
		expect(cell("es-ES")).toBe("1.284,5");
		expect(cell("en-US")).toBe("1,284.5");
	});

	it("avisa en desarrollo si la función se ha perdido por el camino", () => {
		const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
		render(<BarChart categories={labels} series={series} format={null as never} />);
		expect(warn.mock.calls[0]?.[0]).toContain("Intl.NumberFormat");
		warn.mockRestore();
	});

	it("vacías, a cero, con negativos o con huecos, ningún número roto en el dibujo", () => {
		const { container } = render(
			<>
				<LineChart categories={[]} series={[]} />
				<BarChart categories={[]} series={[]} />
				<PieChart data={[]} />
				<PieChart data={[{ name: "A", value: 0 }]} />
				<RadarChart axes={[]} series={[]} />
				<ActivityGauge data={[{ name: "A", value: Number.NaN }]} />
				<BarChart categories={labels} series={[{ data: [-5, 3] }, { data: [2, -8, 0, 1] }]} />
				<LineChart categories={labels} series={[{ data: [-5, Number.NaN, 3] }]} />
			</>,
		);
		expect(container.innerHTML).not.toMatch(/NaN|Infinity|undefined/);
	});

	it("si desaparecen datos, lo que apuntaba a ellos se olvida", () => {
		const { rerender, container } = render(
			<LineChart categories={labels} series={series} defaultSelected={[2, 3]} marker={{ index: 3 }} />,
		);
		rerender(<LineChart categories={["Ene"]} series={[{ data: [1] }]} />);
		expect(container.querySelector("[data-range]")).toBeNull();
		expect(container.innerHTML).not.toMatch(/NaN|undefined/);
	});
});

describe("accesibles", () => {
	it("interactive={false}: solo el dibujo, sin nada que reciba el foco", async () => {
		const ui = (
			<>
				<BarChart categories={labels} series={series} interactive={false} />
				<PieChart data={[{ name: "A", value: 1 }]} interactive={false} />
				<RadarChart axes={labels} series={series} interactive={false} />
			</>
		);
		const { container, unmount } = render(ui);
		expect(container.querySelector("button, [tabindex], [aria-live]")).toBeNull();
		expect(screen.getAllByRole("img")).toHaveLength(3);
		unmount();
		await expectAccessibleInThemes(ui);
	});

	it("axe con todo encendido", async () => {
		await expectAccessibleInThemes(
			<>
				<BarChart categories={labels} series={series} defaultSelected={[1, 2]} aria-label="Uno" />
				<LineChart categories={labels} series={series} defaultSelected={[0, 2]} aria-label="Dos" />
				<PieChart data={[{ name: "A", value: 1 }]} defaultSelected={0} aria-label="Tres" />
				<ActivityGauge data={[{ name: "A", value: 1 }]} aria-label="Cuatro" />
				<RadarChart axes={labels} series={series} aria-label="Cinco" />
			</>,
		);
	});
});
