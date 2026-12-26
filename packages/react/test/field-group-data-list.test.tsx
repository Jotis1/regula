import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Checkbox, DataList, EmptyState, FieldGroup, Input } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

describe("FieldGroup", () => {
	it("names the group and tells its error in place of the hint", async () => {
		const { light } = await expectAccessibleInThemes(
			<FieldGroup label="Días" hint="Los que abres" error="Elige al menos uno" required>
				<Checkbox label="Lunes" />
				<Checkbox label="Martes" />
			</FieldGroup>,
		);
		const group = light.querySelector("fieldset") as HTMLElement;
		expect(group.querySelector("legend")?.textContent).toContain("Días");
		const id = group.getAttribute("aria-describedby");
		expect(light.querySelector(`[id="${id}"]`)?.textContent).toBe("Elige al menos uno");
		expect(group.textContent).not.toContain("Los que abres");
	});

	it("disabled, none of its fields is sent", () => {
		render(
			<form data-testid="f">
				<FieldGroup label="Días" disabled>
					<Checkbox label="Lunes" name="day" value="mon" defaultChecked />
					<Input label="Nota" name="note" defaultValue="Hola" />
				</FieldGroup>
			</form>,
		);
		expect([...new FormData(screen.getByTestId("f") as HTMLFormElement)]).toEqual([]);
		expect(screen.getByRole("checkbox").matches(":disabled")).toBe(true);
	});
});

describe("DataList", () => {
	it("pairs each name with its value, and says when there is none", async () => {
		const { light } = await expectAccessibleInThemes(
			<DataList
				items={[
					{ label: "Plan", value: "Pro" },
					{ label: "Asientos", value: 0 },
					{ label: "NIF", value: null },
					{ label: "Notas", value: "" },
				]}
			/>,
		);
		expect([...light.querySelectorAll("dt")].map((e) => e.textContent)).toEqual([
			"Plan",
			"Asientos",
			"NIF",
			"Notas",
		]);
		expect([...light.querySelectorAll("dd")].map((e) => e.textContent)).toEqual([
			"Pro",
			"0",
			"Sin dato",
			"Sin dato",
		]);
	});
});

describe("EmptyState", () => {
	it("headingLevel changes the tag and not the look", () => {
		const { container } = render(
			<>
				<EmptyState title="A" />
				<EmptyState title="B" headingLevel={1} />
			</>,
		);
		const [a, b] = [container.querySelector("h3"), container.querySelector("h1")];
		expect([a?.textContent, b?.textContent]).toEqual(["A", "B"]);
		expect(a?.className).toBe(b?.className);
	});
});
