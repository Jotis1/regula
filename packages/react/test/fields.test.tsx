import { render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { CurrencyEuro, Mail01, SearchLg, User01 } from "@untitledui/icons";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { Input, Select, Textarea } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const controlOf = (el: HTMLElement) => el.parentElement as HTMLElement;
/** Texto de los elementos a los que apunta `aria-describedby`. */
const description = (el: HTMLElement) =>
	(el.getAttribute("aria-describedby") ?? "")
		.split(" ")
		.map((id) => document.getElementById(id)?.textContent ?? "")
		.join(" ");

describe("Input", () => {
	it("enlaza la etiqueta visible con el campo y muestra la pista", () => {
		render(<Input label="Correo" hint="Solo lo usamos para avisos." placeholder="tu@jotis.me" />);
		const input = screen.getByLabelText("Correo");
		expect(input.tagName).toBe("INPUT");
		expect(description(input)).toBe("Solo lo usamos para avisos.");
		expect(input.hasAttribute("aria-invalid")).toBe(false);
		expect(input.getAttribute("placeholder")).toBe("tu@jotis.me");
	});

	it("con error: texto bajo el campo, aria-invalid enlazado al mensaje, borde e icono de error", () => {
		render(<Input label="Correo" hint="Pista" error="Introduce un correo válido." />);
		const input = screen.getByLabelText("Correo");
		expect(input.getAttribute("aria-invalid")).toBe("true");
		expect(description(input)).toBe("Introduce un correo válido.");
		expect(screen.queryByText("Pista")).toBeNull();
		expect(screen.getByText("Introduce un correo válido.").className).toContain("text-error-primary");
		const control = controlOf(input);
		expect(control.className).toContain("var(--border-error_subtle)");
		expect(control.className).toContain(
			"focus-within:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-error)]",
		);
		expect(control.className).not.toContain("focus-ring");
		expect(control.querySelector(".text-fg-error-secondary svg")).not.toBeNull();
	});

	it("error = true marca el campo sin mensaje", () => {
		render(<Input label="Correo" error />);
		const input = screen.getByLabelText("Correo");
		expect(input.getAttribute("aria-invalid")).toBe("true");
		expect(input.hasAttribute("aria-describedby")).toBe(false);
	});

	it("con teclado el foco es solo el borde de 2px border-brand, sin anillo exterior", async () => {
		render(<Input label="Nombre" />);
		await userEvent.tab();
		const input = screen.getByLabelText("Nombre");
		expect(document.activeElement).toBe(input);
		const control = controlOf(input).className;
		expect(control).toContain(
			"focus-within:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)]",
		);
		expect(control).not.toContain("focus-ring");
		expect(control).not.toContain("focus-visible");
	});

	it("asterisco de obligatorio oculto a lectores, en marca y en rojo con error", () => {
		const { rerender } = render(<Input label="Correo" required />);
		const star = screen.getByText("*");
		expect(star.getAttribute("aria-hidden")).toBe("true");
		expect(star.className).toContain("text-brand-tertiary");
		expect((screen.getByRole("textbox", { name: "Correo" }) as HTMLInputElement).required).toBe(true);
		rerender(<Input label="Correo" required error="Falta" />);
		expect(screen.getByText("*").className).toContain("text-error-primary");
	});

	it.each([
		["sm", "", "text-sm"],
		["md", "min-h-10", "text-md"],
		["lg", "min-h-11", "text-md"],
	] as const)("tamaño %s", (size, height, text) => {
		render(<Input label="Campo" size={size} />);
		const input = screen.getByLabelText("Campo");
		if (height) expect(controlOf(input).className).toContain(height);
		expect(input.className).toContain(text);
	});

	it("iconos inicial (20px) y final (16px)", () => {
		render(<Input label="Importe" icon={SearchLg} trailing={CurrencyEuro} />);
		const svgs = controlOf(screen.getByLabelText("Importe")).querySelectorAll("svg");
		expect(svgs).toHaveLength(2);
		expect(svgs[0]?.getAttribute("width")).toBe("20");
		expect(svgs[1]?.getAttribute("width")).toBe("16");
	});

	it("deshabilitado: 50 % en el control y sin foco", async () => {
		render(<Input label="Usuario" disabled defaultValue="jotis" />);
		const input = screen.getByLabelText("Usuario");
		expect((input as HTMLInputElement).disabled).toBe(true);
		expect(controlOf(input).className).toContain("opacity-50");
		await userEvent.tab();
		expect(document.activeElement).not.toBe(input);
	});

	it("pasa los atributos de <input> y escribe", async () => {
		const onChange = vi.fn();
		render(<Input label="Correo" type="email" name="email" onChange={onChange} />);
		const input = screen.getByLabelText("Correo");
		expect(input.getAttribute("type")).toBe("email");
		await userEvent.type(input, "a@b");
		expect(onChange).toHaveBeenCalledTimes(3);
	});

	it("se renderiza en servidor con ids estables", () => {
		const html = renderToStaticMarkup(<Input label="Correo" hint="Pista" />);
		const id = html.match(/for="([^"]+)"/)?.[1];
		expect(id).toBeTruthy();
		expect(html).toContain(`aria-describedby="${id}-hint"`);
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<div>
				<Input label="Correo" required icon={Mail01} hint="Pista" />
				<Input label="Error" error="Introduce un correo válido." />
				<Input label="Usuario" disabled defaultValue="jotis" />
			</div>,
		);
	});
});

