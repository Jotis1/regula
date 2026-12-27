// What the form fields share: a group with label and error, a slider that is sent and turned off, and `ref`.
import { act, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { createRef, type ReactNode, type Ref } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
	Autocomplete,
	Checkbox,
	Input,
	MultiSelect,
	NumberInput,
	Radio,
	RadioGroup,
	Select,
	Slider,
	TagInput,
	Textarea,
	VerificationCodeInput,
} from "../src/index.js";
import { danglingAriaRefsOnServer, expectAccessibleInThemes } from "./helpers.js";

const PLANS = [
	{ value: "a", label: "Básico" },
	{ value: "b", label: "Equipo" },
];
const form = () => screen.getByRole("form") as HTMLFormElement;

describe.each(["default", "card"] as const)("RadioGroup as a field (%s)", (appearance) => {
	it("has a name, a hint and an error, and the choice survives the error", async () => {
		const group = (error?: string) => (
			<RadioGroup
				label="Plan"
				hint="Puedes cambiarlo"
				error={error}
				options={PLANS}
				appearance={appearance}
			/>
		);
		const { rerender } = render(group());
		const field = screen.getByRole("radiogroup", { name: "Plan" });
		const message = () =>
			document.getElementById(field.getAttribute("aria-describedby") ?? "")?.textContent;
		expect(message()).toBe("Puedes cambiarlo");
		await userEvent.click(screen.getByText("Equipo"));
		rerender(group("No está disponible"));
		expect(message()).toBe("No está disponible");
		expect(field.getAttribute("aria-invalid")).toBe("true");
		expect((screen.getByRole("radio", { name: "Equipo" }) as HTMLInputElement).checked).toBe(true);
	});

	it("required, it stops the form until something is chosen; disabled, it is not sent", async () => {
		const { rerender } = render(
			<form aria-label="Alta">
				<RadioGroup label="Plan" name="plan" required options={PLANS} appearance={appearance} />
			</form>,
		);
		let valid = true;
		act(() => {
			valid = form().checkValidity();
		});
		expect(valid).toBe(false);
		const field = screen.getByRole("radiogroup");
		const message = () => document.getElementById(field.getAttribute("aria-describedby") ?? "");
		expect(message()?.className).toContain("text-error-primary");
		await userEvent.click(screen.getByText("Equipo"));
		expect(message()).toBeNull();
		expect(form().checkValidity()).toBe(true);
		expect(new FormData(form()).get("plan")).toBe("b");
		rerender(
			<form aria-label="Alta">
				<RadioGroup label="Plan" name="plan" disabled options={PLANS} appearance={appearance} />
			</form>,
		);
		await userEvent.click(screen.getByText("Básico"));
		expect((screen.getByRole("radio", { name: "Básico" }) as HTMLInputElement).checked).toBe(false);
		expect(new FormData(form()).has("plan")).toBe(false);
	});

	it("is accessible, and the server names what exists", async () => {
		const field = (
			<RadioGroup
				label="Plan"
				labelAside={<button type="button">Comparar</button>}
				required
				error="Elige uno"
				options={PLANS}
				appearance={appearance}
			/>
		);
		// The options carry the ones of React Aria until they hydrate
		const dangling = danglingAriaRefsOnServer(renderToString(field));
		expect(dangling.filter((ref) => !ref.startsWith("input "))).toEqual([]);
		await expectAccessibleInThemes(field);
	});
});

describe("Slider in a form", () => {
	it("sends its value, or both ends", () => {
		render(
			<form aria-label="Filtro">
				<Slider aria-label="Volumen" name="volumen" defaultValue={40} />
				<Slider aria-label="Precio" name="precio" range defaultValue={[10, 90]} />
			</form>,
		);
		const data = new FormData(form());
		expect(data.getAll("volumen")).toEqual(["40"]);
		expect(data.getAll("precio")).toEqual(["10", "90"]);
	});

	it("disabled, it does not move and is not sent", async () => {
		const onChange = vi.fn();
		render(
			<form aria-label="Filtro">
				<Slider aria-label="Volumen" name="volumen" disabled onChange={onChange} />
			</form>,
		);
		const handle = screen.getByRole("slider") as HTMLInputElement;
		expect(handle.disabled).toBe(true);
		handle.focus();
		await userEvent.keyboard("{ArrowRight}");
		expect(onChange).not.toHaveBeenCalled();
		expect(new FormData(form()).has("volumen")).toBe(false);
	});

	it("says each value as it is written, also after moving", async () => {
		render(
			<>
				<Slider aria-label="Brillo" defaultValue={40} formatValue={(v) => `${v} %`} />
				<Slider
					aria-label="Talla"
					defaultValue={1}
					max={2}
					valueText={(v) => ["S", "M", "L"][v] ?? ""}
				/>
				<Slider aria-label="Zoom" defaultValue={40} formatValue={(v) => <b>{v}</b>} />
			</>,
		);
		const spoken = (name: string) => screen.getByRole("slider", { name }).getAttribute("aria-valuetext");
		expect(spoken("Brillo")).toBe("40 %");
		expect(spoken("Talla")).toBe("M");
		expect(spoken("Zoom")).toBe("40");
		screen.getByRole("slider", { name: "Brillo" }).focus();
		await userEvent.keyboard("{ArrowRight}");
		expect(spoken("Brillo")).toBe("41 %");
	});
});

