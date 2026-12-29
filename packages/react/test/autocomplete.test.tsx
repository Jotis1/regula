import { fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Autocomplete } from "../src/index.js";
import { completeEmail, EMAIL_DOMAINS, meantEmail } from "../src/internal/email-domains.js";
import { expectAccessibleInThemes } from "./helpers.js";

const CITIES = ["Barcelona", "Madrid", "Málaga", "Sevilla"];
const field = () => screen.getByRole("combobox") as HTMLInputElement;
const suggested = () => screen.queryAllByRole("option").map((o) => o.textContent);
const question = () => screen.queryByRole("button", { name: /Querías decir/ });

describe("Autocomplete", () => {
	it("chooses with the keyboard without sending the form", async () => {
		const user = userEvent.setup();
		const onSubmit = vi.fn((e) => e.preventDefault());
		const onSelect = vi.fn();
		render(
			<form onSubmit={onSubmit}>
				<Autocomplete label="Ciudad" options={CITIES} onSelect={onSelect} />
			</form>,
		);
		await user.type(field(), "mad");
		expect(suggested()).toEqual(["Madrid"]);
		await user.keyboard("{ArrowDown}{Enter}");
		expect(field().value).toBe("Madrid");
		expect(suggested()).toEqual([]);
		expect(onSelect).toHaveBeenCalledWith("Madrid");
		expect(onSubmit).not.toHaveBeenCalled();
	});

	it("keeps a value that is not among the options, and sends it", async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		render(
			<form data-testid="f">
				<Autocomplete label="Ciudad" name="city" options={CITIES} onChange={onChange} />
			</form>,
		);
		await user.type(field(), "Teruel");
		await user.tab();
		expect(field().value).toBe("Teruel");
		expect(onChange).toHaveBeenLastCalledWith("Teruel");
		expect(new FormData(screen.getByTestId("f") as HTMLFormElement).getAll("city")).toEqual(["Teruel"]);
	});

	it("finds without the accent, and with filter off shows what it is given", async () => {
		const user = userEvent.setup();
		const { unmount } = render(<Autocomplete label="Ciudad" options={CITIES} />);
		await user.type(field(), "malaga");
		expect(suggested()).toEqual(["Málaga"]);
		unmount();
		render(<Autocomplete label="Ciudad" options={["Barcelona"]} filter={false} />);
		await user.type(field(), "bcn");
		expect(suggested()).toEqual(["Barcelona"]);
	});

	it("follows a value from outside", async () => {
		const { rerender } = render(<Autocomplete label="Ciudad" options={CITIES} value="Madrid" />);
		rerender(<Autocomplete label="Ciudad" options={CITIES} value="Sevilla" />);
		expect(field().value).toBe("Sevilla");
	});

	it("is accessible in both themes, with its hint and error", async () => {
		await expectAccessibleInThemes(<Autocomplete label="Ciudad" options={CITIES} hint="Donde vives" />);
	});
});

describe("Autocomplete de correo", () => {
	it("completes the domain after the at sign", async () => {
		const user = userEvent.setup();
		render(<Autocomplete type="email" label="Correo" />);
		await user.type(field(), "ana");
		expect(suggested()).toEqual([]);
		await user.type(field(), "@gm");
		expect(suggested()[0]).toBe("ana@gmail.com");
		expect(field().getAttribute("autocomplete")).toBe("email");
	});

	it("asks about a misspelled domain on leaving, and only changes it when told to", async () => {
		const user = userEvent.setup();
		render(<Autocomplete type="email" label="Correo" />);
		await user.type(field(), "ana@gmai.com");
		expect(question()).toBeNull();
		fireEvent.blur(field());
		expect(field().value).toBe("ana@gmai.com");
		await user.click(question() as HTMLElement);
		expect(field().value).toBe("ana@gmail.com");
		expect(question()).toBeNull();
		expect(document.activeElement).toBe(field());
	});

	it("says nothing about a domain of one's own", async () => {
		const user = userEvent.setup();
		render(<Autocomplete type="email" label="Correo" />);
		await user.type(field(), "hola@jotis.me");
		await user.tab();
		expect(question()).toBeNull();
	});
});

describe("dominios de correo", () => {
	it.each([
		["ana@gmai.com", "ana@gmail.com"],
		["ana@gmial.com", "ana@gmail.com"],
		["ana@gmail.con", "ana@gmail.com"],
		["ana@gmail.co", "ana@gmail.com"],
		["ana@gmai", "ana@gmail.com"],
		["Ana.B@GMAI.COM", "Ana.B@gmail.com"],
		["ana@hotmal.com", "ana@hotmail.com"],
		["ana@hotmail.co", "ana@hotmail.com"],
		["ana@outlok.com", "ana@outlook.com"],
		["ana@yaho.es", "ana@yahoo.es"],
		["ana@iclod.com", "ana@icloud.com"],
	])("%s pregunta por %s", (written, meant) => {
		expect(meantEmail(written, EMAIL_DOMAINS)).toBe(meant);
	});

	it.each([
		...EMAIL_DOMAINS.map((d) => `ana@${d}`),
		"ana@yahoo.fr",
		"ana@yahoo.co.uk",
		"ana@hotmail.it",
		"ana@live.fr",
		"ana@email.com",
		"ana@jotis.me",
		"ana@one.com",
		"ana@web.de",
		"ana@empresa.es",
		"ana@",
		"ana",
		"@gmai.com",
		"",
	])("%s no pregunta nada", (written) => {
		expect(meantEmail(written, EMAIL_DOMAINS)).toBeNull();
	});

	it("suggests one's own domains first", () => {
		expect(completeEmail("ana@", ["jotis.me", ...EMAIL_DOMAINS])[0]).toBe("ana@jotis.me");
		expect(completeEmail("ana@gmail.com", EMAIL_DOMAINS)).toEqual([]);
	});
});

describe("Autocomplete with an error", () => {
	it("has the alert icon of Input, and the one of loading instead while it loads", () => {
		const { container, rerender } = render(<Autocomplete label="Correo" error />);
		const icons = () => container.querySelectorAll("svg");
		expect(icons()).toHaveLength(1);
		expect(icons()[0]?.parentElement?.className).toContain("text-fg-error-secondary");
		rerender(<Autocomplete label="Correo" error loading />);
		expect(icons()).toHaveLength(1);
		expect(screen.getByRole("status").querySelector("svg")).toBe(icons()[0]);
		rerender(<Autocomplete label="Correo" />);
		expect(icons()).toHaveLength(0);
	});
});