describe("Input: texto delante, desplegables y contraseña", () => {
	const control = (input: HTMLElement) => input.closest(".rounded-lg") as HTMLElement;

	it("prefix: se ve delante, separado por el borde y fuera del valor", async () => {
		const onChange = vi.fn();
		render(<Input label="Web" prefix="https://" onChange={(e) => onChange(e.target.value)} />);
		const input = screen.getByLabelText("Web") as HTMLInputElement;
		const prefix = screen.getByText("https://");
		expect(prefix.className).toContain("text-tertiary");
		expect(control(input).contains(prefix)).toBe(true);
		expect(input.parentElement?.className).toContain("border-l border-primary");
		await userEvent.type(input, "jotis.me");
		expect(input.value).toBe("jotis.me");
		expect(onChange).toHaveBeenLastCalledWith("jotis.me");
	});

	it("desplegable delante: su onChange va aparte del texto y tiene su propio nombre", async () => {
		const onPrefix = vi.fn();
		render(
			<Input
				label="Teléfono"
				defaultValue="612 345 678"
				leadingSelect={{ label: "Prefijo", options: ["+34", "+351"], onChange: onPrefix }}
			/>,
		);
		const input = screen.getByLabelText("Teléfono") as HTMLInputElement;
		const select = screen.getByRole("button", { name: /Prefijo/ });
		expect(select.textContent).toBe("+34");
		await userEvent.click(select);
		await userEvent.click(screen.getByRole("option", { name: "+351" }));
		expect(onPrefix).toHaveBeenCalledWith("+351");
		expect(select.textContent).toBe("+351");
		expect(input.value).toBe("612 345 678");
		expect(control(input).contains(select)).toBe(true);
		// Sin separador entre el desplegable y el texto, como en el Figma.
		expect(input.parentElement?.className).not.toContain("border-l");
	});

	it("desplegable detrás con su nombre accesible, y su valor viaja con `name`", () => {
		const { container } = render(
			<form>
				<Input
					label="Importe"
					trailingSelect={{
						label: "Divisa",
						name: "divisa",
						options: ["EUR", "USD"],
						defaultValue: "EUR",
					}}
				/>
			</form>,
		);
		const select = screen.getByRole("button", { name: /Divisa/ });
		expect(select.textContent).toBe("EUR");
		expect(new FormData(container.querySelector("form") as HTMLFormElement).get("divisa")).toBe("EUR");
		expect(screen.getByRole("textbox", { name: "Importe" })).toBeTruthy();
	});

	it("el desplegable exige label en el tipo", () => {
		// @ts-expect-error: sin `label` el desplegable no tendría nombre accesible.
		const ok = <Input label="Teléfono" leadingSelect={{ options: ["+34"] }} />;
		expect(ok).toBeTruthy();
	});

	it("contraseña: el botón muestra y oculta sin perder el texto ni el foco", async () => {
		render(<Input label="Contraseña" type="password" />);
		const input = screen.getByLabelText("Contraseña") as HTMLInputElement;
		await userEvent.type(input, "secreta1");
		const button = screen.getByRole("button", { name: "Mostrar contraseña" });
		expect(button.getAttribute("aria-pressed")).toBe("false");
		await userEvent.click(button);
		expect(input.type).toBe("text");
		expect(input.value).toBe("secreta1");
		expect(document.activeElement).toBe(button);
		expect(button.getAttribute("aria-label")).toBe("Ocultar contraseña");
		expect(button.getAttribute("aria-pressed")).toBe("true");
		await userEvent.click(button);
		expect(input.type).toBe("password");
	});

	it("a secret goes in mono, with its dots apart only while hidden", async () => {
		render(<Input label="Clave" type="password" defaultValue="abc" />);
		const input = screen.getByLabelText("Clave");
		expect(input.className).toMatch(/font-mono.*tracking-/);
		await userEvent.click(screen.getByRole("button", { name: "Mostrar contraseña" }));
		expect(input.className).toContain("font-mono");
		expect(input.className).not.toContain("tracking-");
	});

	it("contraseña: nombres sustituibles y sin botón con revealable={false}", () => {
		const { rerender } = render(
			<Input label="Clave" type="password" revealLabels={{ show: "Ver", hide: "Tapar" }} />,
		);
		expect(screen.getByRole("button", { name: "Ver" })).toBeTruthy();
		rerender(<Input label="Clave" type="password" revealable={false} />);
		expect(screen.queryByRole("button")).toBeNull();
		expect((screen.getByLabelText("Clave") as HTMLInputElement).type).toBe("password");
	});

	it("un campo de texto se pinta en servidor igual que antes: sin tramos ni botón", () => {
		const html = renderToStaticMarkup(<Input label="Correo" id="c" hint="Pista" />);
		expect(html).not.toContain("<button");
		expect(html).not.toContain("border-l");
		expect(html).toMatch(/<div class="[^"]*rounded-lg[^"]*"><input id="c"/);
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<div>
				<Input label="Web" prefix="https://" />
				<Input label="Teléfono" leadingSelect={{ label: "Prefijo", options: ["+34", "+351"] }} />
				<Input label="Importe" trailingSelect={{ label: "Divisa", options: ["EUR", "USD"] }} />
				<Input label="Contraseña" type="password" />
			</div>,
		);
	});
});

