import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { Checkbox, Radio, RadioGroup, Toggle } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const boxOf = (input: HTMLElement) => input.nextElementSibling as HTMLElement;

describe("Checkbox", () => {
	it("stays square: 4 and 6 px, and no rounder with larger radii in the app", () => {
		render(
			<>
				<Checkbox size="sm" label="Pequeña" />
				<Checkbox size="md" label="Mediana" />
			</>,
		);
		expect(boxOf(screen.getByRole("checkbox", { name: "Pequeña" })).className).toContain("rounded-sm");
		expect(boxOf(screen.getByRole("checkbox", { name: "Mediana" })).className).toContain(
			"rounded-[min(6px,calc(var(--radius-lg)*0.6))]",
		);
	});

	it("se marca y desmarca con espacio y con clic en la etiqueta, y avisa con el evento", async () => {
		const onChange = vi.fn();
		render(<Checkbox label="Recordarme" hint="Mantener la sesión 30 días." onChange={onChange} />);
		const cb = screen.getByRole("checkbox", { name: /Recordarme/ }) as HTMLInputElement;
		await userEvent.tab();
		expect(document.activeElement).toBe(cb);
		await userEvent.keyboard(" ");
		expect(cb.checked).toBe(true);
		expect(onChange.mock.calls[0]?.[0].target).toBe(cb);
		await userEvent.click(screen.getByText("Recordarme"));
		expect(cb.checked).toBe(false);
	});

	it("caja de 16px marcada en bg-brand-solid con check de 1,67px; foco con el anillo", () => {
		render(<Checkbox label="Recordarme" defaultChecked />);
		const cb = screen.getByRole("checkbox");
		const box = boxOf(cb);
		expect(box.getAttribute("aria-hidden")).toBe("true");
		for (const c of [
			"size-4",
			"rounded-sm",
			"mt-0.5",
			"peer-checked:bg-brand-solid",
			"peer-focus-visible:shadow-focus-ring",
		])
			expect(box.className).toContain(c);
		const svg = box.querySelector("svg");
		expect(svg?.getAttribute("width")).toBe("12");
		expect(svg?.getAttribute("stroke-width")).toBe("1.67");
	});

	it("indeterminate: el HTML de servidor no anuncia mixed (la casilla nativa aún no lo está) y se quita al cambiar", () => {
		const html = renderToString(<Checkbox label="Selección parcial" indeterminate />);
		expect(html).not.toContain("aria-checked");
		const { rerender } = render(<Checkbox label="Selección parcial" indeterminate />);
		const cb = screen.getByRole("checkbox") as HTMLInputElement;
		expect(cb.getAttribute("aria-checked")).toBe("mixed");
		rerender(<Checkbox label="Selección parcial" />);
		expect(cb.hasAttribute("aria-checked")).toBe(false);
		expect(cb.indeterminate).toBe(false);
	});

	it("indeterminate: guion, aria-checked=mixed y propiedad del DOM", () => {
		render(<Checkbox label="Selección parcial" indeterminate size="md" />);
		const cb = screen.getByRole("checkbox") as HTMLInputElement;
		expect(cb.getAttribute("aria-checked")).toBe("mixed");
		expect(cb.indeterminate).toBe(true);
		const box = boxOf(cb);
		expect(box.className).toContain("bg-brand-solid");
		expect(box.className).toContain("size-5");
		expect(box.querySelector("svg")?.getAttribute("width")).toBe("14");
	});

	it("controlado", async () => {
		const onChange = vi.fn();
		render(<Checkbox label="A" checked={false} onChange={onChange} />);
		const cb = screen.getByRole("checkbox") as HTMLInputElement;
		await userEvent.click(cb);
		expect(onChange).toHaveBeenCalledOnce();
		expect(cb.checked).toBe(false);
	});

	it("deshabilitado: 50 %, sin foco ni cambio", async () => {
		render(<Checkbox label="Deshabilitado" disabled />);
		const cb = screen.getByRole("checkbox") as HTMLInputElement;
		expect(boxOf(cb).className).toContain("peer-disabled:opacity-50");
		await userEvent.tab();
		expect(document.activeElement).not.toBe(cb);
		await userEvent.click(screen.getByText("Deshabilitado"));
		expect(cb.checked).toBe(false);
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<div>
				<Checkbox label="Recordarme" hint="Pista" defaultChecked />
				<Checkbox label="Parcial" indeterminate />
				<Checkbox label="Deshabilitado" disabled />
			</div>,
		);
	});
});

