// DatePicker, ColorPicker and TextEditor as people use them: in a form, with short colors, with a paste.
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ColorPicker, ColorPickerDropdown, DatePicker, TextEditor } from "../src/index.js";
import { cleanHtml } from "../src/internal/clean-html.js";
import { fullHex, typedHex } from "../src/internal/hex.js";
import { safeUrl } from "../src/internal/safe-url.js";

const form = () => screen.getByRole("form") as HTMLFormElement;
const inForm = (children: ReactNode, onSubmit = () => {}) =>
	render(
		<form
			aria-label="Alta"
			onSubmit={(e) => {
				e.preventDefault();
				onSubmit();
			}}
		>
			{children}
			<button type="submit">Enviar</button>
		</form>,
	);
const reset = () => act(() => form().reset());
const button = (name: string | RegExp) => screen.getByRole<HTMLButtonElement>("button", { name });

describe("DatePicker", () => {
	it("goes back to its first date when the form is emptied, with no error", async () => {
		const onApply = vi.fn();
		inForm(
			<DatePicker
				label="Fecha"
				name="f"
				defaultValue={{ start: new Date(2026, 9, 15) }}
				onApply={onApply}
			/>,
		);
		const field = screen.getByRole<HTMLInputElement>("textbox", { name: "Fecha" });
		for (const [text, sent] of [
			["01/02/2026", "2026-02-01"],
			["99/99/2026", ""],
		] as const) {
			await userEvent.clear(field);
			await userEvent.type(field, text);
			await userEvent.tab();
			expect(new FormData(form()).get("f")).toBe(sent);
			reset();
			expect(field.value).toBe("15/10/2026");
			expect(new FormData(form()).get("f")).toBe("2026-10-15");
			expect(screen.queryByText("Esa fecha no existe.")).toBeNull();
			expect(onApply).toHaveBeenLastCalledWith({ start: new Date(2026, 9, 15) });
		}
	});

	it("a range is a field: label, hint, error and disabled", () => {
		const { rerender } = render(<DatePicker range label="Periodo" hint="Hasta un año." />);
		expect(button("Periodo Elegir fechas")).toBe(screen.getByLabelText(/Periodo/));
		expect(screen.getByRole("button", { description: "Hasta un año." })).toBeTruthy();
		rerender(<DatePicker range label="Periodo" error="No hay datos." disabled />);
		expect(screen.getByRole("button", { description: "No hay datos." })).toHaveProperty("disabled", true);
	});

	it("a required range stops the form and says why, until there is one", async () => {
		const onSubmit = vi.fn();
		const preset = { label: "Octubre", start: new Date(2026, 9, 1), end: new Date(2026, 9, 31) };
		inForm(<DatePicker range required label="Periodo" presets={[preset]} />, onSubmit);
		await userEvent.click(button("Enviar"));
		expect(onSubmit).not.toHaveBeenCalled();
		expect(screen.getByRole("button", { description: /^obligatorio \S/ })).toBeTruthy();
		await userEvent.click(button(/^Periodo/));
		await userEvent.click(button("Octubre"));
		await userEvent.click(button("Aplicar"));
		// Nothing to take away in a required one
		await userEvent.click(button(/^Periodo/));
		expect(screen.queryByRole("button", { name: "Quitar" })).toBeNull();
		await userEvent.click(button("Cancelar"));
		await userEvent.click(button("Enviar"));
		expect(onSubmit).toHaveBeenCalledOnce();
	});

	it("a range is taken away with Quitar and Apply", async () => {
		const onApply = vi.fn();
		const value = { start: new Date(2026, 9, 6), end: new Date(2026, 9, 17) };
		render(<DatePicker range defaultValue={value} onApply={onApply} />);
		await userEvent.click(button(/6 oct/));
		await userEvent.click(button("Quitar"));
		expect(button("Quitar").disabled).toBe(true);
		expect(onApply).not.toHaveBeenCalled();
		await userEvent.click(button("Aplicar"));
		expect(onApply).toHaveBeenCalledExactlyOnceWith({ start: null, end: null });
		await userEvent.click(button("Elegir fechas"));
		// With no range there is nothing to take away or apply
		expect(screen.queryByRole("button", { name: "Quitar" })).toBeNull();
		expect(button("Aplicar").disabled).toBe(true);
	});

	it("says why a preset out of the limits cannot be applied", async () => {
		const early = { label: "Enero", start: new Date(2026, 0, 1), end: new Date(2026, 0, 31) };
		render(<DatePicker inline range min={new Date(2026, 11, 10)} presets={[early]} />);
		await userEvent.click(button("Enero"));
		expect(button("Aplicar").disabled).toBe(true);
		expect(screen.getByRole("alert").textContent).toBe("Tiene que ser el 10/12/2026 o después.");
	});
});

