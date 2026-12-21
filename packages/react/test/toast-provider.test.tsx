import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Button, MAX_TOASTS, type NotificationProps, ToastProvider, useToast } from "../src/index.js";

function Launcher({ notice }: { notice: (n: number) => NotificationProps }) {
	const { show } = useToast();
	let n = 0;
	return (
		<Button
			onClick={() => {
				n += 1;
				show(notice(n));
			}}
		>
			Lanzar
		</Button>
	);
}

/** Hands the hook's API to the test, from inside the provider. */
const grabbed: { api?: ReturnType<typeof useToast> } = {};
function Grab() {
	grabbed.api = useToast();
	return null;
}

const region = () => screen.getByRole("region", { name: "Avisos" });
const launch = () => fireEvent.click(screen.getByRole("button", { name: "Lanzar" }));

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe("ToastProvider", () => {
	it("pinta el aviso de show en la región, y se va solo a los 6 s", () => {
		render(
			<ToastProvider>
				<Launcher notice={() => ({ title: "Guardado" })} />
			</ToastProvider>,
		);
		launch();
		expect(within(region()).getByText("Guardado")).toBeTruthy();
		act(() => vi.advanceTimersByTime(6000));
		expect(within(region()).queryByText("Guardado")).toBeNull();
	});

	it(`deja como mucho ${MAX_TOASTS} avisos: el sexto saca al primero`, () => {
		render(
			<ToastProvider>
				<Launcher notice={(n) => ({ title: `Aviso ${n}` })} />
			</ToastProvider>,
		);
		for (let i = 0; i < 6; i++) launch();
		const titles = within(region())
			.getAllByText(/^Aviso \d$/)
			.map((e) => e.textContent);
		expect(titles).toEqual(["Aviso 2", "Aviso 3", "Aviso 4", "Aviso 5", "Aviso 6"]);
	});

	it("dismiss quita el aviso, y el botón de cerrar llama también al onClose propio", () => {
		const onClose = vi.fn();
		render(
			<ToastProvider>
				<Grab />
			</ToastProvider>,
		);
		let first = "";
		act(() => {
			first = grabbed.api?.show({ title: "Uno", autoClose: false }) ?? "";
			grabbed.api?.show({ title: "Dos", autoClose: false, onClose });
		});
		act(() => grabbed.api?.dismiss(first));
		expect(within(region()).queryByText("Uno")).toBeNull();
		fireEvent.click(within(region()).getByRole("button", { name: "Descartar" }));
		expect(onClose).toHaveBeenCalledOnce();
		expect(within(region()).queryByText("Dos")).toBeNull();
	});

	it("acepta otro nombre para la región", () => {
		render(<ToastProvider labels={{ region: "Notifications" }} />);
		expect(screen.getByRole("region", { name: "Notifications" })).toBeTruthy();
	});

	it("useToast fuera del proveedor lanza un error que lo nombra", () => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		expect(() => render(<Launcher notice={() => ({ title: "x" })} />)).toThrow(/ToastProvider/);
	});
});
