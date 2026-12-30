import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import {
	ColorPicker,
	InlineCTA,
	Message,
	MetricCard,
	PageHeader,
	SectionHeader,
	Table,
} from "../src/index.js";

const field = <input aria-label="Nota" />;

describe("one look per component", () => {
	it("a footer does not change the rest of a MetricCard", () => {
		render(
			<>
				<MetricCard label="Gasto" value="10 €" />
				<MetricCard label="Ahorro" value="20 €" footer="Ver informe" />
			</>,
		);
		const [a, b] = ["10 €", "20 €"].map((text) => screen.getByText(text));
		expect(a?.className).toBe(b?.className);
		expect(screen.getByText("Gasto").className).toBe(screen.getByText("Ahorro").className);
		expect(a?.parentElement?.className).toBe(b?.parentElement?.className);
	});

	const table = (selection?: "checkbox") => (
		<Table
			aria-label="Gastos"
			selection={selection}
			columns={[{ key: "name", label: "Concepto", render: () => field }]}
			rows={[{ id: "a" }]}
		/>
	);
	it.each<[string, ReactElement, ReactElement]>([
		["Table with selection", table(), table("checkbox")],
		[
			"Message with its first reaction",
			<Message key="m" author="Ada">
				{field}
			</Message>,
			<Message key="m" author="Ada" reactions={[{ emoji: "+1", count: 1 }]}>
				{field}
			</Message>,
		],
		[
			"PageHeader with a banner",
			<PageHeader key="p" title="Gastos">
				{field}
			</PageHeader>,
			<PageHeader key="p" title="Gastos" banner>
				{field}
			</PageHeader>,
		],
		[
			"SectionHeader with a menu",
			<SectionHeader key="s" title="Gastos">
				{field}
			</SectionHeader>,
			<SectionHeader key="s" title="Gastos" menu={<button type="button">Más</button>}>
				{field}
			</SectionHeader>,
		],
	])("%s keeps what was written", async (_, before, after) => {
		const { rerender } = render(before);
		await userEvent.type(screen.getByRole("textbox", { name: "Nota" }), "hola");
		rerender(after);
		expect((screen.getByRole("textbox", { name: "Nota" }) as HTMLInputElement).value).toBe("hola");
	});

	it("InlineCTA with an image and no type shows it", () => {
		const { container } = render(<InlineCTA title="Novedades" image="/foto.jpg" imageAlt="Foto" />);
		expect(container.querySelector("img")?.getAttribute("alt")).toBe("Foto");
	});

	it("the temperature of an image also goes to the cold side", async () => {
		Object.assign(URL, { createObjectURL: () => "blob:foto", revokeObjectURL: () => {} });
		const { container } = render(<ColorPicker type="image" />);
		const file = new File(["png"], "foto.png", { type: "image/png" });
		await userEvent.upload(screen.getByLabelText("Haz clic para subir"), file);
		const preview = () => container.querySelector<HTMLElement>("[style*='blob:foto']")?.style.filter;
		screen.getByRole("slider", { name: "Temperatura" }).focus();
		await userEvent.keyboard("{ArrowRight}");
		expect(preview()).toContain("sepia(0.005)");
		await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
		const cold = container.querySelector("filter");
		expect(preview()).toMatch(/url\("?#.+-cold"?\)/);
		expect(cold?.innerHTML).toContain("0.995 0 0");
	});
});
