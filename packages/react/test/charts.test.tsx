import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
	ActivityGauge,
	BarChart,
	ChartLegend,
	formatNumber,
	LineChart,
	PieChart,
	RadarChart,
} from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const PALETTE = [
	"var(--utility-brand-600)",
	"var(--utility-pink-500)",
	"var(--utility-sky-500)",
	"var(--utility-orange-500)",
	"var(--utility-purple-400)",
];
const labels = ["Ago", "Sep", "Oct"];
const three = [
	{ name: "Gastos", data: [1240, 1060, 1284] },
	{ name: "Presupuesto", data: [1100, 1200, 1200] },
	{ name: "Ahorro", data: [300, 420, 380] },
];
const euros = (v: number) => `${formatNumber(v)} €`;
const dots = (c: HTMLElement) =>
	[...c.querySelectorAll("li span[aria-hidden]")].map((s) => (s as HTMLElement).style.backgroundColor);

describe("frontera servidor", () => {
	it("sin JavaScript son un dibujo con su tabla: ni botones, ni foco, ni anuncios", () => {
		const html = renderToString(
			<>
				<LineChart categories={labels} series={three} />
				<BarChart categories={labels} series={three} />
				<PieChart data={[{ name: "Hogar", value: 700 }]} />
				<ActivityGauge data={[{ name: "Móvil", value: 72 }]} legend="right" />
				<RadarChart axes={labels} series={three} />
			</>,
		);
		expect(html.match(/<table/g)).toHaveLength(5);
		expect(html.match(/role="img"/g)).toHaveLength(5);
		expect(html).not.toMatch(/<button|tabindex|Pulsa una barra|Arrastra/i);
	});

	it("se pintan en servidor, con format, sin avisos", () => {
		const error = vi.spyOn(console, "error").mockImplementation(() => {});
		const html = renderToString(
			<>
				<LineChart categories={labels} series={three} format={euros} />
				<BarChart categories={labels} series={three} />
				<PieChart data={[{ name: "Hogar", value: 700 }]} center="700 €" />
			</>,
		);
		expect(html).toContain("1.500 €");
		expect(html).toContain("700 €");
		expect(error).not.toHaveBeenCalled();
		error.mockRestore();
	});
});

describe("LineChart", () => {
	it("tres series sin legend: los tres primeros colores de la paleta y leyenda", () => {
		const { container } = render(<LineChart categories={labels} series={three} />);
		const lines = [...container.querySelectorAll('path[fill="none"]')].map((p) =>
			p.getAttribute("stroke"),
		);
		// They are painted in reverse: the first one ends up on top
		expect(lines).toEqual(PALETTE.slice(0, 3).reverse());
		expect(screen.getByRole("list")).toBeTruthy();
		expect(dots(container)).toEqual(PALETTE.slice(0, 3));
		expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual([
			"Gastos",
			"Presupuesto",
			"Ahorro",
		]);
	});

	it("leyenda por defecto desde dos series; legend la fuerza o la quita", () => {
		const { rerender } = render(<LineChart categories={labels} series={three.slice(0, 1)} />);
		expect(screen.queryByRole("list")).toBeNull();
		rerender(<LineChart categories={labels} series={three.slice(0, 2)} />);
		expect(screen.getByRole("list")).toBeTruthy();
		rerender(<LineChart categories={labels} series={three} legend={false} />);
		expect(screen.queryByRole("list")).toBeNull();
		rerender(<LineChart categories={labels} series={three.slice(0, 1)} legend />);
		expect(screen.getByRole("list")).toBeTruthy();
	});

	it("aria-label por defecto y propio; color propio de una serie", () => {
		const { container, rerender } = render(<LineChart categories={labels} series={three} />);
		expect(screen.getByRole("application", { name: "Gráfica de líneas" })).toBeTruthy();
		rerender(
			<LineChart
				aria-label="Gastos de agosto a octubre"
				categories={labels}
				series={[{ name: "Gastos", data: [1, 2, 3], color: "var(--utility-sky-500)" }]}
			/>,
		);
		expect(screen.getByRole("application", { name: "Gastos de agosto a octubre" })).toBeTruthy();
		expect(container.querySelector('path[fill="none"]')?.getAttribute("stroke")).toBe(
			"var(--utility-sky-500)",
		);
	});

	it("escala desde cero hasta un techo redondo, con format en el eje", () => {
		const { container } = render(<LineChart categories={labels} series={three} format={euros} />);
		const ticks = [...container.querySelectorAll('text[text-anchor="end"]')].map((t) => t.textContent);
		expect(ticks).toEqual(["0 €", "500 €", "1.000 €", "1.500 €"]);
	});

	it("área solo bajo la primera serie, y se puede quitar", () => {
		const { container, rerender } = render(<LineChart categories={labels} series={three} />);
		expect(container.querySelectorAll("[data-area]")).toHaveLength(1);
		rerender(<LineChart categories={labels} series={three} area={false} />);
		expect(container.querySelectorAll("[data-area]")).toHaveLength(0);
	});

	it("axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(<LineChart categories={labels} series={three} format={euros} />);
	});
});

