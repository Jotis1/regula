import { fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
	ColorPicker,
	MessageInput,
	NumberInput,
	TagInput,
	TextEditor,
	VerificationCodeInput,
} from "../src/index.js";
import { danglingAriaRefsOnServer, expectAccessibleInThemes } from "./helpers.js";

const SWATCHES = ["#4f39f6", "#00a63e", "#e7000b"];

describe("ColorPicker", () => {
	const hexField = () => screen.getByRole("textbox", { name: "Hex" }) as HTMLInputElement;

	it("muestra el hex inicial en mayúsculas y las muestras con la activa marcada", () => {
		render(<ColorPicker defaultValue="#4f39f6" swatches={SWATCHES} />);
		expect(hexField().value).toBe("#4F39F6");
		expect(screen.getByText("Colores guardados")).toBeTruthy();
		expect(screen.getByRole("button", { name: "#4F39F6" }).getAttribute("aria-pressed")).toBe("true");
		expect(screen.getByRole("button", { name: "#00A63E" }).getAttribute("aria-pressed")).toBe("false");
	});

	it("área y barra de tono se manejan con flechas y avisan con el hex", async () => {
		const onChange = vi.fn();
		render(<ColorPicker defaultValue="#4f39f6" onChange={onChange} />);
		const [saturation, brightness] = screen.getAllByRole("slider").slice(0, 2) as HTMLInputElement[];
		const hue = screen.getByRole("slider", { name: /tono/i }) as HTMLInputElement;
		// #4f39f6 tiene un tono de 246,6°
		expect(Math.abs(Number(hue.value) - 246.6)).toBeLessThan(0.5);

		await userEvent.tab();
		expect(document.activeElement).toBe(saturation);
		await userEvent.keyboard("{ArrowLeft}");
		const afterSat = onChange.mock.lastCall?.[0] as string;
		expect(afterSat).toMatch(/^#[0-9a-f]{6}$/);
		expect(afterSat).not.toBe("#4f39f6");
		expect(hexField().value).toBe(afterSat.toUpperCase());

		brightness?.focus();
		await userEvent.keyboard("{ArrowDown}");
		expect(onChange.mock.lastCall?.[0]).not.toBe(afterSat);

		hue.focus();
		const before = Number(hue.value);
		await userEvent.keyboard("{ArrowRight}");
		expect(Number(hue.value)).toBe(before + 1);
	});

	it("el campo hex acepta un color válido y no avisa con uno a medias", async () => {
		const onChange = vi.fn();
		render(<ColorPicker defaultValue="#4f39f6" onChange={onChange} />);
		const field = hexField();
		await userEvent.clear(field);
		await userEvent.type(field, "#00a6");
		expect(onChange).not.toHaveBeenCalled();
		expect(field.value).toBe("#00a6");
		await userEvent.type(field, "f4");
		expect(onChange).toHaveBeenLastCalledWith("#00a6f4");
		fireEvent.blur(field);
		expect(field.value).toBe("#00A6F4");
	});

	it("pulsar una muestra la elige", async () => {
		const onChange = vi.fn();
		render(<ColorPicker swatches={SWATCHES} onChange={onChange} />);
		await userEvent.click(screen.getByRole("button", { name: "#E7000B" }));
		expect(onChange).toHaveBeenLastCalledWith("#e7000b");
		expect(hexField().value).toBe("#E7000B");
		expect(screen.getByRole("button", { name: "#E7000B" }).getAttribute("aria-pressed")).toBe("true");
	});

	it("panel de 320px con el radio y la sombra de la ficha, mandos blancos de 20px", () => {
		const { container } = render(<ColorPicker />);
		const panel = container.querySelector(".w-80") as HTMLElement;
		for (const c of ["rounded-2xl", "bg-primary_alt", "p-5"]) expect(panel.className).toContain(c);
		expect(panel.className).toContain("var(--shadow-xl)");
		const thumbs = container.querySelectorAll(".size-5.rounded-full");
		expect(thumbs).toHaveLength(2);
	});

	it("se renderiza en servidor", () => {
		expect(renderToString(<ColorPicker swatches={SWATCHES} />)).toContain("#4F39F6");
	});

	it("en el HTML de servidor, cada aria-labelledby apunta a un elemento que existe", () => {
		const container = document.createElement("div");
		container.innerHTML = renderToString(<ColorPicker hueLabel="Matiz" />);
		const labelled = [...container.querySelectorAll("[aria-labelledby]")];
		expect(labelled.length).toBeGreaterThan(0);
		for (const el of labelled) {
			for (const id of (el.getAttribute("aria-labelledby") ?? "").split(/\s+/)) {
				expect(container.querySelector(`[id="${id}"]`), id).not.toBeNull();
			}
		}
		expect(container.querySelector('[role="group"][aria-label="Matiz"]')).not.toBeNull();
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(<ColorPicker swatches={SWATCHES} />);
	});
});

describe("TextEditor", () => {
	const original = { exec: document.execCommand, state: document.queryCommandState };
	afterEach(() => {
		document.execCommand = original.exec;
		document.queryCommandState = original.state;
	});
	const HTML = "<p>Revisar el <b>seguro del coche</b> antes del 15.</p>";

	it("etiqueta, área con el HTML inicial y caracteres restantes", () => {
		render(<TextEditor label="Notas" maxLength={500} defaultValue={HTML} />);
		const area = screen.getByRole("textbox", { name: "Notas" });
		expect(area.getAttribute("contenteditable")).toBe("true");
		expect(area.getAttribute("aria-multiline")).toBe("true");
		expect(area.innerHTML).toBe(HTML);
		const left = 500 - "Revisar el seguro del coche antes del 15.".length;
		expect(screen.getByText(`${left} caracteres restantes`).id).toBe(
			area.getAttribute("aria-describedby"),
		);
	});

	it("la barra aplica el formato con el modo de edición nativo y marca el activo", async () => {
		const exec = vi.fn(() => true);
		document.execCommand = exec;
		document.queryCommandState = vi.fn((c: string) => c === "bold");
		const onChange = vi.fn();
		render(<TextEditor label="Notas" defaultValue={HTML} onChange={onChange} />);
		expect(screen.getByRole("toolbar", { name: "Formato" })).toBeTruthy();
		const bold = screen.getByRole("button", { name: "Negrita" });
		expect(bold.getAttribute("aria-pressed")).toBe("false");
		await userEvent.click(bold);
		expect(exec).toHaveBeenCalledWith("bold", false, undefined);
		expect(bold.getAttribute("aria-pressed")).toBe("true");
		expect(bold.className).toContain("text-editor-icon-fg_active");
		expect(screen.getByRole("button", { name: "Cursiva" }).getAttribute("aria-pressed")).toBe("false");
		expect(onChange).toHaveBeenCalledWith(HTML);
		await userEvent.click(screen.getByRole("button", { name: "Lista" }));
		expect(exec).toHaveBeenLastCalledWith("insertUnorderedList", false, undefined);
		await userEvent.click(screen.getByRole("button", { name: "Centrar" }));
		expect(exec).toHaveBeenLastCalledWith("justifyCenter", false, undefined);
	});

	it("el enlace pide la dirección y no hace nada si se cancela", async () => {
		const exec = vi.fn(() => true);
		document.execCommand = exec;
		const prompt = vi
			.spyOn(window, "prompt")
			.mockReturnValueOnce("https://jotis.me")
			.mockReturnValueOnce(null);
		render(<TextEditor />);
		const link = screen.getByRole("button", { name: "Enlace" });
		expect(link.getAttribute("aria-pressed")).toBeNull();
		await userEvent.click(link);
		expect(prompt).toHaveBeenCalledWith("Dirección del enlace");
		expect(exec).toHaveBeenCalledWith("createLink", false, "https://jotis.me");
		await userEvent.click(link);
		expect(exec).toHaveBeenCalledTimes(1);
		prompt.mockRestore();
	});

	it("al escribir avisa con el HTML y recuenta", () => {
		const onChange = vi.fn();
		render(<TextEditor maxLength={10} onChange={onChange} placeholder="Escribe una nota" />);
		const area = screen.getByRole("textbox", { name: "Escribe una nota" });
		expect(area.getAttribute("data-placeholder")).toBe("Escribe una nota");
		expect(screen.getByText("10 caracteres restantes")).toBeTruthy();
		area.innerHTML = "<p>Hola</p>";
		fireEvent.input(area);
		expect(onChange).toHaveBeenLastCalledWith("<p>Hola</p>");
		expect(screen.getByText("6 caracteres restantes")).toBeTruthy();
		area.textContent = "Más de diez letras";
		fireEvent.input(area);
		expect(screen.getAllByText("Sobran 8 caracteres")).toHaveLength(2);
		expect(screen.getByRole("status").textContent).toBe("Sobran 8 caracteres");
		expect(area.getAttribute("aria-invalid")).toBe("true");
	});

	it("pista sin maxLength, y deshabilitado sin edición ni botones", () => {
		render(<TextEditor label="Notas" hint="Solo tú lo ves." disabled />);
		expect(screen.getByText("Solo tú lo ves.")).toBeTruthy();
		const area = screen.getByRole("textbox", { name: "Notas" });
		expect(area.getAttribute("contenteditable")).toBe("false");
		expect(area.getAttribute("aria-disabled")).toBe("true");
		expect((screen.getByRole("button", { name: "Negrita" }) as HTMLButtonElement).disabled).toBe(true);
	});

	it("textos sustituibles", () => {
		render(<TextEditor maxLength={3} labels={{ bold: "Bold", charactersLeft: (n) => `${n} left` }} />);
		expect(screen.getByRole("button", { name: "Bold" })).toBeTruthy();
		expect(screen.getByText("3 left")).toBeTruthy();
	});

	it("se renderiza en servidor con el HTML inicial", () => {
		const html = renderToString(<TextEditor label="Notas" maxLength={500} defaultValue={HTML} />);
		expect(html).toContain("<b>seguro del coche</b>");
		expect(html).toContain("459 caracteres restantes");
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(<TextEditor label="Notas" maxLength={500} defaultValue={HTML} />);
		await expectAccessibleInThemes(<TextEditor />);
	});
});

describe("MessageInput", () => {
	it("Enter envía el texto recortado y vacía; Mayús+Enter salta de línea", async () => {
		const onSend = vi.fn();
		render(<MessageInput placeholder="Pregunta a Emptor…" onSend={onSend} />);
		const box = screen.getByRole("textbox", { name: "Pregunta a Emptor…" }) as HTMLTextAreaElement;
		await userEvent.type(box, "  Hola{Shift>}{Enter}{/Shift}qué tal  ");
		expect(box.value).toBe("  Hola\nqué tal  ");
		expect(onSend).not.toHaveBeenCalled();
		await userEvent.keyboard("{Enter}");
		expect(onSend).toHaveBeenCalledWith("Hola\nqué tal");
		expect(box.value).toBe("");
	});

	it("Enviar se desactiva con el campo vacío o solo espacios", async () => {
		const onSend = vi.fn();
		render(<MessageInput onSend={onSend} />);
		const send = screen.getByRole("button", { name: "Enviar" }) as HTMLButtonElement;
		expect(send.disabled).toBe(true);
		const box = screen.getByRole("textbox", { name: "Escribe un mensaje" });
		await userEvent.type(box, "   {Enter}");
		expect(onSend).not.toHaveBeenCalled();
		expect(send.disabled).toBe(true);
		await userEvent.type(box, "Vale");
		expect(send.disabled).toBe(false);
		await userEvent.click(send);
		expect(onSend).toHaveBeenCalledWith("Vale");
	});

	it("adjuntar solo aparece con onAttach; textos sustituibles", async () => {
		const onAttach = vi.fn();
		const { rerender } = render(<MessageInput />);
		expect(screen.queryByRole("button", { name: "Adjuntar archivo" })).toBeNull();
		rerender(<MessageInput onAttach={onAttach} sendLabel="Mandar" attachLabel="Adjuntar foto" />);
		await userEvent.click(screen.getByRole("button", { name: "Adjuntar foto" }));
		expect(onAttach).toHaveBeenCalledOnce();
		expect(screen.getByRole("button", { name: "Mandar" })).toBeTruthy();
	});

	it("deshabilitado: campo y botones sin uso, al 50 %", () => {
		const { container } = render(<MessageInput disabled onAttach={() => {}} />);
		expect((screen.getByRole("textbox") as HTMLTextAreaElement).disabled).toBe(true);
		for (const b of screen.getAllByRole("button")) expect((b as HTMLButtonElement).disabled).toBe(true);
		expect((container.firstElementChild as HTMLElement).className).toContain("opacity-50");
	});

	it("se renderiza en servidor y sin infracciones de axe", async () => {
		expect(renderToString(<MessageInput placeholder="Pregunta a Emptor…" />)).toContain(
			"Pregunta a Emptor…",
		);
		await expectAccessibleInThemes(<MessageInput placeholder="Pregunta a Emptor…" onAttach={() => {}} />);
	});
});

describe("NumberInput", () => {
	const field = (name = "Invitados") => screen.getByRole("textbox", { name }) as HTMLInputElement;

	it("las flechas respetan mínimo, máximo y paso, y + se deshabilita en el máximo", async () => {
		const onChange = vi.fn();
		render(<NumberInput label="Invitados" defaultValue={3} max={4} onChange={onChange} />);
		await userEvent.click(field());
		await userEvent.keyboard("{ArrowUp}{ArrowUp}");
		expect(field().value).toBe("4");
		expect(onChange).toHaveBeenLastCalledWith(4);
		const plus = screen.getByRole("button", { name: "Sumar" }) as HTMLButtonElement;
		expect(plus.disabled).toBe(true);
		await userEvent.keyboard("{ArrowDown}");
		expect(field().value).toBe("3");
	});

	it("los botones suman y restan el paso sin pasar del mínimo", async () => {
		render(<NumberInput label="Invitados" defaultValue={1} min={0} step={1} />);
		await userEvent.click(screen.getByRole("button", { name: "Restar" }));
		expect(field().value).toBe("0");
		expect((screen.getByRole("button", { name: "Restar" }) as HTMLButtonElement).disabled).toBe(true);
		await userEvent.click(screen.getByRole("button", { name: "Sumar" }));
		expect(field().value).toBe("1");
	});

	it("lee y muestra el decimal con coma (es-ES)", async () => {
		const onChange = vi.fn();
		render(<NumberInput label="Horas" step={0.5} onChange={onChange} />);
		const input = field("Horas");
		await userEvent.type(input, "12,5");
		await userEvent.tab();
		expect(onChange).toHaveBeenLastCalledWith(12.5);
		expect(input.value).toBe("12,5");
	});

	it("vertical: chevrons apilados detrás, con los mismos nombres", () => {
		const { container } = render(
			<NumberInput label="Invitados" orientation="vertical" defaultValue={2} />,
		);
		const [up, down] = screen.getAllByRole("button");
		expect(up?.getAttribute("aria-label")).toBe("Sumar");
		expect(down?.getAttribute("aria-label")).toBe("Restar");
		expect(container.querySelector(".w-7.border-l")).not.toBeNull();
	});

	it("error enlazado con aria-invalid y la etiqueta visible da nombre al campo", () => {
		render(<NumberInput label="Invitados" error="Como mucho, 12." defaultValue={20} />);
		const input = field();
		expect(input.getAttribute("aria-invalid")).toBe("true");
		const described = (input.getAttribute("aria-describedby") ?? "")
			.split(" ")
			.map((id) => document.getElementById(id)?.textContent)
			.join(" ");
		expect(described).toContain("Como mucho, 12.");
		expect(screen.getByText("Como mucho, 12.").className).toContain("text-error-primary");
	});

	it("nombres de los botones sustituibles y mismo alto que Input en lg", () => {
		render(<NumberInput label="Invitados" size="lg" decrementLabel="Menos" incrementLabel="Más" />);
		expect(screen.getByRole("button", { name: "Menos" })).toBeTruthy();
		expect(field().closest(".rounded-lg")?.className).toContain("min-h-11");
	});

	it("se renderiza en servidor", () => {
		const html = renderToString(<NumberInput label="Invitados" defaultValue={3} />);
		expect(html).toContain('value="3"');
		expect(html).toContain("Invitados");
		expect(danglingAriaRefsOnServer(html)).toEqual([]);
		expect(
			danglingAriaRefsOnServer(
				renderToString(
					<NumberInput label="Horas" orientation="vertical" hint="Pista" error="Error" />,
				),
			),
		).toEqual([]);
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<div>
				<NumberInput label="Invitados" defaultValue={3} />
				<NumberInput
					label="Horas"
					orientation="vertical"
					defaultValue={2}
					hint="De media hora en media hora."
				/>
				<NumberInput label="Error" error="Como mucho, 12." defaultValue={20} />
				<NumberInput label="Deshabilitado" disabled defaultValue={1} />
			</div>,
		);
	});
});

