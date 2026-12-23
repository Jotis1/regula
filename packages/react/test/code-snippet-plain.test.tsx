import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { CodeSnippet } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

// Claves de recuperación: con el coloreado, `if` o `true` salían como palabras clave
const CODES = "a1b2-c3d4\nif00-true\n'x9y8-z7w6";
/** Los `span` de color: todos menos el de cada línea destacada y su texto oculto. */
const tokens = (container: HTMLElement) =>
	container.querySelectorAll("code span:not(.bg-brand-primary_alt):not(.sr-only)");

describe("CodeSnippet: sin colorear", () => {
	it("sin `plain` colorea, y con `plain` no hay ningún trozo de color", () => {
		const colored = render(<CodeSnippet code={CODES} />);
		expect(tokens(colored.container).length).toBeGreaterThan(0);
		colored.unmount();

		const { container } = render(<CodeSnippet code={CODES} plain />);
		expect(tokens(container)).toHaveLength(0);
		expect(container.querySelector("code")?.textContent).toBe(CODES);
	});

	it("las líneas destacadas se siguen pintando, también sin colorear", () => {
		const { container } = render(<CodeSnippet code={CODES} plain highlight={[2]} />);
		const lines = [...container.querySelectorAll<HTMLElement>("code > span.bg-brand-primary_alt")];
		expect(lines.map((el) => el.textContent)).toEqual(["línea destacadaif00-true"]);
		expect(tokens(container)).toHaveLength(0);
		expect(container.querySelector("code")?.textContent).toBe(
			"a1b2-c3d4\nlínea destacadaif00-true\n'x9y8-z7w6",
		);
	});

	it("copia el mismo texto que sin `plain`", async () => {
		const user = userEvent.setup();
		render(<CodeSnippet code={CODES} plain />);
		await user.click(screen.getByRole("button", { name: "Copiar código" }));
		expect(await navigator.clipboard.readText()).toBe(CODES);
	});

	it("vale para todas las pestañas", async () => {
		const { container } = render(
			<CodeSnippet
				plain
				tabs={[
					{ label: "Uno", code: "const a = 1" },
					{ label: "Dos", code: "return true" },
				]}
			/>,
		);
		expect(tokens(container)).toHaveLength(0);
		await userEvent.click(screen.getByRole("tab", { name: "Dos" }));
		expect(container.querySelector("code")?.textContent).toBe("return true");
		expect(tokens(container)).toHaveLength(0);
	});

	it("es accesible en claro y en oscuro", async () => {
		await expectAccessibleInThemes(<CodeSnippet code={CODES} plain />);
	});
});

describe("CodeSnippet: tabs vacío", () => {
	it("con tabs={[]} pinta el código suelto en vez de romperse", () => {
		const { container } = render(<CodeSnippet tabs={[]} code="hola" plain />);
		expect(container.querySelector("code")?.textContent).toBe("hola");
	});
});
