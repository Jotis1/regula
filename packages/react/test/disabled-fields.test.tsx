// A disabled field stays out of the form, as a native one (spec component-library).
import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { MultiSelect, TagInput, VerificationCodeInput } from "../src/index.js";

const fields = (disabled: boolean) => (
	<form>
		<MultiSelect
			label="Equipos"
			name="teams"
			options={[{ value: "mkt", label: "Marketing" }]}
			defaultValue={["mkt"]}
			disabled={disabled}
		/>
		<TagInput label="Etiquetas" name="tags" defaultValue={["diseño"]} disabled={disabled} />
		<VerificationCodeInput label="Código" name="code" defaultValue="482913" disabled={disabled} />
	</form>
);
const sent = (container: HTMLElement) =>
	Object.fromEntries(new FormData(container.querySelector("form") as HTMLFormElement));

it("a disabled field is not sent with the form", () => {
	const { container, rerender } = render(fields(false));
	expect(sent(container)).toEqual({ teams: "mkt", tags: "diseño", code: "482913" });
	rerender(fields(true));
	expect(sent(container)).toEqual({});
});

it("each value is a field of its own, so one with a comma arrives whole, and with none there is no field", () => {
	const form = (city: string[], tags: string[]) => (
		<form>
			<MultiSelect
				label="Ciudades"
				name="city"
				options={[{ value: "A Coruña, Galicia" }, { value: "Madrid" }].map((o) => ({
					...o,
					label: o.value,
				}))}
				defaultValue={city}
			/>
			<TagInput label="Etiquetas" name="tags" defaultValue={tags} />
		</form>
	);
	const read = (el: HTMLElement) => new FormData(el.querySelector("form") as HTMLFormElement);
	const full = read(render(form(["A Coruña, Galicia", "Madrid"], ["pan, leche", "sal"])).container);
	expect(full.getAll("city")).toEqual(["A Coruña, Galicia", "Madrid"]);
	expect(full.getAll("tags")).toEqual(["pan, leche", "sal"]);
	const empty = read(render(form([], [])).container);
	expect([empty.has("city"), empty.has("tags")]).toEqual([false, false]);
});
