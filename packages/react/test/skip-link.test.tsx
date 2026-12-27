import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, it } from "vitest";
import { SkipLink } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

it("is the first stop of the Tab key and points at the content", async () => {
	render(
		<>
			<SkipLink />
			<button type="button">Otro</button>
		</>,
	);
	await userEvent.tab();
	const link = screen.getByRole("link", { name: "Saltar al contenido" });
	expect(document.activeElement).toBe(link);
	expect(link.getAttribute("href")).toBe("#contenido");
});

it("takes another target and another text", async () => {
	const ui = <SkipLink href="#main">Ir al artículo</SkipLink>;
	render(ui);
	expect(screen.getByRole("link", { name: "Ir al artículo" }).getAttribute("href")).toBe("#main");
	await expectAccessibleInThemes(ui);
});
