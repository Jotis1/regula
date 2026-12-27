import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Spotlight } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const ring = (c: HTMLElement) => c.querySelector("[data-spotlight-ring]");
const wrapper = () => screen.getByRole("button", { name: "Guardar" }).parentElement as HTMLElement;
const content = <button type="button">Guardar</button>;

describe("Spotlight", () => {
	it("sin active solo pinta el contenido: ni marco ni nota ni descripción", () => {
		const { container } = render(
			<Spotlight note="Ahora en gris" notePlacement="top">
				{content}
			</Spotlight>,
		);
		expect(screen.getByRole("button", { name: "Guardar" })).toBeTruthy();
		expect(ring(container)).toBeNull();
		expect(screen.queryByText("Ahora en gris")).toBeNull();
		expect(container.querySelector("[aria-live]")).toBeNull();
		expect(wrapper().hasAttribute("aria-describedby")).toBe(false);
		expect(wrapper().children).toHaveLength(1);
	});

	it("con active, el contenido lleva un marco recto de 1 px en border-brand a 8 px, con un cuadradito en cada esquina", () => {
		const { container } = render(<Spotlight active>{content}</Spotlight>);
		const el = ring(container) as HTMLElement;
		for (const c of ["border", "border-brand", "-inset-2"]) expect(el.classList).toContain(c);
		expect(el.className).not.toContain("rounded");
		expect(el.children).toHaveLength(4);
		for (const h of el.children) expect(h.className).toContain("bg-fg-white");
		expect(el.getAttribute("aria-hidden")).toBe("true");
		// Sin nota no hay descripción
		expect(wrapper().hasAttribute("aria-describedby")).toBe(false);
	});

	it("la nota es una burbuja bg-primary_alt con shadow-lg, enlazada con aria-describedby y anunciada en aria-live", () => {
		render(
			<Spotlight active note="Ahora en gris">
				{content}
			</Spotlight>,
		);
		const note = screen.getByText("Ahora en gris");
		expect(note.className).toContain("bg-primary_alt");
		expect(note.className).toContain("shadow-[var(--shadow-lg)");
		expect(note.getAttribute("aria-live")).toBe("polite");
		expect(note.id).not.toBe("");
		expect(wrapper().getAttribute("aria-describedby")).toBe(note.id);
		expect(screen.getByRole("status").textContent).toBe("Ahora en gris");
	});

	it("la nota sale debajo por defecto y en los cuatro lados cuando se pide", () => {
		const place = (p?: "top" | "bottom" | "left" | "right") => {
			const { unmount } = render(
				<Spotlight active note="Nota" notePlacement={p}>
					{content}
				</Spotlight>,
			);
			const cls = screen.getByText("Nota").className;
			unmount();
			return cls;
		};
		expect(place()).toContain("top-[calc(100%+16px)]");
		expect(place("bottom")).toContain("top-[calc(100%+16px)]");
		expect(place("top")).toContain("bottom-[calc(100%+16px)]");
		expect(place("left")).toContain("right-[calc(100%+16px)]");
		expect(place("right")).toContain("left-[calc(100%+16px)]");
	});

	it("on activation the frame is drawn from a corner and the note comes after; there from the start, nothing moves", () => {
		const at = (active: boolean) => (
			<Spotlight active={active} note="Nota">
				{content}
			</Spotlight>
		);
		const { container, rerender, unmount } = render(at(false));
		rerender(at(true));
		expect(ring(container)?.className).toContain("starting:right-[calc(100%+8px)]");
		expect(ring(container)?.className).toContain("motion-safe:duration-220");
		expect(screen.getByText("Nota").className).toContain("motion-safe:delay-180");
		// Without animations (jsdom, reduced motion) it leaves at once
		rerender(at(false));
		expect(ring(container)).toBeNull();
		expect(screen.queryByText("Nota")).toBeNull();
		unmount();
		const born = render(at(true));
		expect(ring(born.container)?.className).not.toContain("starting:");
		expect(screen.getByText("Nota").className).not.toContain("starting:");
	});

	it("pasar a active no vuelve a montar el contenido: conserva su estado", () => {
		const { rerender } = render(<Spotlight>{content}</Spotlight>);
		const before = screen.getByRole("button", { name: "Guardar" });
		rerender(
			<Spotlight active note="Ahora en gris">
				{content}
			</Spotlight>,
		);
		expect(screen.getByRole("button", { name: "Guardar" })).toBe(before);
		expect(screen.getByText("Ahora en gris")).toBeTruthy();
	});

	it("axe en claro y oscuro, con y sin active", async () => {
		await expectAccessibleInThemes(
			<>
				<Spotlight>{content}</Spotlight>
				<Spotlight active note="Ahora en gris" notePlacement="right">
					<button type="button">Cancelar</button>
				</Spotlight>
			</>,
		);
	});
});
