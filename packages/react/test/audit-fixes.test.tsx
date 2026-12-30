// What the two audits before the beta found: one test for each fault, with the case that showed it.
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useEffect, useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
	CalendarView,
	Carousel,
	ChatBox,
	type ChatMessage,
	CodeSnippet,
	ColorPicker,
	CommandMenu,
	FieldGroup,
	FileUpload,
	FilterBar,
	MetricCard,
	MultiSelect,
	Notification,
	NowPlaying,
	NumberInput,
	Pagination,
	Select,
	StreamGoal,
	Table,
	TagInput,
	Terminal,
	TextEditor,
	TreeView,
	VideoPlayer,
} from "../src/index.js";

function OwnNumber({ onChange }: { onChange: (n: number) => void }) {
	const [n, setN] = useState(8);
	return (
		<NumberInput
			label="Cantidad"
			min={1}
			max={100}
			step={5}
			value={n}
			onChange={(v) => {
				onChange(v);
				setN(v);
			}}
		/>
	);
}

const LINES = () => [{ output: "uno" }, { output: "dos" }, { output: "tres" }];

function NextToClock() {
	const [, tick] = useState(0);
	useEffect(() => {
		const timer = setInterval(() => tick((n) => n + 1), 100);
		return () => clearInterval(timer);
	}, []);
	return <Terminal typing lines={LINES()} />;
}

afterEach(() => {
	vi.useRealTimers();
	vi.restoreAllMocks();
});

describe("NumberInput gives what it shows", () => {
	const write = async (text: string) => {
		const field = screen.getByRole("textbox") as HTMLInputElement;
		await userEvent.clear(field);
		await userEvent.type(field, text);
		await userEvent.tab();
		return field.value;
	};

	it.each([
		["out of the step", { min: 1, max: 100, step: 5, defaultValue: 8 }, "900", 100, "100"],
		["under the minimum", { min: 1, max: 100, step: 5, defaultValue: 8 }, "0", 1, "1"],
		[
			"with cents",
			{ min: 0, max: 150000, step: 0.01, defaultValue: 113791.93 },
			"200000",
			150000,
			"150.000",
		],
	])("%s", async (_, props, typed, value, shown) => {
		const onChange = vi.fn();
		render(<NumberInput label="Cantidad" {...props} onChange={onChange} />);
		expect(await write(typed)).toBe(shown);
		expect(onChange).toHaveBeenLastCalledWith(value);
	});

	it("also when the app keeps the value, and it can be emptied", async () => {
		const onChange = vi.fn();
		render(<OwnNumber onChange={onChange} />);
		expect(await write("900")).toBe("100");
		// Again, with the limit already there
		expect(await write("900")).toBe("100");
		const field = screen.getByRole("textbox") as HTMLInputElement;
		await userEvent.clear(field);
		await userEvent.tab();
		expect(field.value).toBe("");
		expect(onChange).toHaveBeenLastCalledWith(Number.NaN);
	});
});

it("TreeView: Escape does not uncheck", async () => {
	const onCheckedChange = vi.fn();
	render(
		<TreeView
			aria-label="Permisos"
			variant="advanced"
			defaultChecked={["a", "b"]}
			onCheckedChange={onCheckedChange}
			items={[
				{ id: "a", label: "Leer" },
				{ id: "b", label: "Escribir" },
			]}
		/>,
	);
	await userEvent.tab();
	await userEvent.keyboard("{Escape}");
	expect(onCheckedChange).not.toHaveBeenCalled();
});

describe("Select with a search", () => {
	const options = [
		{ value: "madrid", label: "Madrid", disabled: true },
		{ value: "madridejos", label: "Madridejos" },
		{ value: "lugo", label: "Lugo" },
	];

	it("Enter skips what is turned off", async () => {
		const onChange = vi.fn();
		render(<Select searchable label="Ciudad" options={options} onChange={onChange} />);
		await userEvent.type(screen.getByRole("combobox"), "mad{Enter}");
		expect(onChange.mock.calls).toEqual([["madridejos"]]);
	});

	it("and chooses nothing when that is all there is", async () => {
		const onChange = vi.fn();
		render(<Select searchable label="Ciudad" options={options.slice(0, 1)} onChange={onChange} />);
		await userEvent.type(screen.getByRole("combobox"), "mad{Enter}");
		expect(onChange).not.toHaveBeenCalled();
	});

	it("autoComplete gets to the field", () => {
		render(<Select searchable label="Ciudad" options={options} autoComplete="address-level2" />);
		expect(screen.getByRole("combobox").getAttribute("autocomplete")).toBe("address-level2");
	});
});

