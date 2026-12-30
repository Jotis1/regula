import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Card, CardHeader } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

describe("Card", () => {
	it("without a header it is a single box, so that `className` lays out the content", () => {
		const { container } = render(
			<Card className="flex gap-3">
				<p>Uno</p>
				<p>Dos</p>
			</Card>,
		);
		const root = container.firstElementChild as HTMLElement;
		expect(root.tagName).toBe("DIV");
		expect(root.children).toHaveLength(2);
		expect(root.className).toMatch(/\bp-6\b.*\bflex gap-3\b/);
	});

	it("with a header, the padding is only around the content", () => {
		const { container } = render(<Card header={<CardHeader title="Suscripciones" />}>Contenido</Card>);
		const root = container.firstElementChild as HTMLElement;
		expect(root.className).not.toMatch(/\bp-6\b/);
		expect(root.firstElementChild?.contains(screen.getByRole("heading"))).toBe(true);
		expect(screen.getByText("Contenido").className).toBe("p-6");
	});

	it("a header alone leaves no empty box", () => {
		const { container } = render(<Card header={<CardHeader title="Suscripciones" />} />);
		expect(container.firstElementChild?.children).toHaveLength(1);
	});

	it("the card of a board: a list item with the native attributes, the radius and the padding of `sm`", () => {
		render(
			<ul>
				<Card as="li" size="sm" id="card-1" draggable tabIndex={-1}>
					Revisar la portada
				</Card>
			</ul>,
		);
		const item = screen.getByRole("listitem");
		expect(item.id).toBe("card-1");
		expect(item.getAttribute("draggable")).toBe("true");
		expect(item.tabIndex).toBe(-1);
		expect(item.className).toMatch(/\brounded-xl\b.*\bp-4\b/);
	});

	it("axe in light and dark", async () => {
		await expectAccessibleInThemes(
			<Card as="section" aria-label="Suscripciones" header={<CardHeader title="Suscripciones" />}>
				12 activas
			</Card>,
		);
	});
});
