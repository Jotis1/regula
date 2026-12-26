import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button, HoverCard, Popover } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

describe("Popover", () => {
	it("opens with the focus inside, closes with Escape and gives the focus back", async () => {
		const user = userEvent.setup();
		render(
			<Popover trigger={<Button>Filtrar</Button>} title="Filtros">
				<button type="button">Aplicar</button>
			</Popover>,
		);
		const button = screen.getByRole("button", { name: "Filtrar" });
		button.focus();
		await user.keyboard("{Enter}");
		const panel = screen.getByRole("dialog", { name: "Filtros" });
		expect(panel.contains(document.activeElement)).toBe(true);
		await user.keyboard("{Escape}");
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
		expect(document.activeElement).toBe(button);
	});

	it("takes its name from aria-label when it has no title", async () => {
		render(
			<Popover trigger={<Button>Más</Button>} aria-label="Detalles">
				Hola
			</Popover>,
		);
		await userEvent.click(screen.getByRole("button"));
		expect(screen.getByRole("dialog", { name: "Detalles" })).toBeTruthy();
	});

	it("with open, it only asks", async () => {
		const onOpenChange = vi.fn();
		render(
			<Popover
				trigger={<Button>Más</Button>}
				aria-label="Detalles"
				open={false}
				onOpenChange={onOpenChange}
			>
				Hola
			</Popover>,
		);
		await userEvent.click(screen.getByRole("button"));
		expect(onOpenChange).toHaveBeenCalledWith(true);
		expect(screen.queryByRole("dialog")).toBeNull();
	});

	it("contained is painted in place and is accessible in both themes", async () => {
		await expectAccessibleInThemes(
			<Popover contained trigger={<Button>Filtrar</Button>} title="Filtros">
				Hola
			</Popover>,
		);
	});
});

describe("HoverCard", () => {
	const card = (
		<HoverCard content={<a href="/perfil">Ver perfil</a>}>
			<a href="/ana">Ana</a>
		</HoverCard>
	);

	it("opens with the keyboard, Tab goes into it and Escape closes it without opening it again", async () => {
		const user = userEvent.setup();
		render(card);
		await user.tab();
		expect(document.activeElement).toBe(screen.getByRole("link", { name: "Ana" }));
		await screen.findByRole("link", { name: "Ver perfil" });
		await user.tab();
		expect(document.activeElement).toBe(screen.getByRole("link", { name: "Ver perfil" }));
		await user.keyboard("{Escape}");
		await waitFor(() => expect(screen.queryByText("Ver perfil")).toBeNull());
		await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("link", { name: "Ana" })));
		await act(() => new Promise((r) => setTimeout(r, 400)));
		expect(screen.queryByText("Ver perfil")).toBeNull();
	});

	it("does not open when it is touched", async () => {
		render(card);
		const link = screen.getByRole("link", { name: "Ana" });
		link.addEventListener("click", (e) => e.preventDefault());
		await userEvent.pointer({ keys: "[TouchA]", target: link });
		await act(() => new Promise((r) => setTimeout(r, 400)));
		expect(screen.queryByText("Ver perfil")).toBeNull();
	});

	it("open is painted in place, describes its element and is accessible in both themes", async () => {
		const { light } = await expectAccessibleInThemes(
			<HoverCard open content="Diseña Regula">
				<a href="/ana">Ana</a>
			</HoverCard>,
		);
		const link = light.querySelector("a") as HTMLElement;
		expect(light.querySelector(`[id="${link.getAttribute("aria-describedby")}"]`)?.textContent).toBe(
			"Diseña Regula",
		);
		fireEvent.blur(link);
	});
});