describe("colors of three digits", () => {
	it("are read whole, and wait while they are typed", () => {
		expect(["#fff", "0F0", "#12aBcd", " #abc "].map(fullHex)).toEqual([
			"#ffffff",
			"#00ff00",
			"#12abcd",
			"#aabbcc",
		]);
		expect(["", "#ff", "#ffff", "#ggg", "#1234567"].map(fullHex)).toEqual(Array(5).fill(undefined));
		expect([typedHex("#0f0"), typedHex("0f0abc")]).toEqual([undefined, "#0f0abc"]);
	});

	it.each([undefined, "solid"] as const)("in ColorPicker with type %s", async (type) => {
		const onChange = vi.fn();
		render(<ColorPicker type={type} defaultValue="#fff" swatches={["#f00"]} onChange={onChange} />);
		const hex = screen.getByRole<HTMLInputElement>("textbox", { name: "Hex" });
		expect(hex.value.replace("#", "")).toBe("FFFFFF");
		await userEvent.click(button("#F00"));
		expect(onChange.mock.lastCall?.[0]).toBe("#ff0000");
		expect(button("#F00").getAttribute("aria-pressed")).toBe("true");
		onChange.mockClear();
		await userEvent.clear(hex);
		await userEvent.type(hex, "0f0abc");
		expect(onChange.mock.calls.map((c) => c[0])).toEqual(["#0f0abc"]);
		await userEvent.clear(hex);
		await userEvent.type(hex, "0f0");
		await userEvent.tab();
		expect(onChange.mock.lastCall?.[0]).toBe("#00ff00");
		expect(hex.value.replace("#", "")).toBe("00FF00");
	});

	it("in ColorPickerDropdown", () => {
		render(<ColorPickerDropdown trigger="select" value="#fff" />);
		expect(button("Color #FFFFFF")).toBeTruthy();
	});
});

describe("ColorPicker", () => {
	it("Enter takes the color and does not send the form", async () => {
		const onSubmit = vi.fn();
		const onChange = vi.fn();
		inForm(<ColorPicker type="solid" onChange={onChange} />, onSubmit);
		const hex = screen.getByRole("textbox", { name: "Hex" });
		await userEvent.clear(hex);
		await userEvent.type(hex, "0f0{Enter}");
		await userEvent.type(screen.getByRole("textbox", { name: "Opacidad" }), "{Enter}");
		expect(onChange).toHaveBeenLastCalledWith("#00ff00", 1);
		expect(onSubmit).not.toHaveBeenCalled();
	});

	it("tells the shape of the gradient and keeps it when the tab changes", async () => {
		const onGradientChange = vi.fn();
		render(<ColorPicker type="gradient" onGradientChange={onGradientChange} />);
		await userEvent.click(button(/Forma del degradado/));
		await userEvent.click(await screen.findByRole("option", { name: "Radial" }));
		expect(onGradientChange).toHaveBeenLastCalledWith(
			[expect.objectContaining({ offset: 0 }), expect.objectContaining({ offset: 100 })],
			"radial",
		);
		await userEvent.click(screen.getByRole("tab", { name: "Sólido" }));
		await userEvent.click(screen.getByRole("tab", { name: "Degradado" }));
		expect(button(/Forma del degradado/).textContent).toContain("Radial");
	});

	it("only takes images, keeps the one there is when the tab changes, and lets it go", async () => {
		const onImageChange = vi.fn();
		const onImageAdjust = vi.fn();
		render(<ColorPicker type="image" onImageChange={onImageChange} onImageAdjust={onImageAdjust} />);
		const drop = (name: string, type: string) =>
			fireEvent.drop(screen.getByText(/arrastra|\.png/), {
				dataTransfer: { files: [new File(["x"], name, { type })] },
			});
		drop("contrato.pdf", "application/pdf");
		expect(screen.getByRole("alert").textContent).toBe("Solo se admiten imágenes.");
		expect(onImageChange).not.toHaveBeenCalled();
		drop("fondo.png", "image/png");
		expect(screen.queryByRole("alert")).toBeNull();
		expect(onImageChange.mock.lastCall?.[0].name).toBe("fondo.png");
		await userEvent.click(button(/Relleno/));
		await userEvent.click(await screen.findByRole("option", { name: "Mosaico" }));
		expect(onImageAdjust.mock.lastCall?.[1]).toBe("tile");
		await userEvent.click(screen.getByRole("tab", { name: "Sólido" }));
		await userEvent.click(screen.getByRole("tab", { name: "Imagen" }));
		expect(screen.getByText("fondo.png")).toBeTruthy();
		expect(button(/Relleno/).textContent).toContain("Mosaico");
		await userEvent.click(button("Quitar la imagen"));
		expect(onImageChange).toHaveBeenLastCalledWith(null);
		expect(document.activeElement).toBe(screen.getByLabelText("Haz clic para subir"));
	});

	it("Restablecer goes back to the first color", async () => {
		const onReset = vi.fn();
		const onChange = vi.fn();
		render(<ColorPicker type="brand" defaultValue="#16a34a" onReset={onReset} onChange={onChange} />);
		await userEvent.click(button("#DC2626"));
		await userEvent.click(button("Restablecer"));
		expect(button("#16A34A").getAttribute("aria-pressed")).toBe("true");
		expect(onChange).toHaveBeenLastCalledWith("#16a34a", 1);
		expect(onReset).toHaveBeenCalledOnce();
	});

	it("the text of swatch is the one that reads better on its color", () => {
		const text = (color: string) => {
			const { unmount } = render(<ColorPicker type="swatch" defaultValue={color} />);
			const found = screen.getByText(color.slice(1).toUpperCase()).parentElement?.style.color;
			unmount();
			return found;
		};
		expect(["#fde047", "#767676", "#7f56d9", "#0a0a0a"].map(text)).toEqual([
			"rgb(0, 0, 0)",
			"rgb(0, 0, 0)",
			"rgb(255, 255, 255)",
			"rgb(255, 255, 255)",
		]);
	});
});