describe("TagInput", () => {
	const field = () => screen.getByRole("textbox", { name: "Etiquetas" }) as HTMLInputElement;
	const tagTexts = () => screen.queryAllByRole("listitem").map((li) => li.textContent);

	it("Enter y coma añaden; no entran repetidas ni vacías; Retroceso en vacío quita la última", async () => {
		const onChange = vi.fn();
		render(<TagInput label="Etiquetas" onChange={onChange} />);
		await userEvent.type(field(), "diseño{Enter}");
		expect(tagTexts()).toEqual(["diseño"]);
		expect(field().value).toBe("");
		await userEvent.type(field(), "diseño{Enter}   {Enter}");
		expect(tagTexts()).toEqual(["diseño"]);
		await userEvent.type(field(), "código,");
		expect(tagTexts()).toEqual(["diseño", "código"]);
		expect(onChange).toHaveBeenLastCalledWith(["diseño", "código"]);
		await userEvent.type(field(), "{Backspace}");
		expect(tagTexts()).toEqual(["diseño"]);
		expect(onChange).toHaveBeenLastCalledWith(["diseño"]);
	});

	it("Retroceso con texto escrito borra letras, no etiquetas", async () => {
		render(<TagInput label="Etiquetas" defaultValue={["diseño"]} />);
		await userEvent.type(field(), "ab{Backspace}");
		expect(field().value).toBe("a");
		expect(tagTexts()).toEqual(["diseño"]);
	});

	it("la X se alcanza con Tab, quita su etiqueta y devuelve el foco al campo", async () => {
		render(<TagInput label="Etiquetas" defaultValue={["diseño", "código"]} />);
		await userEvent.tab();
		const x = screen.getByRole("button", { name: "Quitar diseño" });
		expect(document.activeElement).toBe(x);
		await userEvent.keyboard("{Enter}");
		expect(tagTexts()).toEqual(["código"]);
		expect(document.activeElement).toBe(field());
	});

	it("outside: las etiquetas van debajo del marco", () => {
		render(<TagInput label="Etiquetas" placement="outside" defaultValue={["diseño"]} />);
		const control = field().parentElement as HTMLElement;
		const list = screen.getByRole("list");
		expect(control.contains(list)).toBe(false);
		expect(control.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
	});

	it("inside: el marco admite varias líneas y crece en alto", () => {
		render(<TagInput label="Etiquetas" defaultValue={["a", "b", "c"]} />);
		const control = field().parentElement as HTMLElement;
		expect(control.className).toContain("flex-wrap");
		expect(control.contains(screen.getByRole("list"))).toBe(true);
	});

	it("controlado: manda el padre", async () => {
		const onChange = vi.fn();
		render(<TagInput label="Etiquetas" value={["fija"]} onChange={onChange} />);
		await userEvent.type(field(), "nueva{Enter}");
		expect(onChange).toHaveBeenCalledWith(["fija", "nueva"]);
		expect(tagTexts()).toEqual(["fija"]);
	});

	it("error enlazado, deshabilitado sin X y name con un campo por etiqueta", () => {
		const { container } = render(
			<TagInput
				label="Etiquetas"
				error="Pon al menos una."
				disabled
				name="tags"
				defaultValue={["a", "b"]}
			/>,
		);
		expect(field().getAttribute("aria-invalid")).toBe("true");
		expect(screen.queryByRole("button")).toBeNull();
		expect(screen.getByRole("list").getAttribute("aria-disabled")).toBe("true");
		expect(
			[...container.querySelectorAll<HTMLInputElement>("input[name=tags]")].map((i) => i.value),
		).toEqual(["a", "b"]);
	});

	it("se renderiza en servidor", () => {
		const html = renderToString(<TagInput label="Etiquetas" defaultValue={["diseño"]} />);
		expect(html).toContain("diseño");
		expect(html).toContain("Añadir etiqueta");
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<div>
				<TagInput
					label="Etiquetas"
					defaultValue={["diseño", "código"]}
					hint="Enter o coma para añadir."
				/>
				<TagInput label="Fuera" placement="outside" defaultValue={["diseño"]} />
				<TagInput label="Error" error="Pon al menos una." />
			</div>,
		);
	});
});