describe("BarChart", () => {
	const paths = (c: HTMLElement) => [...c.querySelectorAll('[data-bar="0"] path[fill]')];

	it("apiladas por defecto: una sola forma por etiqueta, con los colores en orden", () => {
		const { container } = render(<BarChart categories={labels} series={three} format={euros} />);
		expect(screen.getByRole("application", { name: "Gráfica de barras" })).toBeTruthy();
		expect(container.querySelectorAll("[data-bar]")).toHaveLength(3);
		expect(container.querySelectorAll('[data-bar="0"] clipPath')).toHaveLength(1);
		expect(paths(container).map((p) => p.getAttribute("fill"))).toEqual(PALETTE.slice(0, 3));
		// They all start at the same x
		expect(new Set(paths(container).map((p) => p.getAttribute("d")?.split(" ")[0])).size).toBe(1);
	});

	it("agrupadas con stacked={false}: cada serie en su sitio y sin recorte común", () => {
		const { container } = render(<BarChart categories={labels} series={three} stacked={false} />);
		expect(container.querySelectorAll("clipPath")).toHaveLength(0);
		expect(new Set(paths(container).map((p) => p.getAttribute("d")?.split(" ")[0])).size).toBe(3);
	});

	it("axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(<BarChart categories={labels} series={three} />);
	});
});

describe("PieChart", () => {
	const data = [
		{ name: "Hogar", value: 700 },
		{ name: "Ocio", value: 210 },
		{ name: "Transporte", value: 95 },
		{ name: "Suscripciones", value: 62 },
		{ name: "Otros", value: 217 },
	];

	it("una porción por dato con la paleta, centro y leyenda en columna siempre", () => {
		const { container } = render(<PieChart data={data} center="1.284 €" format={euros} />);
		expect(screen.getByRole("table", { name: "Gráfica circular" })).toBeTruthy();
		const slices = [...container.querySelectorAll("svg path")];
		expect(slices.map((p) => p.getAttribute("fill"))).toEqual(PALETTE.slice(0, 5));
		expect(screen.getByText("1.284 €")).toBeTruthy();
		expect(screen.getAllByRole("button").map((b) => b.textContent?.replace(/\u00a0/g, " "))).toEqual([
			"Hogar700 €55 %",
			"Ocio210 €16 %",
			"Transporte95 €7 %",
			"Suscripciones62 €5 %",
			"Otros217 €17 %",
		]);
		expect(dots(container)).toEqual(PALETTE.slice(0, 5));
	});

	it("tarta con hole={0}, anillo con un solo dato y leyenda opcional", () => {
		const { container, rerender } = render(<PieChart data={data} hole={0} legend={false} />);
		expect(container.querySelector("svg path")?.getAttribute("d")).toContain("L100 100Z");
		expect(screen.queryByRole("list")).toBeNull();
		rerender(<PieChart data={[{ name: "Todo", value: 1 }]} size={100} />);
		const ring = container.querySelector("svg circle") as SVGCircleElement;
		expect(ring.getAttribute("stroke-width")).toBe("20");
	});

	it("axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<PieChart data={data} center="1.284 €" aria-label="Gasto por categoría" />,
		);
	});
});

describe("ChartLegend", () => {
	it("punto de color y nombre; colores por posición o propios; en columna con vertical", () => {
		const { container, rerender } = render(
			<ChartLegend
				series={[{ name: "Gastos" }, { name: "Ahorro", color: "var(--utility-pink-500)" }]}
			/>,
		);
		expect(dots(container)).toEqual([PALETTE[0], "var(--utility-pink-500)"]);
		expect(screen.getByRole("list").className).toContain("flex-wrap");
		rerender(<ChartLegend vertical series={[{ name: "Gastos" }]} />);
		expect(screen.getByRole("list").className).toContain("flex-col");
	});

	it("axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<ChartLegend series={[{ name: "Gastos" }, { name: "Presupuesto" }]} />,
		);
	});
});