describe("safeUrl", () => {
	it("lets through what it knows", () => {
		const same = [
			"https://jotis.me/a?b=1#c",
			"http://x.es",
			"mailto:ana@x.es",
			"tel:+34600",
			"/ayuda",
			"#dos",
		];
		expect(same.map((u) => safeUrl(u))).toEqual(same);
	});

	it("completes what has no protocol", () => {
		expect(
			["jotis.me", " www.jotis.me/a ", "jotis.me:8080/a", "localhost:3000", "ana@x.es", "ñandú.es"].map(
				(u) => safeUrl(u),
			),
		).toEqual([
			"https://jotis.me",
			"https://www.jotis.me/a",
			"https://jotis.me:8080/a",
			"https://localhost:3000",
			"mailto:ana@x.es",
			"https://ñandú.es",
		]);
	});

	it("leaves out the rest", () => {
		for (const url of [
			"javascript:alert(1)",
			" JavaScript:alert(1)",
			"java\nscript:alert(1)",
			"\u0001javascript:alert(1)",
			"javascript.es:alert(1)",
			"data:text/html,<script>alert(1)</script>",
			"vbscript:x",
			"file:///c:/x",
			"https://",
			"hola",
			"",
		])
			expect(safeUrl(url), url).toBeNull();
		for (const url of ["mailto:ana@x.es", "tel:1", "#dos", "data:image/png;base64,AA", "javascript:x"])
			expect(safeUrl(url, true), url).toBeNull();
		expect(safeUrl("/plano.png", true)).toBe("/plano.png");
	});
});

describe("cleanHtml", () => {
	it.each([
		// One paragraph goes inside the one where the cursor is
		['<p style="color:#000;font:30px Calibri">Pegado <b class="x">aquí</b></p>', "Pegado <b>aquí</b>"],
		["<div><h2>Título</h2>\n<div>Uno</div></div>", "<p><b>Título</b></p><p>Uno</p>"],
		// Google Docs: everything in a <b> that is not bold, and the format in styles
		[
			'<b style="font-weight:normal"><p><span style="font-weight:700">Uno</span> <span style="font-style:italic">dos</span></p><p><span style="text-decoration:underline">tres</span></p></b>',
			"<p><b>Uno</b> <i>dos</i></p><p><u>tres</u></p>",
		],
		[
			"<ul><li><p>Uno</p></li><li>Dos<ol><li>Tres</li></ol></li></ul>",
			"<ul><li>Uno</li><li>Dos<ol><li>Tres</li></ol></li></ul>",
		],
		["<table><tr><td>A</td><td>B</td></tr></table>", "A B "],
		['<a href="jotis.me" onclick="x()"><u>Jotis</u></a>', '<a href="https://jotis.me">Jotis</a>'],
		['<a href="javascript:alert(1)">Pulsa</a>', "Pulsa"],
		['Hola<script>alert(1)</script><style>p{}</style><svg onload="x()"></svg><br>', "Hola<br>"],
		['<img src="https://x.es/a.png" onerror="x()" alt="Plano">', ""],
	])("%s", (from, to) => {
		expect(cleanHtml(from, false)).toBe(to);
	});

	it("keeps the images with a safe address only if the bar has them", () => {
		expect(cleanHtml('<img src="https://x.es/a.png" onerror="x()" alt="Plano"><img src=x>', true)).toBe(
			'<img src="https://x.es/a.png" alt="Plano">',
		);
	});
});

