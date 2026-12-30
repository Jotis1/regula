// The form fields when something is corrected, emptied, removed or sent without filling it in.
import { act, createEvent, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { FileUpload, Input, MultiSelect, RadioGroup, TagInput, VerificationCodeInput } from "../src/index.js";

function Code({ onChange }: { onChange: (code: string) => void }) {
	const [code, setCode] = useState("123456");
	return (
		<>
			<VerificationCodeInput
				label="Código"
				value={code}
				onChange={(next) => {
					onChange(next);
					setCode(next);
				}}
			/>
			<button type="button" onClick={() => setCode("42")}>
				Otro
			</button>
		</>
	);
}

function List() {
	const [files, setFiles] = useState([{ name: "a.pdf" }, { name: "b.pdf" }]);
	return <FileUpload files={files} onRemove={(i) => setFiles(files.filter((_, k) => k !== i))} />;
}

describe("VerificationCodeInput", () => {
	const values = () => (screen.getAllByRole("textbox") as HTMLInputElement[]).map((c) => c.value).join("|");

	it("controlled, erasing a digit leaves the others in their box", async () => {
		const onChange = vi.fn();
		render(<Code onChange={onChange} />);
		await userEvent.click(screen.getAllByRole("textbox")[1] as HTMLElement);
		await userEvent.keyboard("{Backspace}");
		expect(values()).toBe("1||3|4|5|6");
		expect(onChange).toHaveBeenLastCalledWith("13456");
		await userEvent.keyboard("9");
		expect(onChange).toHaveBeenLastCalledWith("193456");
		await userEvent.click(screen.getByRole("button", { name: "Otro" }));
		expect(values()).toBe("4|2||||");
	});

	it("a parent that does not take the change keeps its code", async () => {
		render(<VerificationCodeInput label="Código" digits={4} value="1234" />);
		await userEvent.click(screen.getAllByRole("textbox")[1] as HTMLElement);
		await userEvent.keyboard("{Backspace}");
		expect(values()).toBe("1|2|3|4");
	});

	it("when `digits` changes, so do the boxes", async () => {
		const onComplete = vi.fn();
		const code = (digits: 4 | 6) => (
			<VerificationCodeInput label="Código" digits={digits} onComplete={onComplete} />
		);
		const { rerender } = render(code(6));
		await userEvent.click(screen.getAllByRole("textbox")[0] as HTMLElement);
		await userEvent.keyboard("12");
		rerender(code(4));
		expect(values()).toBe("1|2||");
		await userEvent.click(screen.getAllByRole("textbox")[2] as HTMLElement);
		await userEvent.keyboard("34");
		expect(onComplete).toHaveBeenCalledWith("1234");
		rerender(code(6));
		expect(values()).toBe("1|2|3|4||");
	});

	it("required, an incomplete code is not valid", () => {
		render(
			<form aria-label="Entrar">
				<VerificationCodeInput label="Código" digits={4} required defaultValue="123" />
			</form>,
		);
		expect((screen.getByRole("form") as HTMLFormElement).checkValidity()).toBe(false);
	});
});

it("TagInput: a comma written without its key makes the tag", () => {
	render(<TagInput label="Temas" />);
	const field = screen.getByRole("textbox", { name: "Temas" }) as HTMLInputElement;
	fireEvent.change(field, { target: { value: "uno," } });
	expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["uno"]);
	expect(field.value).toBe("");
});

describe("Input", () => {
	it("card: the caret stays behind the digit that is being corrected", () => {
		render(<Input label="Tarjeta" type="card" defaultValue="4111222233334444" />);
		const field = screen.getByRole("textbox", { name: "Tarjeta" }) as HTMLInputElement;
		// Without the second digit, with the caret where the browser leaves it
		const change = createEvent.input(field);
		Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(
			field,
			"411 2222 3333 4444",
		);
		field.setSelectionRange(1, 1);
		fireEvent(field, change);
		expect(field.value).toBe("4112 2223 3334 444");
		expect(field.selectionStart).toBe(1);
	});

	it("file: emptying the form forgets the name", async () => {
		render(
			<form aria-label="Subir">
				<Input label="Archivo" type="file" />
			</form>,
		);
		await userEvent.upload(screen.getByLabelText("Archivo"), new File(["x"], "nota.txt"));
		expect(screen.getByText("nota.txt")).toBeTruthy();
		act(() => (screen.getByRole("form") as HTMLFormElement).reset());
		expect(screen.queryByText("nota.txt")).toBeNull();
	});
});

it("RadioGroup: a disabled option of the plain list cannot be chosen", async () => {
	const onChange = vi.fn();
	render(
		<RadioGroup
			aria-label="Plan"
			onChange={onChange}
			options={[
				{ value: "a", label: "Uno" },
				{ value: "b", label: "Dos", disabled: true },
			]}
		/>,
	);
	await userEvent.click(screen.getByText("Dos"));
	expect(onChange).not.toHaveBeenCalled();
});

it("MultiSelect: says what is chosen and, required, stops the form until something is", async () => {
	const { rerender } = render(<MultiSelect label="Equipo" options={["Ford"]} defaultValue={["Ford"]} />);
	expect(screen.getByRole("button", { name: "Equipo 1 elegido" })).toBeTruthy();
	const form = (value: string[]) => (
		<form aria-label="Alta">
			<MultiSelect label="Turno" options={["Tarde"]} required value={value} />
		</form>
	);
	rerender(form([]));
	const element = screen.getByRole("form") as HTMLFormElement;
	let valid = true;
	act(() => {
		valid = element.checkValidity();
	});
	expect(valid).toBe(false);
	const field = screen.getByRole("button", { name: /^Turno/ });
	// The first one says that the field is required
	const message = () =>
		document.getElementById(field.getAttribute("aria-describedby")?.split(" ")[1] ?? "");
	expect(message()?.className).toContain("text-error-primary");
	rerender(form(["Tarde"]));
	expect(element.checkValidity()).toBe(true);
	expect(message()).toBeNull();
});

describe("FileUpload", () => {
	it("removing with the keyboard leaves the focus on the next file and, without files, on the field", async () => {
		render(<List />);
		screen.getByRole("button", { name: "Quitar b.pdf" }).focus();
		await userEvent.keyboard("{Enter}");
		expect(document.activeElement).toBe(screen.getByRole("button", { name: "Quitar a.pdf" }));
		await userEvent.keyboard("{Enter}");
		expect(document.activeElement).toBe(screen.getByLabelText(/Haz clic para subir/));
	});

	it("says which dropped files are not allowed, until the next choice", async () => {
		const onFiles = vi.fn();
		render(<FileUpload accept=".pdf" onFiles={onFiles} />);
		const input = screen.getByLabelText(/Haz clic para subir/);
		const drop = (...files: string[]) =>
			fireEvent.drop(input.closest("label") as HTMLElement, {
				dataTransfer: { files: files.map((name) => new File(["x"], name)) },
			});
		drop("foto.png");
		expect(screen.getByRole("status").textContent).toBe("No se admite foto.png");
		expect(onFiles).not.toHaveBeenCalled();
		drop("foto.png", "nota.txt");
		expect(screen.getByRole("status").textContent).toBe("No se admiten foto.png, nota.txt");
		await userEvent.upload(input, new File(["x"], "bien.pdf", { type: "application/pdf" }));
		expect(screen.getByRole("status").textContent).toBe("");
	});
});