const FIELDS: Record<string, (ref: Ref<never>) => ReactNode> = {
	Input: (ref) => <Input label="Campo" ref={ref} />,
	Textarea: (ref) => <Textarea label="Campo" ref={ref} />,
	"Textarea with tags": (ref) => <Textarea label="Campo" defaultTags={["uno"]} ref={ref} />,
	Checkbox: (ref) => <Checkbox label="Campo" ref={ref} />,
	Radio: (ref) => <Radio label="Campo" ref={ref} />,
	Select: (ref) => <Select label="Campo" options={["Uno"]} ref={ref} />,
	"Select searchable": (ref) => <Select label="Campo" searchable options={["Uno"]} ref={ref} />,
	"Select with tags": (ref) => <Select label="Campo" type="tags" options={["Uno"]} ref={ref} />,
	MultiSelect: (ref) => <MultiSelect label="Campo" options={["Uno"]} ref={ref} />,
	Autocomplete: (ref) => <Autocomplete label="Campo" options={["Uno"]} ref={ref} />,
	NumberInput: (ref) => <NumberInput label="Campo" ref={ref} />,
	TagInput: (ref) => <TagInput label="Campo" ref={ref} />,
	VerificationCodeInput: (ref) => <VerificationCodeInput label="Campo" ref={ref} />,
};

describe("ref", () => {
	it.each(Object.keys(FIELDS))("%s: reaches the element that takes the focus", (name) => {
		const ref = createRef<HTMLElement>();
		const { unmount } = render(FIELDS[name]?.(ref as Ref<never>));
		expect(ref.current).toBeInstanceOf(HTMLElement);
		ref.current?.focus();
		expect(document.activeElement).toBe(ref.current);
		unmount();
		expect(ref.current).toBeNull();
	});
});

// An error the app gives is a message: whoever corrects the field must be able to send the form again
it.each([
	["Input", <Input key="i" label="Campo" error="Mal" />],
	["RadioGroup", <RadioGroup key="r" label="Campo" error="Mal" options={PLANS} />],
	["Select", <Select key="s" label="Campo" error="Mal" options={["Uno"]} />],
	["Select searchable", <Select key="b" label="Campo" error="Mal" searchable options={["Uno"]} />],
	["Autocomplete", <Autocomplete key="a" label="Campo" error="Mal" options={["Uno"]} />],
	["NumberInput", <NumberInput key="n" label="Campo" error="Mal" />],
	["MultiSelect", <MultiSelect key="m" label="Campo" error="Mal" options={["Uno"]} />],
])("%s: its error does not stop the form", (_, field) => {
	render(<form aria-label="Alta">{field}</form>);
	expect(form().checkValidity()).toBe(true);
});

describe("a required field that is empty", () => {
	const send = () => {
		let valid = true;
		act(() => {
			valid = form().checkValidity();
		});
		return valid;
	};
	const describedText = (field: HTMLElement) =>
		(field.getAttribute("aria-describedby") ?? "")
			.split(" ")
			// The hidden word that says the field is required is not a message
			.map((id) => document.getElementById(id))
			.map((el) => (el?.hidden ? "" : (el?.textContent ?? "")))
			.join("");

	it.each([
		[
			"Select",
			<Select key="s" label="Campo" required placeholder="Elige" options={["Uno"]} />,
			"button",
			async () => {
				await userEvent.click(screen.getByRole("button"));
				await userEvent.click(screen.getByRole("option", { name: "Uno" }));
			},
		],
		[
			"Select searchable",
			<Select key="b" label="Campo" required searchable options={["Uno"]} />,
			"combobox",
			() => userEvent.type(screen.getByRole("combobox"), "un{Enter}"),
		],
		[
			"Autocomplete",
			<Autocomplete key="a" label="Campo" required options={["Uno"]} />,
			"combobox",
			() => userEvent.type(screen.getByRole("combobox"), "otra cosa"),
		],
		[
			"NumberInput",
			<NumberInput key="n" label="Campo" required />,
			"textbox",
			async () => {
				await userEvent.type(screen.getByRole("textbox"), "4");
				await userEvent.tab();
			},
		],
	] as const)("%s: says why the form is not sent, until it is filled in", async (_, node, role, fill) => {
		render(<form aria-label="Alta">{node}</form>);
		expect(describedText(screen.getByRole(role))).toBeFalsy();
		expect(send()).toBe(false);
		expect(describedText(screen.getByRole(role))).toBeTruthy();
		await fill();
		expect(describedText(screen.getByRole(role))).toBeFalsy();
		expect(send()).toBe(true);
	});

	it.each(["combobox", "textbox"])("the error of the app is announced (%s)", (role) => {
		render(
			role === "combobox" ? (
				<Autocomplete label="Campo" error="Mal" options={["Uno"]} />
			) : (
				<NumberInput label="Campo" error="Mal" />
			),
		);
		const field = screen.getByRole(role);
		expect(field.getAttribute("aria-invalid")).toBe("true");
		expect(describedText(field)).toBe("Mal");
	});
});
