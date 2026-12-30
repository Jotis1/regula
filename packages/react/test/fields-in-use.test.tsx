// The form fields as people use them: emptying the form, leaving a field half way, trying a code again.
import { act, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { type ReactNode, useState } from "react";
import { expect, it, vi } from "vitest";
import {
	Autocomplete,
	Input,
	MultiSelect,
	NumberInput,
	RadioGroup,
	RegulaMessages,
	Select,
	TagInput,
	VerificationCodeInput,
} from "../src/index.js";

const form = () => screen.getByRole("form") as HTMLFormElement;
const sent = () => [...new FormData(form())].map(([name, value]) => `${name}=${value}`).join("&");
const inForm = (children: ReactNode) => render(<form aria-label="Alta">{children}</form>);
const reset = () => act(() => form().reset());

it("emptying the form gives every field back its first value", async () => {
	inForm(
		<>
			<MultiSelect label="Equipo" name="m" options={["Ford", "Zaphod"]} defaultValue={["Ford"]} />
			<MultiSelect
				display="tags"
				label="Planeta"
				name="p"
				options={["Tierra"]}
				defaultValue={["Tierra"]}
			/>
			<TagInput label="Temas" name="t" defaultValue={["uno"]} />
			<TagInput multiline label="Notas" name="n" defaultValue={["dos"]} />
			<VerificationCodeInput label="Código" name="c" digits={4} defaultValue="12" />
			<Input label="Tarjeta" type="card" name="k" defaultValue="4111" />
			<Select label="Turno" name="s" options={["Comida", "Cena"]} defaultValue="Cena" />
			<Select searchable label="Barrio" name="b" options={["Norte", "Sur"]} defaultValue="Sur" />
			<Autocomplete label="Calle" name="a" defaultValue="Mayor" />
			<Input
				label="Teléfono"
				name="tel"
				leadingSelect={{
					label: "Prefijo",
					name: "x",
					options: ["+34", "+351"],
					defaultValue: "+351",
				}}
			/>
		</>,
	);
	const first = sent();
	expect(first).toBe("m=Ford&p=Tierra&t=uno&n=dos&c=12&k=4111&s=Cena&b=Sur&a=Mayor&x=+351&tel=");
	// With nothing changed, what is seen is still what is sent
	reset();
	expect(sent()).toBe(first);

	await userEvent.click(screen.getByRole("button", { name: "Quitar uno" }));
	await userEvent.click(screen.getByRole("button", { name: "Quitar dos" }));
	await userEvent.type(screen.getByRole("textbox", { name: "Temas" }), "tres{Enter}");
	await userEvent.type(screen.getByRole("textbox", { name: "Dígito 3 de 4" }), "3");
	await userEvent.type(screen.getByRole("textbox", { name: "Tarjeta" }), "2");
	await userEvent.type(screen.getByRole("combobox", { name: "Calle" }), " 3");
	await userEvent.click(screen.getByRole("button", { name: /Turno/ }));
	await userEvent.click(screen.getByRole("option", { name: "Comida" }));
	await userEvent.click(screen.getByRole("button", { name: /Equipo/ }));
	await userEvent.click(screen.getByRole("option", { name: "Zaphod" }));
	await userEvent.keyboard("{Escape}");
	expect(sent()).not.toBe(first);
	reset();
	expect(sent()).toBe(first);
	expect(screen.getByRole("button", { name: /Turno/ }).textContent).toContain("Cena");
});

it("emptying the form takes away what it said was missing", () => {
	inForm(
		<>
			<RadioGroup label="Turno" name="r" required options={[{ value: "a", label: "Uno" }]} />
			<NumberInput label="Personas" required />
			<MultiSelect label="Equipo" required options={["Ford"]} />
		</>,
	);
	const wrong = () => document.querySelectorAll("p.text-error-primary").length;
	act(() => void form().checkValidity());
	expect(wrong()).toBe(3);
	reset();
	expect(wrong()).toBe(0);
});

it("Select searchable: disabled it is not sent, and erasing the text does not forget the option", async () => {
	const onChange = vi.fn();
	const field = (disabled: boolean) => (
		<form aria-label="Alta">
			<Select
				searchable
				label="Barrio"
				name="b"
				options={["Norte", "Sur"]}
				defaultValue="Sur"
				disabled={disabled}
				onChange={onChange}
			/>
		</form>
	);
	const { rerender } = render(field(true));
	expect(sent()).toBe("");
	rerender(field(false));
	const input = screen.getByRole("combobox", { name: "Barrio" }) as HTMLInputElement;
	expect(screen.getByRole("button", { name: /Ver opciones/ })).toBeTruthy();
	await userEvent.clear(input);
	await userEvent.tab();
	expect(input.value).toBe("Sur");
	expect(sent()).toBe("b=Sur");
	expect(onChange).not.toHaveBeenCalled();
	await userEvent.clear(input);
	await userEvent.type(input, "nor{Enter}");
	expect(sent()).toBe("b=Norte");
	expect(onChange).toHaveBeenCalledExactlyOnceWith("Norte");
});

it("what appears on leaving a field waits until the press ends", async () => {
	render(
		<>
			<Autocomplete label="Correo" type="email" />
			<button type="button">Enviar</button>
		</>,
	);
	const user = userEvent.setup();
	const question = () => screen.queryByRole("button", { name: /Querías decir/ });
	const mail = screen.getByRole("combobox", { name: "Correo" });
	await user.type(mail, "ana@gmai.com{Escape}");
	await user.pointer({ keys: "[MouseLeft>]", target: screen.getByRole("button", { name: "Enviar" }) });
	expect(document.activeElement).not.toBe(mail);
	expect(question()).toBeNull();
	await user.pointer("[/MouseLeft]");
	expect(question()).not.toBeNull();
});

it("TagInput: what is written becomes a tag on leaving, in time to be sent", async () => {
	const onSubmit = vi.fn();
	render(
		<form
			aria-label="Alta"
			onSubmit={(e) => {
				e.preventDefault();
				onSubmit(sent());
			}}
		>
			<TagInput label="Correos" name="t" required />
			<button type="submit">Enviar</button>
		</form>,
	);
	const field = screen.getByRole("textbox", { name: "Correos" });
	await userEvent.type(field, "ana@x.es");
	await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
	expect(onSubmit).toHaveBeenLastCalledWith("t=ana@x.es");
	// Pressing the X of a tag does not leave the field
	await userEvent.type(field, "a medias");
	await userEvent.click(screen.getByRole("button", { name: "Quitar ana@x.es" }));
	expect((field as HTMLInputElement).value).toBe("a medias");
	await userEvent.tab();
	expect(sent()).toBe("t=a medias");
});

function Code({ onComplete }: { onComplete: (code: string) => void }) {
	const [code, setCode] = useState("");
	return (
		<VerificationCodeInput
			label="Código"
			digits={4}
			value={code}
			onChange={setCode}
			onComplete={(done) => {
				onComplete(done);
				if (done === "1111") setCode("");
			}}
		/>
	);
}

it("VerificationCodeInput: a wrong code is tried again, and written over it is reported again", async () => {
	const onComplete = vi.fn();
	render(<Code onComplete={onComplete} />);
	const boxes = screen.getAllByRole("textbox") as HTMLInputElement[];
	await userEvent.click(boxes[0] as HTMLElement);
	await userEvent.keyboard("1111");
	expect(boxes.map((b) => b.value).join("")).toBe("");
	expect(document.activeElement).toBe(boxes[0]);
	await userEvent.keyboard("4829");
	expect(boxes.map((b) => b.value).join("")).toBe("4829");
	expect(onComplete.mock.calls).toEqual([["1111"], ["4829"]]);
	// Over it, starting with the same digit
	await userEvent.click(boxes[0] as HTMLElement);
	await userEvent.keyboard("471");
	expect(onComplete).toHaveBeenCalledTimes(2);
	await userEvent.keyboard("5");
	expect(onComplete).toHaveBeenLastCalledWith("4715");
	// Erasing the only digit left does not move the focus
	await userEvent.click(boxes[3] as HTMLElement);
	await userEvent.keyboard("{Backspace}{Backspace}{Backspace}");
	expect(document.activeElement).toBe(boxes[1]);
});

it("MultiSelect: the arrow opens it, and the search does not stay", async () => {
	render(<MultiSelect label="Equipo" options={["Ford", "Marvin"]} required />);
	const field = screen.getByRole("button", { name: /Equipo/ });
	act(() => field.focus());
	await userEvent.keyboard("{ArrowDown}");
	await userEvent.keyboard("mar");
	expect(screen.getAllByRole("option")).toHaveLength(1);
	await userEvent.keyboard("{Escape}");
	await userEvent.keyboard("{ArrowDown}");
	expect(screen.getAllByRole("option")).toHaveLength(2);
	expect((screen.getByRole("searchbox") as HTMLInputElement).value).toBe("");
});

it("Select and MultiSelect say that they are required, in the language of the app", () => {
	render(
		<RegulaMessages messages={{ required: "required" }}>
			<Select label="Turno" required options={["Cena"]} hint="Una" />
			<MultiSelect label="Equipo" required options={["Ford"]} />
		</RegulaMessages>,
	);
	const said = (name: RegExp) =>
		screen
			.getByRole("button", { name })
			.getAttribute("aria-describedby")
			?.split(" ")
			.map((id) => document.getElementById(id)?.textContent)
			.filter(Boolean);
	expect(said(/Turno/)).toEqual(["required", "Una"]);
	expect(said(/Equipo/)).toEqual(["required"]);
});

const EUROS = { style: "currency", currency: "EUR" } as const;

it.each([
	["12.50", 12.5],
	["12,5", 12.5],
	["12.50 €", 12.5],
	["0.500", 0.5],
	["1.500", 1500],
	["1.234.567", 1234567],
	["1.234,5", 1234.5],
])("NumberInput: %s in euros is %d", async (text, value) => {
	const onChange = vi.fn();
	render(<NumberInput label="Precio" formatOptions={EUROS} onChange={onChange} />);
	const field = screen.getByRole("textbox") as HTMLInputElement;
	await userEvent.type(field, text);
	await userEvent.tab();
	expect(onChange.mock.calls).toEqual([[value]]);
	expect(field.value).toBe(new Intl.NumberFormat("es-ES", EUROS).format(value));
});

it("NumberInput: the format keeps its decimals, and the steps go one by one", async () => {
	inForm(
		<>
			<NumberInput label="Precio" name="p" formatOptions={EUROS} defaultValue={1234.5} />
			<NumberInput label="Personas" name="n" defaultValue={2.4} />
			<NumberInput label="Horas" name="h" step={0.5} />
		</>,
	);
	expect(sent()).toBe("p=1234.5&n=2&h=");
	const price = screen.getByRole("textbox", { name: "Precio" }) as HTMLInputElement;
	await userEvent.clear(price);
	await userEvent.type(price, "12.50{ArrowUp}{ArrowUp}");
	expect(sent()).toBe("p=14&n=2&h=");
	await userEvent.clear(price);
	await userEvent.type(price, "12.50");
	await userEvent.click(screen.getAllByRole("button", { name: /Restar/ })[0] as HTMLElement);
	expect(sent()).toBe("p=12&n=2&h=");
	const hours = screen.getByRole("textbox", { name: "Horas" });
	await userEvent.type(hours, "1.5{Enter}");
	expect(sent()).toBe("p=12&n=2&h=1.5");
});

it("NumberInput: where the dot is already the decimal one, it is not touched", async () => {
	const onChange = vi.fn();
	render(
		<RegulaMessages messages={{ locale: "en-GB" }}>
			<NumberInput label="Price" step={0.5} onChange={onChange} />
		</RegulaMessages>,
	);
	await userEvent.type(screen.getByRole("textbox"), "12.5");
	await userEvent.tab();
	expect(onChange.mock.calls).toEqual([[12.5]]);
});