describe("TextEditor", () => {
	const original = document.execCommand;
	afterEach(() => {
		document.execCommand = original;
		vi.restoreAllMocks();
	});
	const area = () => screen.getByRole("textbox");
	const type = (html: string) => {
		area().innerHTML = html;
		fireEvent.input(area());
	};

	it("only puts links and images with a safe address", async () => {
		const exec = vi.fn(() => true);
		document.execCommand = exec;
		const prompt = vi.spyOn(window, "prompt");
		render(<TextEditor toolbar="advanced" />);
		for (const [name, url] of [
			["Enlace", "javascript:alert(1)"],
			["Insertar imagen", "data:image/png;base64,AA"],
		] as const) {
			prompt.mockReturnValueOnce(url);
			await userEvent.click(button(name));
		}
		expect(exec).not.toHaveBeenCalled();
		prompt.mockReturnValueOnce("jotis.me");
		await userEvent.click(button("Enlace"));
		expect(exec).toHaveBeenCalledExactlyOnceWith("createLink", false, "https://jotis.me");
	});

	it("cleans what is pasted, leaves plain text to the browser and does not take files", () => {
		const exec = vi.fn(() => true);
		document.execCommand = exec;
		render(<TextEditor />);
		const paste = (data: Record<string, string>, files: File[] = []) =>
			fireEvent.paste(area(), {
				clipboardData: { types: Object.keys(data), getData: (k: string) => data[k], files },
			});
		expect(paste({ "text/html": '<p style="color:red">Hola <b>tú</b></p>' })).toBe(false);
		expect(exec).toHaveBeenCalledExactlyOnceWith("insertHTML", false, "Hola <b>tú</b>");
		expect(paste({ "text/plain": "Hola" })).toBe(true);
		expect(paste({}, [new File(["x"], "captura.png", { type: "image/png" })])).toBe(false);
		expect(exec).toHaveBeenCalledOnce();
		// WebKit in Windows says that there is HTML and does not give it
		expect(paste({ "text/html": "", "text/plain": "Hola" })).toBe(false);
		expect(exec).toHaveBeenLastCalledWith("insertText", false, "Hola");
	});

	it("disabled, no control works", () => {
		render(<TextEditor toolbar="advanced" disabled />);
		const all = within(screen.getByRole("toolbar")).getAllByRole<HTMLButtonElement>("button");
		expect(all.filter((b) => !b.disabled)).toEqual([]);
	});

	it("the help text comes back when all is erased, and the app gets nothing", () => {
		const onChange = vi.fn();
		render(<TextEditor onChange={onChange} />);
		expect(area().hasAttribute("data-empty")).toBe(true);
		type("Hola");
		expect(area().hasAttribute("data-empty")).toBe(false);
		type("<br>");
		expect(area().hasAttribute("data-empty")).toBe(true);
		expect(onChange).toHaveBeenLastCalledWith("");
		type("<ul><li></li></ul>");
		expect(area().hasAttribute("data-empty")).toBe(false);
	});

	it("a click on the label goes to the text", async () => {
		render(<TextEditor label="Notas" />);
		await userEvent.click(screen.getByText("Notas"));
		expect(document.activeElement).toBe(area());
	});

	it("the bar is one stop: the arrows move inside and Tab goes to the text", async () => {
		render(<TextEditor />);
		await userEvent.tab();
		expect(document.activeElement).toBe(button("Negrita"));
		await userEvent.keyboard("{ArrowRight}{ArrowRight}");
		expect(document.activeElement).toBe(button("Subrayado"));
		await userEvent.tab();
		expect(document.activeElement).toBe(area());
	});
});
