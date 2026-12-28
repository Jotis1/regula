import { act, fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Terminal } from "../src/index.js";
import { readDiff } from "../src/internal/terminal-lines.js";
import { expectAccessibleInThemes } from "./helpers.js";

const kinds = (root: HTMLElement) =>
	[...root.querySelectorAll<HTMLElement>("[data-kind]")].map((e) => `${e.dataset.kind}: ${e.textContent}`);
const unseen = (root: HTMLElement) =>
	[...root.querySelectorAll<HTMLElement>("[data-kind]")].map((e) => e.className.includes("opacity-0"));

describe("Terminal", () => {
	it("reads a session as it is copied from a console", () => {
		const { container } = render(
			<Terminal
				cwd="~/iter"
				branch="main"
				lines={"$ bun add x\r\nInstalando\n✓ Listo\n✗ Mal\n! Ojo\n> Hola\n"}
			/>,
		);
		expect(kinds(container)).toEqual([
			"command: ~/iter main $ bun add x",
			"output: Instalando",
			"ok: Bien: ✓Listo",
			"error: Error: ✗Mal",
			"warning: Aviso: !Ojo",
			"ask: Tú: >Hola",
		]);
	});

	it("says who speaks: a band for what is asked for, and the icon of the agent in place of its dot", () => {
		const at = (icon?: ReactElement) => (
			<Terminal agentIcon={icon} lines={["> Pon", "> un campo", "● Miro", "└ 1"]} />
		);
		const { container, rerender } = render(at());
		expect(kinds(container)).toEqual([
			"ask: Tú: >Pon",
			"ask: Tú: >un campo",
			"agent: Agente: ●Miro",
			"output: └1",
		]);
		const [first, second, , tool] = [...container.querySelectorAll<HTMLElement>("[data-kind]")];
		expect(first?.className).toContain("rounded-t-lg");
		expect(first?.className).not.toContain("rounded-b-lg");
		expect(second?.className).toContain("rounded-b-lg");
		expect(tool?.className).not.toContain("bg-tertiary");
		rerender(at(<svg data-testid="logo" />));
		expect(screen.getAllByTestId("logo")).toHaveLength(1);
		expect(container.textContent).not.toContain("●");
	});

	it("says in words what each line is", () => {
		const { container } = render(
			<Terminal
				agentIcon={<svg data-testid="logo" />}
				lines={[
					{ command: "bun publish" },
					{ question: "¿Seguir? (s/n)", answer: "s" },
					{ question: "¿Etiqueta?" },
					{ success: "Subido" },
					{ error: "Sin permiso\nPide una clave" },
					{ warning: "Falta el README" },
					{ info: "Hay otra versión" },
					{ ask: "Arréglalo" },
					{ agent: "Miro\ny te digo" },
					{ tool: 'search("clave")' },
					{ result: "2 archivos\nuno.md" },
					{ content: <b>Lo mío</b> },
				]}
			/>,
		);
		expect(kinds(container)).toEqual([
			"command: $ bun publish",
			"question: ?¿Seguir? (s/n) s",
			"question: ?¿Etiqueta?",
			"ok: Bien: ✓Subido",
			"error: Error: ✗Sin permiso",
			"error:  Pide una clave",
			"warning: Aviso: !Falta el README",
			"info: Información: iHay otra versión",
			"ask: Tú: >Arréglalo",
			"agent: Agente: Miro",
			"agent:  y te digo",
			'tool:  search("clave")',
			"output: └2 archivos",
			"output:  uno.md",
			"content: Lo mío",
		]);
		expect(screen.getAllByTestId("logo")).toHaveLength(1);
	});

	it("paints everything as text, and an output that looks like a command stays an output", () => {
		const { container } = render(
			<Terminal lines={["<img onerror=alert(1)>", { output: "$ 5" }, "# a *b*"]} />,
		);
		expect(kinds(container)).toEqual([
			"output: <img onerror=alert(1)>",
			"output: $ 5",
			"output: # a *b*",
		]);
		expect(container.querySelector("img")).toBeNull();
		// No commands, nothing to copy
		expect(screen.queryByRole("button")).toBeNull();
	});

	it("a change says its file, its count and which rows come and go; a task, its state", async () => {
		const { light } = await expectAccessibleInThemes(
			<Terminal
				title="iter"
				lines={[
					{ file: "a.ts", diff: "- uno\n+ dos\n+ tres" },
					{ task: "Compilar", state: "done", time: "4,2 s" },
					{ task: "Tests", state: "running" },
					{ task: "Subir", state: "failed" },
				]}
			/>,
		);
		expect(kinds(light)).toEqual([
			"diff: a.ts+2-1Quitada: -unoAñadida: +dosAñadida: +tres",
			"task: Hecho: Compilar 4,2 s",
			"task: En marcha: Tests",
			"task: Ha fallado: Subir",
		]);
	});

	it("keeps the indentation of a change that comes from git", () => {
		expect(readDiff("+const a = {\n+\tb: 1,\n }")).toEqual([
			{ sign: "+", text: "const a = {" },
			{ sign: "+", text: "\tb: 1," },
			{ sign: "", text: "}" },
		]);
		expect(readDiff("- a\n+   b")).toEqual([
			{ sign: "-", text: "a" },
			{ sign: "+", text: "  b" },
		]);
	});

	it("copies only the commands", async () => {
		const writeText = vi.fn().mockResolvedValue(undefined);
		Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
		render(<Terminal cwd="~" lines={"$ uno\nsalida\n$ dos"} />);
		await act(
			async () => void fireEvent.click(screen.getByRole("button", { name: "Copiar los comandos" })),
		);
		expect(writeText).toHaveBeenCalledWith("uno\ndos");
		expect(screen.getByRole("button", { name: "Copiado" })).toBeTruthy();
	});

	it("keeps the margin of a line that starts with spaces", () => {
		const { container } = render(<Terminal lines="  dentro" />);
		expect(container.querySelector<HTMLElement>("[data-kind] > div")?.style.paddingInlineStart).toBe(
			"2ch",
		);
	});

	it("lines up what is under an answer with it, also with the icon of the agent", () => {
		const { container } = render(<Terminal agentIcon={<svg />} lines={"└ CMP-001\n  Una acción"} />);
		const [answer, under] = [...container.querySelectorAll<HTMLElement>("[data-kind] > div")];
		expect(answer?.querySelector("span")?.className).toContain("w-[3ch]");
		expect(under?.style.paddingInlineStart).toBe("3ch");
	});

	it("folds each long output on its own", () => {
		const { container } = render(<Terminal maxLines={2} lines={"$ a\n1\n2\n3\n4\n$ b\n5\n6\n7"} />);
		expect(kinds(container)).toHaveLength(6);
		fireEvent.click(screen.getByRole("button", { name: "Ver 2 líneas más" }));
		expect(kinds(container)).toHaveLength(8);
		expect(screen.getByRole("button", { name: "Ver 1 línea más" })).toBeTruthy();
		fireEvent.click(screen.getByRole("button", { name: "Ver menos" }));
		expect(kinds(container)).toHaveLength(6);
	});

	describe("writing itself", () => {
		beforeEach(() => void vi.useFakeTimers());
		afterEach(() => void vi.useRealTimers());
		const wait = (ms: number) => {
			for (let t = 0; t < ms; t += 10) act(() => void vi.advanceTimersByTime(10));
		};

		it("types the command and brings the output, stops with paused, and a reader has it all", () => {
			const at = (paused: boolean) => <Terminal typing paused={paused} lines={"$ bun\nhecho"} />;
			const { container, rerender } = render(at(false));
			expect(kinds(container)).toEqual(["command: $ bun", "output: hecho"]);
			const waiting = () => container.querySelector("[data-kind=command] .opacity-0")?.textContent;
			expect(waiting()).toBe("bun");
			wait(60);
			expect(waiting()).toBe("n");
			rerender(at(true));
			wait(1000);
			expect(waiting()).toBe("n");
			rerender(at(false));
			wait(1000);
			expect(waiting()).toBeUndefined();
			expect(unseen(container)).toEqual([false, false]);
		});

		it("by parts: the next ones keep their place, and the note comes when the part is written", () => {
			const at = (step: number, typing: boolean) => (
				<Terminal
					typing={typing}
					step={step}
					lines={[
						{ note: "Pides", lines: ["> a"] },
						{ note: "Mira", lines: ["b", "c"] },
					]}
				/>
			);
			const { container, rerender } = render(at(0, true));
			expect(screen.queryByText("Pides")).toBeNull();
			wait(300);
			expect(screen.getByText("Pides")).toBeTruthy();
			expect(unseen(container)).toEqual([false, true, true]);
			rerender(at(1, true));
			expect(unseen(container)).toEqual([false, true, true]);
			wait(200);
			expect(unseen(container)).toEqual([false, false, true]);
			// Another first line is another session
			rerender(<Terminal typing step={0} lines={[{ lines: ["> z"] }]} />);
			expect(container.querySelector("[data-kind=ask] .opacity-0")?.textContent).toBe("z");
			rerender(at(1, true));
			// Without writing, the part is there at once
			rerender(at(1, false));
			expect(unseen(container)).toEqual([false, false, false]);
			expect(screen.getByText("Mira")).toBeTruthy();
		});

		it("with reduced motion everything is there", () => {
			vi.stubGlobal("matchMedia", () => ({ matches: true }));
			const { container } = render(
				<Terminal typing step={0} lines={[{ lines: ["$ a"] }, { lines: ["b"] }]} />,
			);
			expect(unseen(container)).toEqual([false, false]);
			vi.unstubAllGlobals();
		});
	});
});
