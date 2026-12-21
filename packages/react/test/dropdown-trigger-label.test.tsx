import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Button, Dropdown } from "../src/index.js";

const items = [{ label: "Editar" }, { label: "Borrar", danger: true }];

describe("Dropdown triggerLabel", () => {
	it("nombra el botón y el menú abierto sin cambiar el texto del botón", async () => {
		render(<Dropdown label="Acciones" triggerLabel="Acciones de Ana García" items={items} />);
		const button = screen.getByRole("button", { name: "Acciones de Ana García" });
		expect(button.textContent).toContain("Acciones");
		await userEvent.click(button);
		expect(await screen.findByRole("menu", { name: "Acciones de Ana García" })).toBeTruthy();
	});

	it.each(["link", "button"] as const)("vale también con triggerVariant=%s", (triggerVariant) => {
		render(
			<Dropdown
				label="Acciones"
				triggerVariant={triggerVariant}
				triggerLabel="Acciones de Luis"
				items={items}
			/>,
		);
		expect(screen.getByRole("button", { name: "Acciones de Luis" })).toBeTruthy();
	});

	it("vale con las variantes de cuenta", () => {
		render(
			<Dropdown
				variant="account-avatar"
				triggerLabel="Cuenta de Ana"
				accounts={[{ value: "ana", name: "Ana García" }]}
				items={items}
			/>,
		);
		expect(screen.getByRole("button", { name: "Cuenta de Ana" })).toBeTruthy();
	});

	it("sin triggerLabel el botón se llama como su texto", () => {
		render(<Dropdown label="Acciones" items={items} />);
		expect(screen.getByRole("button", { name: "Acciones" })).toBeTruthy();
	});

	it("con trigger propio no se usa", () => {
		render(<Dropdown trigger={<Button>Más</Button>} triggerLabel="No se usa" items={items} />);
		expect(screen.getByRole("button", { name: "Más" })).toBeTruthy();
		expect(screen.queryByRole("button", { name: "No se usa" })).toBeNull();
	});
});
