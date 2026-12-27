// The panels of TextEditor for links and images. What the browser does with the text is in e2e/cross-browser.
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { TextEditor } from "../src/index.js";

const original = document.execCommand;
const exec = vi.fn((_command: string, _ui?: boolean, _value?: string) => true);
beforeEach(() => {
	exec.mockClear();
	document.execCommand = exec;
});
afterEach(() => {
	document.execCommand = original;
});

const button = (name: string) => screen.getByRole("button", { name });
const area = () => document.querySelector<HTMLElement>("[contenteditable]") as HTMLElement;
/** Selects what is inside the first element that fits, or puts the cursor in it. */
const select = (selector: string, cursor = false) => {
	const el = area().querySelector(selector) as HTMLElement;
	act(() => {
		area().focus();
		if (cursor) getSelection()?.collapse(el.firstChild, 1);
		else getSelection()?.selectAllChildren(el);
	});
	fireEvent.keyUp(area());
};

it("a link asks for its address in a panel, and a wrong one says so and stays", async () => {
	const onSubmit = vi.fn((e) => e.preventDefault());
	render(
		<form onSubmit={onSubmit}>
			<TextEditor defaultValue="<p>Ver <b>Jotis</b></p>" />
		</form>,
	);
	select("b");
	await userEvent.click(button("Enlace"));
	const field = screen.getByRole("textbox", { name: "Dirección del enlace" });
	expect(document.activeElement).toBe(field);
	// With something selected, its text is already there
	expect(screen.queryByRole("textbox", { name: "Texto del enlace" })).toBeNull();
	expect(screen.queryByRole("button", { name: "Quitar enlace" })).toBeNull();
	await userEvent.type(field, "javascript:alert(1){Enter}");
	expect(screen.getByRole("textbox", { description: /^Escribe una dirección web/ })).toBe(field);
	expect(exec).not.toHaveBeenCalled();
	await userEvent.clear(field);
	await userEvent.type(field, "jotis.me{Enter}");
	await waitFor(() =>
		expect(exec).toHaveBeenCalledExactlyOnceWith("createLink", false, "https://jotis.me"),
	);
	expect(getSelection()?.toString()).toBe("Jotis");
	expect(onSubmit).not.toHaveBeenCalled();
});

it("with nothing selected, it asks for the text too, and writes it as text", async () => {
	render(<TextEditor defaultValue="<p>Ver</p>" />);
	select("p", true);
	await userEvent.click(button("Enlace"));
	await userEvent.type(screen.getByRole("textbox", { name: "Dirección del enlace" }), "jotis.me");
	await userEvent.type(screen.getByRole("textbox", { name: "Texto del enlace" }), "<b>Jotis");
	await userEvent.click(button("Aplicar"));
	const html = '<a href="https://jotis.me">&lt;b&gt;Jotis</a>';
	await waitFor(() => expect(exec).toHaveBeenCalledExactlyOnceWith("insertHTML", false, html));
});

it("inside a link, its button is pressed, and the panel changes it or takes it away whole", async () => {
	render(<TextEditor defaultValue={'<p>Ver <a href="https://a.es">la web</a></p>'} />);
	expect(button("Enlace").getAttribute("aria-pressed")).toBe("false");
	select("a", true);
	expect(button("Enlace").getAttribute("aria-pressed")).toBe("true");
	await userEvent.click(button("Enlace"));
	const field = screen.getByRole<HTMLInputElement>("textbox", { name: "Dirección del enlace" });
	expect(field.value).toBe("https://a.es");
	await userEvent.click(button("Quitar enlace"));
	await waitFor(() => expect(exec).toHaveBeenCalledExactlyOnceWith("unlink", false, undefined));
	expect(getSelection()?.toString()).toBe("la web");
});

it("an image takes its description, and only an address that an image can have", async () => {
	render(<TextEditor toolbar="advanced" />);
	await userEvent.click(button("Insertar imagen"));
	const field = screen.getByRole("textbox", { name: "Dirección de la imagen" });
	await userEvent.type(field, "mailto:ana@x.es{Enter}");
	expect(field.getAttribute("aria-invalid")).toBe("true");
	await userEvent.clear(field);
	await userEvent.type(field, "x.es/a.png");
	await userEvent.type(screen.getByRole("textbox", { name: "Descripción" }), 'Plano de "la sala"{Enter}');
	const html = '<img src="https://x.es/a.png" alt="Plano de &quot;la sala&quot;">';
	await waitFor(() => expect(exec).toHaveBeenCalledExactlyOnceWith("insertHTML", false, html));
});

it("Ctrl+K opens it from the text, and Escape leaves all as it was", async () => {
	const app = vi.fn();
	document.addEventListener("keydown", app);
	const onChange = vi.fn();
	const { unmount } = render(<TextEditor defaultValue="<p>Ver <b>Jotis</b></p>" onChange={onChange} />);
	select("b");
	await userEvent.keyboard("{Control>}k{/Control}");
	expect(app.mock.calls.filter(([e]) => e.key === "k")).toEqual([]);
	expect(screen.getByRole("dialog", { name: "Enlace" })).toBeTruthy();
	await userEvent.keyboard("{Escape}");
	await waitFor(() => expect(getSelection()?.toString()).toBe("Jotis"));
	expect(document.activeElement).toBe(area());
	expect(exec).not.toHaveBeenCalled();
	expect(onChange).not.toHaveBeenCalled();
	unmount();

	// The simple bar has no links: the keys are for the app
	render(<TextEditor toolbar="simple" />);
	act(() => area().focus());
	await userEvent.keyboard("{Control>}k{/Control}");
	expect(screen.queryByRole("dialog")).toBeNull();
	expect(app.mock.calls.filter(([e]) => e.key === "k")).toHaveLength(1);
	document.removeEventListener("keydown", app);
});
