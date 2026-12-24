import { act, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AnimatedNumber, Button, Modal, RegulaMessages } from "../src/index.js";

const EUR = { style: "currency", currency: "EUR" } as const;
const text = (el: Element) => el.textContent?.replace(/\s/g, " ");
const frames = (ms: number) => act(() => vi.advanceTimersByTime(ms));

beforeEach(() =>
	vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"] }),
);
afterEach(() => {
	vi.useRealTimers();
	vi.unstubAllGlobals();
});

describe("AnimatedNumber", () => {
	it("en el servidor ya lleva la cifra final, con opciones, con función y con el idioma de la app", () => {
		expect(renderToString(<AnimatedNumber value={1284.5} format={EUR} />).replace(/\s/g, " ")).toBe(
			"<span>1.284,50 €</span>",
		);
		expect(renderToString(<AnimatedNumber value={3} format={(v) => `${v} días`} />)).toBe(
			"<span>3 días</span>",
		);
		expect(
			renderToString(
				<RegulaMessages messages={{ locale: "en-US" }}>
					<AnimatedNumber value={1284.5} />
				</RegulaMessages>,
			),
		).toBe("<span>1,284.5</span>");
	});

	it("pasa por los intermedios sin decimales de más, y el lector solo encuentra el final", () => {
		const { container, rerender } = render(<AnimatedNumber value={3} />);
		rerender(<AnimatedNumber value={90} />);
		frames(100);
		const seen = container.querySelector("[aria-hidden]")?.textContent ?? "";
		expect(seen).toMatch(/^\d+$/);
		expect(Number(seen)).toBeGreaterThan(3);
		expect(Number(seen)).toBeLessThan(90);
		expect(container.querySelector(".sr-only")?.textContent).toBe("90");
		frames(300);
		expect(container.innerHTML).toBe("<span>90</span>");
	});

	it("un valor nuevo a mitad parte del que se ve", () => {
		const { container, rerender } = render(<AnimatedNumber value={0} />);
		const seen = () => Number(container.querySelector("[aria-hidden]")?.textContent);
		rerender(<AnimatedNumber value={1000} />);
		frames(100);
		const half = seen();
		rerender(<AnimatedNumber value={0} />);
		frames(17);
		expect(seen()).toBeLessThanOrEqual(half);
		expect(seen()).toBeGreaterThan(half / 2);
	});

	it("desde algo que no es un número, la cifra sale al momento", () => {
		const { container, rerender } = render(<AnimatedNumber value={Number.NaN} />);
		rerender(<AnimatedNumber value={5} />);
		expect(container.innerHTML).toBe("<span>5</span>");
		frames(100);
		expect(container.innerHTML).toBe("<span>5</span>");
	});

	it("un porcentaje no va a saltos, y con movimiento reducido el cambio es inmediato", () => {
		const { container, rerender } = render(<AnimatedNumber value={0} format={{ style: "percent" }} />);
		rerender(<AnimatedNumber value={1} format={{ style: "percent" }} />);
		frames(60);
		expect(text(container.querySelector("[aria-hidden]") as Element)).not.toMatch(/^(0|100) %$/);
		frames(300);
		vi.stubGlobal("matchMedia", () => ({ matches: true }));
		rerender(<AnimatedNumber value={0.5} format={{ style: "percent" }} />);
		expect(container.querySelector("[aria-hidden]")).toBeNull();
		expect(text(container)).toBe("50 %");
	});
});

describe("Lo que no cambia con el movimiento", () => {
	it("Button: sin `loading` no hay hueco, y con él mide cero hasta que hace falta", () => {
		const { container, rerender } = render(<Button>Guardar</Button>);
		expect(container.querySelectorAll("button > span")).toHaveLength(1);
		rerender(<Button loading={false}>Guardar</Button>);
		expect(container.querySelector("button > span")?.className).toContain("w-0");
		rerender(<Button loading>Guardar</Button>);
		expect(container.querySelector("button > span")?.className).toContain("w-5");
		expect((screen.getByRole("button", { name: "Guardar" }) as HTMLButtonElement).disabled).toBe(true);
	});

	it("Modal: sin animaciones, como en jsdom, se cierra al momento", () => {
		const { rerender } = render(<Modal open title="Borrar" />);
		expect(screen.getByRole("dialog", { name: "Borrar" })).toBeTruthy();
		rerender(<Modal open={false} title="Borrar" />);
		expect(screen.queryByRole("dialog")).toBeNull();
	});
});