describe("Textarea", () => {
	it("4 filas por defecto, alto mínimo 104px y redimensionable en vertical", () => {
		render(<Textarea label="Descripción" hint="Máximo 280 caracteres." />);
		const ta = screen.getByLabelText("Descripción");
		expect(ta.tagName).toBe("TEXTAREA");
		expect(ta.getAttribute("rows")).toBe("4");
		expect(ta.className).toContain("min-h-[104px]");
		expect(ta.className).toContain("resize-y");
		expect(description(ta)).toBe("Máximo 280 caracteres.");
	});

	it("error con aria-invalid y foco con teclado", async () => {
		render(<Textarea label="Nota" error="Demasiado larga." rows={6} />);
		const ta = screen.getByLabelText("Nota");
		expect(ta.getAttribute("rows")).toBe("6");
		expect(ta.getAttribute("aria-invalid")).toBe("true");
		expect(description(ta)).toBe("Demasiado larga.");
		await userEvent.tab();
		expect(document.activeElement).toBe(ta);
	});

	it("con teclado el foco es solo el borde de 2px, sin anillo exterior", async () => {
		render(<Textarea label="Comentario" />);
		await userEvent.tab();
		const ta = screen.getByLabelText("Comentario");
		expect(document.activeElement).toBe(ta);
		const frame = ta.closest("[class*='focus-within']") as HTMLElement | null;
		const cls = (frame ?? ta).className;
		expect(cls).not.toContain("focus-ring");
		expect(cls).not.toContain("has-[:focus-visible]");
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(<Textarea label="Descripción" hint="Pista" />);
	});
});

