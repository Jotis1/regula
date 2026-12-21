import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Container, CopyValue } from "../src/index.js";

const IBAN = "ES91 2100 0418 4502 0005 1332";

describe("CopyValue", () => {
	let writeText: ReturnType<typeof vi.fn>;
	beforeEach(() => {
		vi.useFakeTimers();
		writeText = vi.fn().mockResolvedValue(undefined);
		Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
	});
	afterEach(() => vi.useRealTimers());

	const press = (name = "Copiar") =>
		act(async () => {
			fireEvent.click(screen.getByRole("button", { name }));
		});
	const icon = () => screen.getByRole("button").querySelector("svg")?.outerHTML;

	it("copia el valor, enseña el check y vuelve al icono de copiar a los 1,5 s", async () => {
		render(<CopyValue value={IBAN} />);
		expect(screen.getByText(IBAN)).toBeTruthy();
		const before = icon();
		await press();
		expect(writeText).toHaveBeenCalledWith(IBAN);
		expect(icon()).not.toBe(before);
		act(() => vi.advanceTimersByTime(1500));
		expect(icon()).toBe(before);
	});

	it("enseña children y copia value, con otro nombre para el botón", async () => {
		render(
			<CopyValue value="ES9121000418450200051332" labels={{ copy: "Copiar IBAN" }}>
				{IBAN}
			</CopyValue>,
		);
		expect(screen.getByText(IBAN)).toBeTruthy();
		await press("Copiar IBAN");
		expect(writeText).toHaveBeenCalledWith("ES9121000418450200051332");
	});

	it("si la copia falla no enseña el check", async () => {
		writeText.mockRejectedValue(new Error("denied"));
		render(<CopyValue value={IBAN} />);
		const before = icon();
		await press();
		expect(icon()).toBe(before);
	});
});

describe("Container", () => {
	it("centra con el ancho y el padding de los tokens, y desde lg el de escritorio", () => {
		render(<Container data-testid="c">Hola</Container>);
		const c = screen.getByTestId("c");
		expect(c.tagName).toBe("DIV");
		for (const cls of [
			"mx-auto",
			"max-w-(--container-max-width-desktop)",
			"px-(--container-padding-mobile)",
			"lg:px-(--container-padding-desktop)",
		])
			expect(c.className).toContain(cls);
	});

	it("pinta la etiqueta de as y mezcla className", () => {
		render(
			<Container as="main" className="py-8">
				Hola
			</Container>,
		);
		const main = screen.getByRole("main");
		expect(main.className).toContain("py-8");
	});
});
