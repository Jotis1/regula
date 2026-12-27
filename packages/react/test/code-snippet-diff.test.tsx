import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CodeSnippet } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const CHANGE =
	"  <Form>\n-   <Button>Guardar</Button>\n+   <Button>Publicar</Button>\n+   <Button>Salir</Button>\n  </Form>";
const FINAL = "<Form>\n  <Button>Publicar</Button>\n  <Button>Salir</Button>\n</Form>";
const rows = (container: HTMLElement, tone: string) =>
	[...container.querySelectorAll(`code > span.${tone}`)].map((el) => el.textContent);
const numbers = (container: HTMLElement) =>
	[...(container.querySelector("pre")?.previousElementSibling?.children ?? [])].map((el) =>
		el.textContent?.trim(),
	);

/** What the copy button leaves in the clipboard. */
async function copied() {
	const writeText = vi.fn((_: string) => Promise.resolve());
	Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
	fireEvent.click(screen.getByRole("button", { name: "Copiar código" }));
	await waitFor(() => expect(writeText).toHaveBeenCalled());
	return writeText.mock.calls[0]?.[0];
}

describe("CodeSnippet with diff", () => {
	it("paints what comes in and what goes, and says it once for each run of lines", () => {
		const { container } = render(<CodeSnippet diff code={CHANGE} />);
		expect(rows(container, "bg-error-primary")).toEqual(["quitada: -  <Button>Guardar</Button>"]);
		expect(rows(container, "bg-success-primary")).toEqual([
			"añadida: +  <Button>Publicar</Button>",
			"+  <Button>Salir</Button>",
		]);
	});

	it("numbers the lines of the final code, and the removed ones have none", () => {
		const { container } = render(<CodeSnippet diff code={CHANGE} />);
		expect(numbers(container)).toEqual(["1", "", "2", "3", "4"]);
	});

	it("copies the final code", async () => {
		render(<CodeSnippet diff code={CHANGE} />);
		expect(await copied()).toBe(FINAL);
	});

	it("each tab may be a change or not", () => {
		const { container } = render(
			<CodeSnippet
				tabs={[
					{ label: "Cambio", code: CHANGE, diff: true },
					{ label: "Lista", code: "- pan\n- leche" },
				]}
			/>,
		);
		expect(rows(container, "bg-error-primary")).toHaveLength(1);
		fireEvent.click(screen.getByRole("tab", { name: "Lista" }));
		expect(rows(container, "bg-error-primary")).toHaveLength(0);
		expect(container.querySelector("code")?.textContent).toBe("- pan\n- leche");
	});

	it("without diff, the signs are code: it is copied as it came", async () => {
		render(<CodeSnippet code={CHANGE} />);
		expect(await copied()).toBe(CHANGE);
	});

	it("is accessible in both themes", async () => {
		await expectAccessibleInThemes(<CodeSnippet diff code={CHANGE} />);
	});
});
