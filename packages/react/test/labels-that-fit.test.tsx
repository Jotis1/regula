import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Avatar, AvatarGroup, AvatarProfilePhoto, Badge, Rating, Tag } from "../src/index.js";

describe("a photo that does not load", () => {
	it("leaves the initials, with the same name, and tries again with another one", () => {
		const { container, rerender } = render(<Avatar src="/broken.jpg" alt="Arthur Dent" initials="AD" />);
		fireEvent.error(screen.getByRole("img", { name: "Arthur Dent" }));
		expect(container.querySelector("img")).toBeNull();
		expect(screen.getByRole("img", { name: "Arthur Dent" }).textContent).toBe("AD");
		rerender(<Avatar src="/good.jpg" alt="Arthur Dent" initials="AD" />);
		expect(container.querySelector("img")?.getAttribute("src")).toBe("/good.jpg");
	});

	it("without a name it is still decoration, and without initials it is the icon", () => {
		const { container } = render(<AvatarProfilePhoto src="/broken.jpg" />);
		fireEvent.error(container.querySelector("img") as Element);
		expect(screen.queryByRole("img")).toBeNull();
		expect(container.querySelector("[aria-hidden] svg")).toBeTruthy();
	});
});

describe("Avatar: initials and count", () => {
	it("two letters, a whole emoji or a whole «+N»", () => {
		for (const [initials, seen] of [
			["ABCD", "AB"],
			["🦊Zorro", "🦊Z"],
			["+12", "+12"],
		] as const) {
			const { container, unmount } = render(<Avatar initials={initials} />);
			expect(container.textContent).toBe(seen);
			unmount();
		}
	});

	it("nothing to count is not a badge, and the status takes its place back", () => {
		const { container } = render(<Avatar initials="AD" badge="count" count={0} status="online" />);
		expect(container.textContent).toBe("ADEn línea");
	});
});

describe("AvatarGroup: max", () => {
	const people = (n: number) =>
		Array.from({ length: n }, (_, i) => ({ initials: "AD", alt: `Persona ${i + 1}` }));
	it("the first ones and how many are left", () => {
		const { rerender } = render(<AvatarGroup items={people(14)} max={5} />);
		expect(screen.getAllByRole("img", { name: /^Persona/ })).toHaveLength(5);
		expect(screen.getByRole("img", { name: "9 más" }).textContent).toBe("+9");
		rerender(<AvatarGroup items={people(200)} max={5} />);
		expect(screen.getByRole("img", { name: "195 más" }).textContent).toBe("+99");
		rerender(<AvatarGroup items={people(5)} max={5} />);
		expect(screen.getAllByRole("img")).toHaveLength(5);
	});
});

function List({ of: Label, later }: { of: typeof Tag | typeof Badge; later?: boolean }) {
	const [all, setAll] = useState(["Uno", "Dos", "Tres"]);
	const remove = (name: string) => setAll((list) => list.filter((n) => n !== name));
	return (
		<ul>
			{all.map((name) => (
				<li key={name}>
					<Label
						labels={{ remove: `Quitar ${name}` }}
						onRemove={() => (later ? setTimeout(() => remove(name), 20) : remove(name))}
					>
						{name}
					</Label>
				</li>
			))}
			<input aria-label="Otro" />
		</ul>
	);
}

describe("removing a label", () => {
	const x = (name: string) => screen.getByRole("button", { name: `Quitar ${name}` });
	const press = (name: string) => {
		x(name).focus();
		fireEvent.click(x(name));
	};

	for (const Label of [Tag, Badge])
		it(`${Label.name}: the focus goes to the next one, and from the last to the one before`, async () => {
			render(<List of={Label} />);
			press("Dos");
			await waitFor(() => expect(document.activeElement).toBe(x("Tres")));
			press("Tres");
			await waitFor(() => expect(document.activeElement).toBe(x("Uno")));
		});

	it("also when the app removes it later, unless the focus is already in another place", async () => {
		render(<List of={Tag} later />);
		press("Uno");
		await waitFor(() => expect(document.activeElement).toBe(x("Dos")));
		press("Dos");
		screen.getByLabelText("Otro").focus();
		await waitFor(() => expect(screen.queryByText("Dos")).toBeNull());
		expect(document.activeElement).toBe(screen.getByLabelText("Otro"));
	});
});

it("Rating: an average without reviews is 0", () => {
	render(<Rating value={Number.NaN} />);
	expect(screen.getByRole("img", { name: "0 de 5" })).toBeTruthy();
});
