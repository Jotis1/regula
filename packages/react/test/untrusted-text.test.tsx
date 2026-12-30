// Textos que puede haber escrito otra persona (change harden-components)
import { fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { highlight } from "../src/components/CodeSnippet.js";
import {
	ActivityGauge,
	BarChart,
	ChartLegend,
	CodeSnippet,
	LineChart,
	PieChart,
	RadarChart,
	StreamAlert,
	StreamEvents,
	type StreamEventType,
	SubscribeCard,
	VideoPlayer,
} from "../src/index.js";
import { seriesColor } from "../src/internal/chart.js";

describe("CodeSnippet: resaltado que no bloquea", () => {
	// El límite deja sitio a una máquina cargada: lo lineal tarda décimas, y releer el resto en cada apertura, más de 5 s
	it.each([
		["comentarios", "/* "],
		["cadenas", "\\'"],
		["cadenas escapadas hasta el final", "'\\"],
		["las tres comillas", "'\"`\\\n"],
	])("400 KB de %s sin cerrar tardan menos de 2 s", (_, piece) => {
		const code = piece.repeat(400_000 / piece.length);
		const start = performance.now();
		highlight(code);
		expect(performance.now() - start).toBeLessThan(2_000);
	});

	it("lo que no se cierra llega hasta el final, sin perder texto", () => {
		const code = "const a = 1; /* sin cerrar\nconst b = 'x'";
		const { container } = render(<CodeSnippet code={code} />);
		expect(container.querySelector("code")?.textContent).toBe(code);
		expect(container.querySelector("code .text-utility-green-700")?.textContent).toBe(
			"/* sin cerrar\nconst b = 'x'",
		);
	});
});

describe("Gráficas: el color de una serie es solo un color", () => {
	const labels = ["Ene", "Feb", "Mar"];
	const charts = (color: string) => [
		<BarChart key="b" categories={labels} series={[{ name: "A", data: [1, 2, 3], color }]} legend />,
		<LineChart key="l" categories={labels} series={[{ name: "A", data: [1, 2, 3], color }]} legend />,
		<RadarChart key="r" axes={labels} series={[{ name: "A", data: [1, 2, 3], color }]} legend="right" />,
		<PieChart key="p" data={[{ name: "A", value: 1, color }]} />,
		<ActivityGauge key="g" data={[{ name: "A", value: 1, max: 2, color }]} legend="right" />,
		<ChartLegend key="c" series={[{ name: "A", color }]} />,
	];

	it.each(["red;position:fixed", "url(https://example.com/x.png)", "URL(x)", "red}a{b"])(
		"%s sale con el color de la paleta",
		(color) => {
			for (const chart of charts(color)) {
				const html = renderToStaticMarkup(chart);
				expect(html).not.toContain(color);
				expect(html).toContain("var(--utility-brand-600)");
			}
		},
	);

	it.each(["var(--utility-sky-500)", "#ff0000", "rgb(1 2 3 / 50%)", "oklch(0.7 0.1 200)"])(
		"%s se respeta",
		(color) => {
			for (const chart of charts(color)) expect(renderToStaticMarkup(chart)).toContain(color);
			expect(seriesColor(0, color)).toBe(color);
		},
	);

	it("la burbuja no pinta un degradado como fondo", () => {
		const { container } = render(
			<ChartLegend series={[{ name: "A", color: "linear-gradient(red, blue)" }]} />,
		);
		expect(container.querySelector("li span")?.getAttribute("style") ?? "").not.toContain("gradient");
	});
});

describe("Gráficas: datos casi cero", () => {
	it.each([
		[5e-324, -5e-324],
		[5e-324, 0],
		[1e-323, -1e-323],
	])("%d y %d se pintan como cero", (a, b) => {
		for (const Chart of [BarChart, LineChart]) {
			const { container, unmount } = render(
				<Chart categories={["Ene", "Feb"]} series={[{ name: "A", data: [a, b] }]} />,
			);
			expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
			unmount();
		}
	});
});

describe("VideoPlayer: el póster es solo una imagen", () => {
	it("no puede añadir estilos en el servidor", () => {
		const poster = "/a.jpg);position:fixed;background:url(/b.jpg";
		const { container } = render(<VideoPlayer poster={poster} duration={10} />);
		expect(container.querySelector("img")?.getAttribute("src")).toBe(poster);
		expect(container.querySelector("img")?.getAttribute("alt")).toBe("");
		const html = renderToStaticMarkup(<VideoPlayer poster={poster} duration={10} />);
		expect(html.match(/style="[^"]*"/g)?.join()).not.toContain("position");
	});
});

describe("SubscribeCard: el correo no va en la dirección", () => {
	it("sin JavaScript se envía por POST", () => {
		expect(renderToStaticMarkup(<SubscribeCard />)).toMatch(/<form [^>]*method="post"/);
	});

	it("con JavaScript sigue llamando a onSubscribe", () => {
		let got = "";
		render(<SubscribeCard onSubscribe={(email) => (got = email)} />);
		fireEvent.change(screen.getByRole("textbox"), { target: { value: "a@example.com" } });
		fireEvent.submit(screen.getByRole("textbox").closest("form") as HTMLFormElement);
		expect(got).toBe("a@example.com");
	});
});

describe("Stream: un evento de un tipo desconocido", () => {
	it.each(["hype-train", "constructor"])("%s pinta la fila de reserva y las demás siguen", (type) => {
		render(
			<StreamEvents
				items={[
					{ type: type as StreamEventType, user: "ana" },
					{ type: "raid", user: "luis", amount: 12 },
				]}
			/>,
		);
		expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual([
			"anaNuevo seguidor",
			"luisRaid entrante - 12",
		]);
		const { container } = render(<StreamAlert type={type as StreamEventType} user="ana" />);
		expect(container.textContent).toBe("ana nuevo seguidor");
	});
});
