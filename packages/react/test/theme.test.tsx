import { act, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeScript, themeScript, useTheme } from "../src/theme/index.js";

const html = document.documentElement;
let systemDark = false;
let systemChanged: () => void = () => {};

beforeEach(() => {
	systemDark = false;
	localStorage.clear();
	vi.stubGlobal("matchMedia", () => ({
		get matches() {
			return systemDark;
		},
		addEventListener: (_: string, fn: () => void) => {
			systemChanged = fn;
		},
	}));
});
afterEach(() => {
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
	html.className = "";
	delete html.dataset.themeChoice;
	delete html.dataset.themeKey;
});

const load = (key?: string) => new Function(themeScript(key))();

function Picker() {
	const [theme, setTheme] = useTheme();
	return (
		<>
			<output>{theme}</output>
			{(["system", "light", "dark"] as const).map((t) => (
				<button key={t} type="button" onClick={() => setTheme(t)}>
					{t}
				</button>
			))}
		</>
	);
}
const shown = () => screen.getByRole("status").textContent;
const pick = (name: string) => userEvent.click(screen.getByRole("button", { name }));

describe("theme", () => {
	it("applies what is stored, or the system when nothing valid is", () => {
		localStorage.setItem("mine", "dark");
		load("mine");
		expect(html.className).toBe("dark-mode");
		localStorage.setItem("mine", "purple");
		load("mine");
		expect(html.className).toBe("");
		expect(html.dataset.themeChoice).toBe("system");
	});

	it("chooses, remembers under the key of the script and goes back to the system", async () => {
		systemDark = true;
		load("mine");
		render(<Picker />);
		expect(shown()).toBe("system");
		await pick("light");
		expect([shown(), html.className, localStorage.getItem("mine")]).toEqual(["light", "", "light"]);
		await pick("system");
		expect([shown(), html.className, localStorage.getItem("mine")]).toEqual([
			"system",
			"dark-mode",
			null,
		]);
	});

	it("follows the system only while nothing is chosen", async () => {
		load();
		render(<Picker />);
		systemDark = true;
		act(() => systemChanged());
		expect(html.className).toBe("dark-mode");
		await pick("light");
		act(() => systemChanged());
		expect(html.className).toBe("");
	});

	it("follows what another tab chooses", () => {
		load();
		render(<Picker />);
		localStorage.setItem("theme", "dark");
		act(() => {
			window.dispatchEvent(new StorageEvent("storage", { key: "theme" }));
		});
		expect([shown(), html.className]).toEqual(["dark", "dark-mode"]);
	});

	it("works on the page when storage is blocked", async () => {
		const blocked = () => {
			throw new DOMException("blocked", "SecurityError");
		};
		vi.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
		vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
		load();
		render(<Picker />);
		await pick("dark");
		expect([shown(), html.className]).toEqual(["dark", "dark-mode"]);
	});

	it("carries the nonce, and no key closes the tag", () => {
		const key = "</script><img src=x>";
		const markup = renderToStaticMarkup(<ThemeScript storageKey={key} nonce="abc" />);
		expect(markup).toContain('nonce="abc"');
		expect(markup.match(/<\/script>/g)).toHaveLength(1);
		load(key);
		expect(html.dataset.themeKey).toBe(key);
	});
});