describe("Select", () => {
	it("no es un menú nativo: un botón con la lista y un <select> oculto para el formulario", async () => {
		render(
			<Select
				label="Categoría"
				name="categoria"
				placeholder="Elige una"
				options={["Hogar", { value: "ocio", label: "Ocio" }]}
			/>,
		);
		const trigger = screen.getByRole("button", { name: /Categoría/ });
		expect(trigger.tagName).toBe("BUTTON");
		expect(trigger.getAttribute("aria-haspopup")).toBe("listbox");
		expect(screen.queryByRole("listbox")).toBeNull();
		expect(trigger.textContent).toBe("Elige una");
		await userEvent.click(trigger);
		const opts = screen.getAllByRole("option");
		expect(opts.map((o) => o.textContent)).toEqual(["Hogar", "Ocio"]);
	});

	it("↓ abre la lista, elige y Enter devuelve el foco al campo con el valor", async () => {
		const onChange = vi.fn();
		render(
			<Select label="Categoría" placeholder="Elige" options={["Hogar", "Ocio"]} onChange={onChange} />,
		);
		const trigger = screen.getByRole("button", { name: /Categoría/ });
		await userEvent.tab();
		expect(document.activeElement).toBe(trigger);
		await userEvent.keyboard("{ArrowDown}");
		expect(screen.getByRole("listbox")).not.toBeNull();
		await userEvent.keyboard("{ArrowDown}{Enter}");
		expect(onChange).toHaveBeenCalledWith("Ocio");
		await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
		// React Aria devuelve el foco al cerrar la lista, en otra tarea
		await waitFor(() => expect(document.activeElement).toBe(trigger));
		expect(trigger.textContent).toBe("Ocio");
	});

	it("controlado: el campo enseña `value` y `onChange` recibe el valor, no el evento", async () => {
		const onChange = vi.fn();
		render(<Select label="Categoría" options={["Hogar", "Ocio"]} value="Hogar" onChange={onChange} />);
		const trigger = screen.getByRole("button", { name: /Categoría/ });
		expect(trigger.textContent).toBe("Hogar");
		await userEvent.click(trigger);
		await userEvent.click(screen.getByRole("option", { name: "Ocio" }));
		expect(onChange).toHaveBeenCalledExactlyOnceWith("Ocio");
		expect(trigger.textContent).toBe("Hogar");
	});

	it("sin placeholder parte con la primera opción; la elegida lleva un check", async () => {
		render(<Select label="Categoría" options={["Hogar", "Ocio"]} />);
		const trigger = screen.getByRole("button", { name: /Categoría/ });
		expect(trigger.textContent).toBe("Hogar");
		await userEvent.click(trigger);
		const chosen = screen.getByRole("option", { name: "Hogar" });
		expect(chosen.getAttribute("aria-selected")).toBe("true");
		expect(chosen.querySelector("svg")).not.toBeNull();
		expect(chosen.querySelector(".text-fg-brand-primary")).not.toBeNull();
		expect(screen.getByRole("option", { name: "Ocio" }).querySelector("svg")).toBeNull();
	});

	it("el valor viaja en un formulario con `name`", async () => {
		const { container } = render(
			<form>
				<Select label="Categoría" name="categoria" options={["Hogar", "Ocio"]} defaultValue="Ocio" />
			</form>,
		);
		const form = container.querySelector("form") as HTMLFormElement;
		expect(new FormData(form).get("categoria")).toBe("Ocio");
		await userEvent.click(screen.getByRole("button", { name: /Categoría/ }));
		await userEvent.click(screen.getByRole("option", { name: "Hogar" }));
		expect(new FormData(form).get("categoria")).toBe("Hogar");
	});

	it("deshabilitado: no abre", async () => {
		render(<Select label="Categoría" options={["Hogar"]} disabled />);
		const trigger = screen.getByRole("button", { name: /Categoría/ }) as HTMLButtonElement;
		expect(trigger.disabled).toBe(true);
		await userEvent.click(trigger);
		expect(screen.queryByRole("listbox")).toBeNull();
	});

	it("opciones con apoyo, icono, avatar y punto: el apoyo y el icono salen también en el campo", async () => {
		render(
			<Select
				label="Responsable"
				icon={User01}
				defaultValue="olivia"
				options={[
					{
						value: "olivia",
						label: "Olivia Rhye",
						supporting: "@olivia",
						avatar: {},
					},
					{ value: "phoenix", label: "Phoenix Baker", icon: User01 },
					{ value: "lana", label: "Lana Steiner", dot: "success", disabled: true },
				]}
			/>,
		);
		const trigger = screen.getByRole("button", { name: /Responsable/ });
		expect(trigger.textContent).toContain("Olivia Rhye");
		expect(trigger.textContent).toContain("@olivia");
		expect(trigger.querySelectorAll("svg").length).toBeGreaterThanOrEqual(2); // icono del campo + chevron
		expect(within(trigger).getByText("@olivia").className).toContain("text-tertiary");
		await userEvent.click(trigger);
		const opts = screen.getAllByRole("option");
		expect(opts[0]?.textContent).toContain("@olivia");
		expect(opts[0]?.querySelector("svg")).not.toBeNull(); // el avatar sin foto es el icono de usuario
		expect(opts[1]?.querySelector("svg")).not.toBeNull();
		expect(opts[2]?.querySelector(".bg-utility-green-500")).not.toBeNull();
		expect(opts[2]?.getAttribute("aria-disabled")).toBe("true");
	});

	it("error marcado, pista enlazada, chevron e icono", () => {
		render(<Select label="Categoría" icon={SearchLg} options={["Hogar"]} error="Elige una categoría." />);
		const select = screen.getByRole("button", { name: /Categoría/ });
		expect(select.closest("[data-invalid]")).not.toBeNull();
		expect(description(select).trim()).toBe("Elige una categoría.");
		expect(select.querySelectorAll("svg")).toHaveLength(2);
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<Select label="Categoría" placeholder="Elige una" options={["Hogar", "Ocio"]} hint="Pista" />,
		);
	});
});