describe("Radio", () => {
	it("nativo: las flechas mueven la selección entre radios con el mismo name", async () => {
		render(
			<div>
				<Radio name="r" value="a" label="Uno" />
				<Radio name="r" value="b" label="Dos" size="md" />
			</div>,
		);
		const [a, b] = screen.getAllByRole("radio") as HTMLInputElement[];
		await userEvent.click(a as HTMLInputElement);
		expect(a?.checked).toBe(true);
		await userEvent.keyboard("{ArrowDown}");
		expect(b?.checked).toBe(true);
		expect(document.activeElement).toBe(b);
		expect(boxOf(b as HTMLInputElement).className).toContain("size-5");
		expect(boxOf(b as HTMLInputElement).className).toContain("rounded-full");
	});

	it("es componente de servidor: se renderiza sin estado", () => {
		expect(renderToString(<Radio name="r" label="Uno" checked readOnly />)).toContain('type="radio"');
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<div>
				<Radio name="r" label="Seleccionado" checked readOnly />
				<Radio name="r" label="Sin seleccionar" size="md" />
			</div>,
		);
	});
});

describe("RadioGroup", () => {
	const options = [
		{ value: "d", label: "Diario" },
		{ value: "m", label: "Mensual", hint: "Resumen el día 1." },
		{ value: "n", label: "Nunca" },
	];

	it("radiogroup con nombre; Tab entra en la opción elegida y las flechas cambian el valor", async () => {
		const onChange = vi.fn();
		render(<RadioGroup aria-label="Frecuencia" defaultValue="m" options={options} onChange={onChange} />);
		expect(screen.getByRole("radiogroup", { name: "Frecuencia" })).toBeTruthy();
		await userEvent.tab();
		const mensual = screen.getByRole("radio", { name: /Mensual/ }) as HTMLInputElement;
		expect(document.activeElement).toBe(mensual);
		expect(mensual.checked).toBe(true);
		await userEvent.keyboard("{ArrowDown}");
		expect(onChange).toHaveBeenLastCalledWith("n");
		expect((screen.getByRole("radio", { name: "Nunca" }) as HTMLInputElement).checked).toBe(true);
		await userEvent.keyboard("{ArrowUp}");
		expect(onChange).toHaveBeenLastCalledWith("m");
	});

	it("controlado: el valor no cambia sin que lo cambie el padre", async () => {
		const onChange = vi.fn();
		render(<RadioGroup aria-label="F" value="d" options={options} onChange={onChange} />);
		await userEvent.click(screen.getByText("Nunca"));
		expect(onChange).toHaveBeenCalledWith("n");
		expect((screen.getByRole("radio", { name: "Diario" }) as HTMLInputElement).checked).toBe(true);
	});

	it("se renderiza en servidor sin errores", () => {
		const html = renderToString(<RadioGroup aria-label="F" defaultValue="m" options={options} />);
		expect(html).toContain('role="radiogroup"');
		expect(html).toContain("Resumen el día 1.");
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<RadioGroup aria-label="Frecuencia" defaultValue="m" options={options} />,
		);
	});
});