describe("VerificationCodeInput", () => {
	const cells = () => screen.getAllByRole("textbox") as HTMLInputElement[];
	const values = () =>
		cells()
			.map((c) => c.value)
			.join("");

	it("escribir avanza el foco; Retroceso borra y retrocede", async () => {
		render(<VerificationCodeInput label="Código de verificación" />);
		await userEvent.click(cells()[0] as HTMLInputElement);
		await userEvent.keyboard("481");
		expect(values()).toBe("481");
		expect(document.activeElement).toBe(cells()[3]);
		await userEvent.keyboard("{Backspace}");
		expect(values()).toBe("48");
		expect(document.activeElement).toBe(cells()[2]);
		await userEvent.keyboard("{Backspace}");
		expect(values()).toBe("4");
		expect(document.activeElement).toBe(cells()[1]);
	});

	it("pegar el código entero rellena todo, enfoca la última y avisa una sola vez", async () => {
		const onComplete = vi.fn();
		const onChange = vi.fn();
		render(<VerificationCodeInput label="Código" onComplete={onComplete} onChange={onChange} />);
		await userEvent.click(cells()[0] as HTMLInputElement);
		await userEvent.paste("482913");
		expect(values()).toBe("482913");
		expect(document.activeElement).toBe(cells()[5]);
		expect(onComplete).toHaveBeenCalledTimes(1);
		expect(onComplete).toHaveBeenCalledWith("482913");
		expect(onChange).toHaveBeenLastCalledWith("482913");
	});

	it("pasting another whole code replaces it from the first box, wherever the focus is, and calls onComplete", async () => {
		const onComplete = vi.fn();
		render(<VerificationCodeInput label="Código" defaultValue="482913" onComplete={onComplete} />);
		await userEvent.click(cells()[5] as HTMLInputElement);
		await userEvent.paste("705518");
		expect(values()).toBe("705518");
		expect(onComplete).toHaveBeenCalledExactlyOnceWith("705518");
	});

	it("correcting one digit of a whole code does not call onComplete", async () => {
		const onComplete = vi.fn();
		const onChange = vi.fn();
		render(
			<VerificationCodeInput
				label="Código"
				defaultValue="482913"
				onComplete={onComplete}
				onChange={onChange}
			/>,
		);
		await userEvent.click(cells()[2] as HTMLInputElement);
		await userEvent.keyboard("7");
		expect(onChange).toHaveBeenLastCalledWith("487913");
		expect(onComplete).not.toHaveBeenCalled();
	});

	it("el autocompletado (valor entero en la primera casilla) también reparte", () => {
		const onComplete = vi.fn();
		render(<VerificationCodeInput label="Código" digits={4} onComplete={onComplete} />);
		fireEvent.change(cells()[0] as HTMLInputElement, { target: { value: "7351" } });
		expect(values()).toBe("7351");
		expect(onComplete).toHaveBeenCalledWith("7351");
	});

	it("las letras no entran y escribir sobre una cifra la sustituye", async () => {
		render(<VerificationCodeInput label="Código" digits={4} defaultValue="12" />);
		await userEvent.click(cells()[0] as HTMLInputElement);
		await userEvent.keyboard("a");
		expect(values()).toBe("12");
		await userEvent.keyboard("9");
		expect(values()).toBe("92");
		expect(document.activeElement).toBe(cells()[1]);
	});

	it("flechas para moverse entre casillas", async () => {
		render(<VerificationCodeInput label="Código" digits={4} />);
		await userEvent.click(cells()[1] as HTMLInputElement);
		await userEvent.keyboard("{ArrowRight}");
		expect(document.activeElement).toBe(cells()[2]);
		await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
		expect(document.activeElement).toBe(cells()[0]);
	});

	it("casillas con nombre dentro de un grupo con la etiqueta, solo cifras y one-time-code en la primera", () => {
		render(<VerificationCodeInput label="Código de verificación" />);
		const group = screen.getByRole("group", { name: "Código de verificación" });
		const all = cells();
		expect(all).toHaveLength(6);
		all.forEach((c, i) => {
			expect(group.contains(c)).toBe(true);
			expect(c.getAttribute("aria-label")).toBe(`Dígito ${i + 1} de 6`);
			expect(c.getAttribute("inputmode")).toBe("numeric");
		});
		expect(all[0]?.getAttribute("autocomplete")).toBe("one-time-code");
		expect(all[1]?.getAttribute("autocomplete")).toBe("off");
		// La etiqueta visible enfoca la primera casilla.
		expect(screen.getByText("Código de verificación").closest("label")?.getAttribute("for")).toBe(
			all[0]?.id,
		);
	});

	it("4 dígitos sin guion; 6 con el guion decorativo entre el tercero y el cuarto", () => {
		const { container, rerender } = render(<VerificationCodeInput label="Código" digits={4} />);
		expect(container.querySelector('[aria-hidden="true"]')).toBeNull();
		rerender(<VerificationCodeInput label="Código" digits={6} />);
		expect(container.querySelector('[aria-hidden="true"]')?.textContent).toBe("-");
	});

	it("tamaños, error enlazado al grupo y nombre sustituible", () => {
		render(
			<VerificationCodeInput
				label="Código"
				size="lg"
				error="Ese código ha caducado."
				digitLabel={(n, t) => `Cifra ${n}/${t}`}
			/>,
		);
		const first = cells()[0] as HTMLInputElement;
		expect(first.parentElement?.className).toContain("w-24");
		expect(first.className).toContain("aspect-square");
		expect(first.getAttribute("aria-invalid")).toBe("true");
		expect(first.getAttribute("aria-label")).toBe("Cifra 1/6");
		const group = screen.getByRole("group");
		expect(document.getElementById(group.getAttribute("aria-describedby") ?? "")?.textContent).toBe(
			"Ese código ha caducado.",
		);
	});

	it("se renderiza en servidor sin referencias rotas", () => {
		const html = renderToString(
			<VerificationCodeInput label="Código" hint="Te lo hemos enviado por correo." />,
		);
		expect(danglingAriaRefsOnServer(html)).toEqual([]);
		expect(html).toContain("Dígito 6 de 6");
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<div>
				<VerificationCodeInput
					label="Código"
					defaultValue="482"
					hint="Te lo hemos enviado por correo."
				/>
				<VerificationCodeInput
					label="Código corto"
					digits={4}
					size="sm"
					error="Ese código ha caducado."
				/>
			</div>,
		);
	});
});

describe("TagInput: varias de una vez", () => {
	it("pegar «rojo,verde» y Enter crea dos etiquetas", async () => {
		render(<TagInput label="Etiquetas" defaultValue={["verde"]} />);
		const field = screen.getByRole("textbox", { name: "Etiquetas" });
		await userEvent.click(field);
		await userEvent.paste("rojo, verde,,azul,rojo");
		await userEvent.keyboard("{Enter}");
		expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual([
			"verde",
			"rojo",
			"azul",
		]);
	});
});