describe("MultiSelect", () => {
	const options = ["Madrid", "Vigo", { value: "Soria", label: "Soria", disabled: true }];
	const open = () => userEvent.click(screen.getByRole("button", { name: /Ciudades/ }));

	it("keeps what is chosen and is not in the list", async () => {
		const onChange = vi.fn();
		render(<MultiSelect label="Ciudades" options={options} value={["Lugo"]} onChange={onChange} />);
		await open();
		await userEvent.click(screen.getByRole("option", { name: "Madrid" }));
		expect(onChange).toHaveBeenLastCalledWith(["Lugo", "Madrid"]);
	});

	it("«Elegir todo» adds only what is in view and can be chosen", async () => {
		const onChange = vi.fn();
		render(
			<MultiSelect label="Ciudades" options={options} defaultValue={["Vigo"]} onChange={onChange} />,
		);
		await open();
		await userEvent.type(screen.getByRole("searchbox"), "mad");
		await userEvent.click(screen.getByRole("button", { name: "Elegir todo" }));
		expect(onChange).toHaveBeenLastCalledWith(["Madrid", "Vigo"]);
		await userEvent.clear(screen.getByRole("searchbox"));
		await userEvent.click(screen.getByRole("button", { name: "Elegir todo" }));
		expect(onChange.mock.lastCall?.[0]).not.toContain("Soria");
	});

	it("an option that is turned off cannot be chosen", async () => {
		const onChange = vi.fn();
		render(<MultiSelect label="Ciudades" options={options} onChange={onChange} />);
		await open();
		await userEvent.click(screen.getByRole("option", { name: "Soria" }));
		expect(onChange).not.toHaveBeenCalled();
	});

	it("goes with a form that is somewhere else, and has a name without a label", () => {
		const { container } = render(
			<>
				<form id="alta" />
				<MultiSelect
					aria-label="Equipo"
					form="alta"
					name="equipo"
					options={options}
					defaultValue={["Madrid", "Vigo"]}
				/>
			</>,
		);
		const form = container.querySelector("form") as HTMLFormElement;
		expect(new FormData(form).getAll("equipo")).toEqual(["Madrid", "Vigo"]);
		expect(screen.getByRole("button", { name: "Equipo 2 elegidos" })).toBeTruthy();
	});
});

describe("ColorPicker", () => {
	it("a field without figures does not change the color", () => {
		const onChange = vi.fn();
		render(<ColorPicker type="solid" defaultValue="#ff0000" onChange={onChange} />);
		const alpha = screen.getByDisplayValue("100%");
		fireEvent.change(alpha, { target: { value: "%" } });
		expect(onChange).not.toHaveBeenCalled();
		fireEvent.change(alpha, { target: { value: "50%" } });
		expect(onChange.mock.lastCall?.[1]).toBe(0.5);
	});

	it("the first color can be saved", async () => {
		const onAddSwatch = vi.fn();
		render(<ColorPicker type="solid" defaultValue="#ff0000" swatches={[]} onAddSwatch={onAddSwatch} />);
		await userEvent.click(screen.getByRole("button", { name: "Añadir" }));
		expect(onAddSwatch.mock.lastCall?.[0].toLowerCase()).toBe("#ff0000");
	});
});