describe("Toggle", () => {
	it('role="switch", espacio lo cambia y onChange recibe el booleano', async () => {
		const onChange = vi.fn();
		render(<Toggle label="Notificaciones" hint="Recibe un aviso." onChange={onChange} />);
		const sw = screen.getByRole("switch", { name: /Notificaciones/ }) as HTMLInputElement;
		await userEvent.tab();
		expect(document.activeElement).toBe(sw);
		await userEvent.keyboard(" ");
		expect(onChange).toHaveBeenLastCalledWith(true);
		expect(sw.checked).toBe(true);
	});

	it("pista bg-tertiary / bg-brand-solid, mando blanco con shadow-sm, tamaños 36×20 y 44×24", () => {
		render(
			<div>
				<Toggle label="sm" defaultChecked />
				<Toggle label="md" size="md" />
			</div>,
		);
		const [sm, md] = screen.getAllByRole("switch").map((s) => s.closest("label") as HTMLElement);
		const track = (l: HTMLElement | undefined) => l?.querySelector('[aria-hidden="true"]') as HTMLElement;
		expect(sm?.getAttribute("data-selected")).toBe("true");
		for (const c of ["h-5", "w-9", "bg-tertiary", "group-data-selected:bg-brand-solid"])
			expect(track(sm).className).toContain(c);
		expect(track(md).className).toContain("w-11");
		const knob = track(sm).firstElementChild as HTMLElement;
		for (const c of ["bg-fg-white", "shadow-sm", "group-data-selected:translate-x-4"])
			expect(knob.className).toContain(c);
	});

	it("controlado y deshabilitado", async () => {
		const onChange = vi.fn();
		const { rerender } = render(<Toggle label="A" checked={false} onChange={onChange} />);
		const sw = screen.getByRole("switch") as HTMLInputElement;
		await userEvent.click(sw);
		expect(onChange).toHaveBeenCalledWith(true);
		expect(sw.checked).toBe(false);
		rerender(<Toggle label="A" disabled onChange={onChange} />);
		expect(sw.disabled).toBe(true);
	});

	it("se renderiza en servidor sin errores", () => {
		expect(renderToString(<Toggle label="A" defaultChecked />)).toContain('role="switch"');
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<div>
				<Toggle label="Notificaciones" hint="Pista" defaultChecked />
				<Toggle label="Deshabilitado" disabled />
			</div>,
		);
	});
});

describe("RadioGroup en tarjetas", () => {
	const PLANS = [
		{
			value: "basico",
			label: "Básico",
			supporting: "10 €/mes",
			hint: "Hasta 10 personas.",
			media: <span data-testid="media-basico" />,
		},
		{ value: "equipo", label: "Equipo", supporting: "20 €/mes", hint: "Hasta 20 personas." },
		{ value: "empresa", label: "Empresa", supporting: "40 €/mes", hint: "Sin límite." },
	];
	const card = (name: string) =>
		screen.getByRole("radio", { name: new RegExp(name) }).closest("label") as HTMLElement;

	it("con flechas cambia la tarjeta elegida y su borde pasa a border-brand", async () => {
		const onChange = vi.fn();
		render(
			<RadioGroup
				variant="card"
				aria-label="Plan"
				defaultValue="basico"
				options={PLANS}
				onChange={onChange}
			/>,
		);
		expect(card("Básico").getAttribute("data-selected")).toBe("true");
		await userEvent.tab();
		await userEvent.keyboard("{ArrowDown}");
		expect(onChange).toHaveBeenLastCalledWith("equipo");
		expect(card("Equipo").getAttribute("data-selected")).toBe("true");
		expect(card("Básico").hasAttribute("data-selected")).toBe(false);
		expect(card("Equipo").className).toContain(
			"data-selected:shadow-[inset_0_0_0_2px_var(--border-brand)]",
		);
		expect(card("Equipo").className).toContain("shadow-[inset_0_0_0_1px_var(--border-secondary)]");
	});

	it("pinta media, apoyo en línea y pista", () => {
		render(<RadioGroup variant="card" aria-label="Plan" options={PLANS} />);
		expect(screen.getByTestId("media-basico")).toBeTruthy();
		expect(screen.getByText("10 €/mes").className).toContain("text-tertiary");
		expect(screen.getByText("Hasta 10 personas.")).toBeTruthy();
	});

	it("indicador de casilla con check y opción deshabilitada", () => {
		const { container } = render(
			<RadioGroup
				variant="card"
				indicator="checkbox"
				aria-label="Plan"
				defaultValue="basico"
				options={[...PLANS.slice(0, 2), { value: "x", label: "Retirado", disabled: true }]}
			/>,
		);
		expect(container.querySelectorAll("svg").length).toBeGreaterThan(0);
		expect((screen.getByRole("radio", { name: /Retirado/ }) as HTMLInputElement).disabled).toBe(true);
	});

	it("sin variant, el aspecto de siempre", () => {
		const html = renderToString(<RadioGroup aria-label="Plan" options={PLANS} />);
		expect(html).not.toContain("rounded-xl");
		expect(html).not.toContain("10 €/mes");
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<RadioGroup variant="card" aria-label="Plan" defaultValue="basico" options={PLANS} />,
		);
	});
});

describe("Toggle slim", () => {
	const track = (sw: HTMLElement) =>
		sw.closest("label")?.querySelector('[aria-hidden="true"]') as HTMLElement;

	it("Espacio lo enciende, sigue siendo role=switch y tiene el foco visible", async () => {
		const onChange = vi.fn();
		render(<Toggle variant="slim" label="Avisos" onChange={onChange} />);
		const sw = screen.getByRole("switch", { name: "Avisos" }) as HTMLInputElement;
		await userEvent.tab();
		expect(document.activeElement).toBe(sw);
		await userEvent.keyboard(" ");
		expect(onChange).toHaveBeenLastCalledWith(true);
		expect(sw.checked).toBe(true);
		expect(track(sw).className).toContain("group-data-selected:bg-brand-solid");
		expect(track(sw).className).toContain(
			"group-data-selected:group-data-focus-visible:shadow-focus-ring",
		);
	});

	it.each([
		["sm", "h-4 w-8", "size-4"],
		["md", "h-5 w-10", "size-5"],
	] as const)(
		"tamaño %s: pista sin relleno y tirador a su altura con borde",
		(size, trackSize, handleSize) => {
			render(<Toggle variant="slim" size={size} label="Avisos" />);
			const t = track(screen.getByRole("switch"));
			expect(t.className).toContain(trackSize);
			expect(t.className).not.toContain("p-0.5");
			expect(t.className).toContain("var(--border-secondary)");
			const handle = t.firstElementChild as HTMLElement;
			expect(handle.className).toContain(handleSize);
			expect(handle.className).toContain("var(--toggle-border)");
		},
	);

	it("sin variant, la pista de siempre", () => {
		render(<Toggle label="Avisos" />);
		expect(track(screen.getByRole("switch")).className).toContain("p-0.5");
	});

	it("sin infracciones de axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<div>
				<Toggle variant="slim" label="Apagado" />
				<Toggle variant="slim" size="md" label="Encendido" defaultChecked />
			</div>,
		);
	});
});

describe.each(["default", "card"] as const)("RadioGroup with nothing chosen, or wrong (%s)", (appearance) => {
	const TIMES = [
		{ value: "13:30", label: "13:30", disabled: true },
		{ value: "14:00", label: "14:00" },
		{ value: "14:30", label: "14:30" },
	];

	it.each([{ value: "" }, { value: "21:00" }, { defaultValue: "" }])(
		"%o is reached with Tab",
		async (given) => {
			const onChange = vi.fn();
			render(
				<RadioGroup
					label="Comida"
					variant={appearance}
					options={TIMES}
					onChange={onChange}
					{...given}
				/>,
			);
			await userEvent.tab();
			expect(document.activeElement).toBe(screen.getByRole("radio", { name: "14:00" }));
			expect(screen.queryByRole("radio", { checked: true })).toBeNull();
			await userEvent.keyboard(" ");
			expect(onChange).toHaveBeenCalledWith("14:00");
		},
	);

	it("an error without a text marks the options", () => {
		const { container, rerender } = render(
			<RadioGroup label="Comida" variant={appearance} options={TIMES} />,
		);
		const marked = () => container.innerHTML.match(/border-error_subtle/g)?.length ?? 0;
		expect(marked()).toBe(0);
		rerender(<RadioGroup label="Comida" variant={appearance} options={TIMES} error />);
		expect(marked()).toBe(TIMES.length);
	});
});