describe("a pause ends when what had the focus is gone", () => {
	it("Notification closes by itself after «Reintentar»", () => {
		vi.useFakeTimers();
		const onClose = vi.fn();
		const at = (saved: boolean) => (
			<Notification
				title={saved ? "Guardado" : "No se pudo guardar"}
				autoClose={6000}
				onClose={onClose}
				actions={saved ? undefined : <button type="button">Reintentar</button>}
			/>
		);
		const { rerender } = render(at(false));
		act(() => screen.getByRole("button", { name: "Reintentar" }).focus());
		act(() => vi.advanceTimersByTime(20000));
		expect(onClose).not.toHaveBeenCalled();
		rerender(at(true));
		act(() => vi.advanceTimersByTime(6100));
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it("ChatBox goes on when the chosen message is deleted", async () => {
		const messages: ChatMessage[] = [
			{ id: 1, user: "trillian", text: "hola" },
			{ id: 2, user: "arthur", text: "adiós" },
		];
		const { container, rerender } = render(<ChatBox messages={messages} onSelect={() => {}} />);
		await userEvent.tab();
		await userEvent.tab();
		expect(document.activeElement?.textContent).toContain("adiós");
		rerender(
			<ChatBox
				messages={[...messages.slice(0, 1), { id: 3, user: "ford", text: "nuevo" }]}
				onSelect={() => {}}
			/>,
		);
		await waitFor(() => expect(container.textContent).toContain("nuevo"));
	});
});

describe("CalendarView", () => {
	const line = () => document.querySelector("[data-now-line]")?.getAttribute("aria-label");

	it("the hour goes on", () => {
		vi.useFakeTimers({ now: new Date(2026, 5, 10, 10, 0, 30) });
		render(<CalendarView defaultView="week" />);
		expect(line()).toContain("10:00");
		act(() => vi.advanceTimersByTime(3 * 3600 * 1000));
		expect(line()).toContain("13:00");
	});

	it("does not break the hydration when the minute changes", async () => {
		vi.useFakeTimers({ now: new Date(2026, 5, 10, 10, 0, 59), toFake: ["Date"] });
		const box = document.createElement("div");
		document.body.append(box);
		box.innerHTML = renderToString(<CalendarView defaultView="week" />);
		vi.setSystemTime(new Date(2026, 5, 10, 10, 1, 1));
		const onRecoverableError = vi.fn();
		const root = await act(() =>
			hydrateRoot(box, <CalendarView defaultView="week" />, { onRecoverableError }),
		);
		expect(onRecoverableError).not.toHaveBeenCalled();
		expect(line()).toContain("10:01");
		act(() => root.unmount());
		box.remove();
	});

	it("an event out of the hours is not there for the keyboard", () => {
		const event = (title: string, hour: number) => ({ title, date: new Date(2026, 5, 10, hour) });
		render(
			<CalendarView
				defaultView="day"
				today={new Date(2026, 5, 10, 9)}
				hours={[8, 18]}
				events={[event("Desayuno", 7), event("Comida", 14), event("Cena", 20)]}
				onSelectEvent={() => {}}
			/>,
		);
		expect(screen.getByRole("button", { name: /Comida/ })).toBeTruthy();
		expect(screen.queryByRole("button", { name: /Cena|Desayuno/ })).toBeNull();
	});
});

it.each([
	[29, 100, 29],
	[0.29, 1, 29],
	[99.9, 100, 99],
	[57, 100, 57],
])("StreamGoal: %d of %d is %d %%", (current, goal, shown) => {
	const { container } = render(<StreamGoal label="Subs" current={current} goal={goal} />);
	expect(container.textContent).toContain(`${shown}\u00a0%`);
});

it("ChatBox paints the last 100", () => {
	const messages = Array.from({ length: 5000 }, (_, i) => ({ id: i, user: "ford", text: `mensaje ${i}` }));
	const { container } = render(<ChatBox messages={messages} />);
	expect(container.textContent).toContain("mensaje 4999");
	expect(container.textContent).toContain("mensaje 4900");
	expect(container.textContent).not.toContain("mensaje 4899");
});

it("Terminal goes on writing next to a clock", () => {
	vi.useFakeTimers();
	const { container } = render(<NextToClock />);
	const pending = () => container.querySelectorAll("[data-kind].opacity-0").length;
	expect(pending()).toBeGreaterThan(0);
	for (let i = 0; i < 10; i++) act(() => vi.advanceTimersByTime(100));
	expect(pending()).toBe(0);
});

it("a cover that failed is tried again when its song returns", () => {
	const at = (cover: string) => <NowPlaying title="Canción" artist="Grupo" cover={cover} />;
	const { container, rerender } = render(at("/a.jpg"));
	fireEvent.error(container.querySelector("img") as Element);
	expect(container.querySelector("img")).toBeNull();
	rerender(at("/b.jpg"));
	rerender(at("/a.jpg"));
	expect(container.querySelector("img")?.getAttribute("src")).toBe("/a.jpg");
});

it.each(["mouse", "keyboard"])("TextEditor: the same size twice, with the %s", async (how) => {
	const exec = vi.fn((_name: string, _ui?: boolean, _value?: string) => true);
	const before = document.execCommand;
	document.execCommand = exec as typeof document.execCommand;
	render(<TextEditor toolbar="advanced" defaultValue="<p>Una dos</p>" />);
	const sizes = () => exec.mock.calls.filter(([name]) => name === "fontSize").length;
	const button = document.querySelector(
		"button[aria-label*='Tamaño'], [aria-label*='Tamaño'] button",
	) as Element;
	for (const n of [1, 2]) {
		await userEvent.click(button);
		const option = (await screen.findAllByRole("option")).at(-1) as HTMLElement;
		if (how === "mouse") await userEvent.click(option);
		else await userEvent.keyboard("{End}{Enter}");
		await waitFor(() => expect(sizes()).toBe(n));
		await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
	}
	document.execCommand = before;
});

describe("VideoPlayer", () => {
	it("starts clean with another video", async () => {
		const { container, rerender } = render(<VideoPlayer src="/a.mp4" size="lg" />);
		const video = container.querySelector("video") as HTMLVideoElement;
		fireEvent.play(video);
		Object.defineProperty(video, "currentTime", { value: 30, writable: true });
		fireEvent.timeUpdate(video);
		expect(screen.getByRole("button", { name: "Pausa" })).toBeTruthy();
		rerender(<VideoPlayer src="/b.mp4" size="lg" />);
		fireEvent.emptied(video);
		expect(screen.getByRole("button", { name: "Reproducir" })).toBeTruthy();
		expect((screen.getByRole("slider", { name: "Posición" }) as HTMLInputElement).value).toBe("0");
	});

	it("turning the sound on is heard with the volume at 0", async () => {
		const { container } = render(<VideoPlayer src="/a.mp4" size="lg" />);
		const video = container.querySelector("video") as HTMLVideoElement;
		fireEvent.change(screen.getByRole("slider", { name: "Volumen" }), { target: { value: "0" } });
		expect(video.volume).toBe(0);
		await userEvent.click(screen.getByRole("button", { name: "Activar sonido" }));
		expect(video.muted).toBe(false);
		expect(video.volume).toBeGreaterThan(0);
	});
});

it("Carousel: a drag released outside does not go on", () => {
	const onChange = vi.fn();
	render(
		<Carousel aria-label="Fotos" slides={[<p key="1">Uno</p>, <p key="2">Dos</p>]} onChange={onChange} />,
	);
	const slide = screen.getByText("Uno");
	fireEvent.pointerDown(slide, { pointerId: 1, clientX: 200, buttons: 1 });
	fireEvent.pointerMove(slide, { pointerId: 1, clientX: 60, buttons: 0 });
	fireEvent.pointerUp(slide, { pointerId: 1, clientX: 60 });
	expect(onChange).not.toHaveBeenCalled();
});

it("CodeSnippet: there is always a chosen tab, and Home and End work", async () => {
	const tabs = ["npm", "pnpm", "bun"].map((label) => ({ label, code: label }));
	const { rerender } = render(<CodeSnippet tabs={tabs} />);
	await userEvent.click(screen.getByRole("tab", { name: "bun" }));
	rerender(<CodeSnippet tabs={tabs.slice(0, 2)} />);
	const last = screen.getByRole("tab", { name: "pnpm", selected: true });
	expect(last.tabIndex).toBe(0);
	last.focus();
	await userEvent.keyboard("{Home}");
	expect(document.activeElement?.textContent).toBe("npm");
	await userEvent.keyboard("{End}");
	expect(document.activeElement?.textContent).toBe("pnpm");
});

it("Table sorts with the numbers and the accents of the language", async () => {
	render(
		<Table
			aria-label="Archivos"
			columns={[{ key: "name", label: "Nombre", sortable: true }]}
			rows={["foto 10", "Ábaco", "foto 9", "zeta"].map((name) => ({ id: name, name }))}
		/>,
	);
	await userEvent.click(screen.getByRole("button", { name: "Nombre" }));
	expect(screen.getAllByRole("cell").map((c) => c.textContent)).toEqual([
		"Ábaco",
		"foto 9",
		"foto 10",
		"zeta",
	]);
});

describe("the Enter that ends a composed word", () => {
	const enter = (el: Element) => {
		fireEvent.keyDown(el, { key: "Enter", isComposing: true });
		// Safari says it after the end of the word
		fireEvent.keyDown(el, { key: "Enter", keyCode: 229 });
	};

	it("does not run anything in CommandMenu", () => {
		const onSelect = vi.fn();
		render(
			<CommandMenu
				contained
				open
				groups={[{ label: "Ir a", items: [{ label: "Inicio", onSelect }] }]}
			/>,
		);
		enter(screen.getByRole("combobox"));
		expect(onSelect).not.toHaveBeenCalled();
		fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
		expect(onSelect).toHaveBeenCalledTimes(1);
	});

	it("does not add a tag in TagInput", async () => {
		const onChange = vi.fn();
		render(<TagInput label="Temas" onChange={onChange} />);
		const field = screen.getByRole("textbox");
		await userEvent.type(field, "にほん");
		enter(field);
		expect(onChange).not.toHaveBeenCalled();
	});
});

it("FieldGroup says that it is required", () => {
	const { rerender } = render(
		<FieldGroup label="Avisos" required>
			<input />
		</FieldGroup>,
	);
	expect(screen.getByRole("group", { name: /^Avisos\s*\(obligatorio\)$/ })).toBeTruthy();
	rerender(
		<FieldGroup label="Alerts" required labels={{ required: "required" }}>
			<input />
		</FieldGroup>,
	);
	expect(screen.getByRole("group", { name: /^Alerts\s*\(required\)$/ })).toBeTruthy();
});

it("FilterBar: every text of `advanced` can be changed", () => {
	const { container } = render(
		<FilterBar
			variant="advanced"
			conditions={[{ field: "a", operator: "is", value: "" }]}
			conditionFields={[{ value: "a", label: "Status" }]}
			conditionOperators={[{ value: "is", label: "is" }]}
			onOpenFilters={() => {}}
			onClear={() => {}}
			labels={{
				filters: "Filters",
				clear: "Clear all",
				addFilter: "Add filter",
				enterValue: "Type a value",
				field: (n) => `Field ${n}`,
				operator: (n) => `Operator ${n}`,
				value: (n) => `Value ${n}`,
				remove: (n) => `Remove ${n}`,
			}}
		/>,
	);
	expect(container.innerHTML).not.toMatch(/filtro|Escribe un|Limpiar/i);
});

describe("small ones", () => {
	it("Pagination shows a page size that is not in the list", () => {
		render(
			<Pagination
				variant="card-advanced"
				total={5}
				defaultPage={1}
				pageSizes={[10, 50]}
				pageSize={20}
			/>,
		);
		const select = screen.getByRole("combobox") as HTMLSelectElement;
		expect(select.value).toBe("20");
		expect(within(select).getAllByRole("option")).toHaveLength(3);
	});

	it("FileUpload does not say 0 bytes of a file without a size", () => {
		const { container } = render(<FileUpload files={[{ name: "acta.pdf", status: "complete" }]} />);
		expect(container.textContent).not.toMatch(/0 (B|bytes)/i);
	});

	it("MetricCard draws a single figure", () => {
		const { container } = render(<MetricCard label="Visitas" value="5" chart={[5]} />);
		const line = container.querySelector("path[stroke]")?.getAttribute("d");
		expect(line).toMatch(/^M0\.0 .* L112\.0 /);
	});
});
