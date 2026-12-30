// What the review of the navigation group fixed and added. What needs a real layout is in the browser tests of the site.
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
	CommandMenu,
	ContextMenu,
	Dropdown,
	HeaderNav,
	Pagination,
	SidebarNav,
	type SidebarNavItem,
	type TreeItem,
	TreeView,
} from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

describe("ContextMenu", () => {
	it("two groups with the same values: only the one that is used hears, with its value", async () => {
		const onGrid = vi.fn();
		const onGuides = vi.fn();
		const choices = [
			{ value: "si", label: "Sí" },
			{ value: "no", label: "No" },
		];
		render(
			<ContextMenu
				items={[
					{
						section: "Rejilla",
						selection: "single",
						selected: "si",
						onSelectionChange: onGrid,
						items: choices,
					},
					{
						section: "Guías",
						selection: "multiple",
						selected: ["si"],
						onSelectionChange: onGuides,
						items: choices,
					},
				]}
			>
				<p>Zona</p>
			</ContextMenu>,
		);
		fireEvent.contextMenu(screen.getByText("Zona"));
		const guides = await screen.findByRole("group", { name: "Guías" });
		await userEvent.click(within(guides).getByRole("menuitemcheckbox", { name: "No" }));
		expect(onGuides).toHaveBeenCalledExactlyOnceWith(["si", "no"]);
		expect(onGrid).not.toHaveBeenCalled();
	});
});

describe("Dropdown", () => {
	it("a disabled option is announced, is skipped by the arrows and does nothing", async () => {
		const onSelect = vi.fn();
		render(
			<Dropdown
				label="Acciones"
				items={[
					{ label: "Abrir" },
					{ label: "Archivar", disabled: true, onSelect },
					{ label: "Borrar" },
				]}
			/>,
		);
		await userEvent.click(screen.getByRole("button", { name: "Acciones" }));
		const archive = await screen.findByRole("menuitem", { name: "Archivar" });
		expect(archive.getAttribute("aria-disabled")).toBe("true");
		await userEvent.click(archive);
		expect(onSelect).not.toHaveBeenCalled();
		screen.getByRole("menuitem", { name: "Abrir" }).focus();
		await userEvent.keyboard("{ArrowDown}");
		expect(document.activeElement?.textContent).toBe("Borrar");
	});

	it("with href an option is a link, and still tells the app", async () => {
		const onSelect = vi.fn();
		render(<Dropdown label="Cuenta" items={[{ label: "Ajustes", href: "#ajustes", onSelect }]} />);
		await userEvent.click(screen.getByRole("button", { name: "Cuenta" }));
		const link = await screen.findByRole("menuitem", { name: "Ajustes" });
		expect(link.tagName).toBe("A");
		expect(link.getAttribute("href")).toBe("#ajustes");
		link.focus();
		await userEvent.keyboard("{Enter}");
		expect(onSelect).toHaveBeenCalledOnce();
	});

	it("a menu with a chosen option ignores href", async () => {
		render(
			<Dropdown
				label="Vista"
				selectedValue="a"
				items={[{ label: "Lista", value: "a", href: "#lista" }]}
			/>,
		);
		await userEvent.click(screen.getByRole("button", { name: "Vista" }));
		expect((await screen.findByRole("menuitemradio", { name: "Lista" })).tagName).toBe("DIV");
	});
});

const PROJECTS = (active?: string): SidebarNavItem[] => [
	{ label: "Inicio", href: "/", current: active === "Inicio" },
	{
		label: "Proyectos",
		children: ["Iter", "Scaena"].map((label) => ({
			label,
			href: `/${label}/`,
			current: active === label,
		})),
	},
	{ label: "Equipo", children: [{ label: "Personas", href: "/personas/" }] },
];

describe("SidebarNav", () => {
	it("the search field tells the app what is written", async () => {
		const onSearch = vi.fn();
		render(<SidebarNav search onSearch={onSearch} items={PROJECTS()} />);
		await userEvent.type(screen.getByRole("textbox", { name: "Buscar" }), "inf");
		expect(onSearch.mock.calls).toEqual([["i"], ["in"], ["inf"]]);
	});

	it("the magnifier shows the field with the focus inside", async () => {
		const onSearch = vi.fn();
		render(
			<SidebarNav
				type="sections-subheadings"
				brand="Iter"
				search
				onSearch={onSearch}
				sections={[{ title: "General", items: PROJECTS() }]}
			/>,
		);
		expect(screen.queryByRole("textbox")).toBeNull();
		const button = screen.getByRole("button", { name: "Buscar" });
		await userEvent.click(button);
		expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Buscar" }));
		expect(button.getAttribute("aria-expanded")).toBe("true");
		await userEvent.keyboard("x");
		expect(onSearch).toHaveBeenCalledExactlyOnceWith("x");
	});

	it("a group keeps its state when the app filters the items", () => {
		const { rerender } = render(<SidebarNav items={PROJECTS("Iter")} />);
		rerender(<SidebarNav items={PROJECTS("Iter").slice(1)} />);
		const open = (name: string) => screen.getByRole("button", { name }).getAttribute("aria-expanded");
		expect(open("Proyectos")).toBe("true");
		expect(open("Equipo")).toBe("false");
	});

	it.each(["script", "native"] as const)(
		"%s: a group opens when the page comes to be inside, and the others stay",
		async (disclosure) => {
			const nav = (active: string) => <SidebarNav disclosure={disclosure} items={PROJECTS(active)} />;
			const { container, rerender } = render(nav("Inicio"));
			const open = () =>
				disclosure === "native"
					? [...container.querySelectorAll("details")].map((d) => d.open)
					: screen.getAllByRole("button").map((b) => b.getAttribute("aria-expanded") === "true");
			expect(open()).toEqual([false, false]);
			rerender(nav("Iter"));
			expect(open()).toEqual([true, false]);
			// Leaving does not close it
			rerender(nav("Inicio"));
			expect(open()).toEqual([true, false]);
		},
	);

	it("what the person closes stays closed until the page changes", async () => {
		const { rerender } = render(<SidebarNav items={PROJECTS("Iter")} />);
		const group = screen.getByRole("button", { name: "Proyectos" });
		await userEvent.click(group);
		rerender(<SidebarNav items={PROJECTS("Iter")} />);
		expect(group.getAttribute("aria-expanded")).toBe("false");
		rerender(<SidebarNav items={PROJECTS("Scaena")} />);
		expect(group.getAttribute("aria-expanded")).toBe("true");
	});

	it("in two levels the second panel goes to the group of the page", () => {
		const { rerender } = render(<SidebarNav type="dual-tier" items={PROJECTS("Inicio")} />);
		expect(screen.queryByRole("group", { name: "Proyectos" })).toBeNull();
		rerender(<SidebarNav type="dual-tier" items={PROJECTS("Iter")} />);
		const panel = screen.getByRole("group", { name: "Proyectos" });
		expect(within(panel).getByRole("link", { name: "Iter" }).getAttribute("aria-current")).toBe("page");
	});

	it("with responsive, choosing a link closes the menu", async () => {
		render(<SidebarNav responsive items={[{ label: "Inicio", href: "#inicio" }]} />);
		const button = screen.getByRole("button", { name: "Abrir menú" });
		await userEvent.click(button);
		expect(button.getAttribute("aria-expanded")).toBe("true");
		const menu = await screen.findByRole("dialog", { name: "Principal" });
		await userEvent.click(within(menu).getByRole("link", { name: "Inicio" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
		expect(button.getAttribute("aria-expanded")).toBe("false");
	});

	it("there is a button to log out only when it does something", () => {
		const user = { name: "Ana", initials: "A" };
		const html = (onLogout?: () => void) =>
			renderToStaticMarkup(<SidebarNav user={user} onLogout={onLogout} />);
		expect(html()).toContain("Ana");
		expect(html()).not.toContain("Cerrar sesión");
		expect(html(() => {})).toContain("Cerrar sesión");
	});
});

describe("HeaderNav", () => {
	it("in the mobile menu a section unfolds, with the badge of its subsections and a link to its own page", async () => {
		render(
			<HeaderNav
				brand="Iter"
				items={[
					{
						label: "Proyectos",
						href: "#proyectos",
						children: [{ label: "Activos", href: "#activos", badge: 4 }],
					},
				]}
			/>,
		);
		await userEvent.click(screen.getByRole("button", { name: "Abrir menú" }));
		const panel = await screen.findByRole("dialog");
		await userEvent.click(within(panel).getByRole("button", { name: "Proyectos" }));
		expect(within(panel).getByRole("link", { name: /Activos/ }).textContent).toBe("Activos4");
		await userEvent.click(within(panel).getByRole("link", { name: "Ir a Proyectos" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	});
});

describe("CommandMenu", () => {
	const groups = [
		{
			label: "Acciones",
			items: [
				{ label: "Abrir proyecto", description: "de Iter" },
				{ label: "Crear factura", keywords: "recibo" },
			],
		},
	];
	const found = () => screen.queryAllByRole("option").map((o) => o.textContent);

	it("finds the commands that have all the words, in any order", async () => {
		render(<CommandMenu contained groups={groups} />);
		const field = screen.getByRole("combobox");
		await userEvent.type(field, "ITER  próyecto");
		expect(found()).toEqual(["Abrir proyectode Iter"]);
		await userEvent.clear(field);
		await userEvent.type(field, "iter factura");
		expect(found()).toEqual([]);
	});

	it("shows the keys of `shortcut`, «⌘K» without it and nothing with an empty text", () => {
		const keys = (shortcut?: string) => {
			const { container, unmount } = render(
				<CommandMenu contained groups={groups} shortcut={shortcut} />,
			);
			const text = container.querySelector("input")?.parentElement?.textContent;
			unmount();
			return text;
		};
		expect(keys()).toBe("⌘K");
		expect(keys("Ctrl K")).toBe("Ctrl K");
		expect(keys("")).toBe("");
	});

	it("a still mouse chooses nothing when the list moves under it", () => {
		render(<CommandMenu contained groups={groups} />);
		const [first, second] = screen.getAllByRole("option") as [HTMLElement, HTMLElement];
		const chosen = () => screen.getByRole("option", { selected: true });
		fireEvent.mouseMove(first, { clientX: 5, clientY: 5 });
		fireEvent.mouseMove(second, { clientX: 5, clientY: 5 });
		expect(chosen()).toBe(first);
		fireEvent.mouseMove(second, { clientX: 5, clientY: 6 });
		expect(chosen()).toBe(second);
	});
});

describe("Pagination", () => {
	it("the button that reaches the last page keeps the focus and then does nothing", async () => {
		const onChange = vi.fn();
		render(<Pagination total={3} defaultPage={2} onChange={onChange} />);
		const next = screen.getByRole("button", { name: "Siguiente" });
		next.focus();
		await userEvent.keyboard("{Enter}{Enter}");
		expect(onChange).toHaveBeenCalledExactlyOnceWith(3);
		expect(document.activeElement).toBe(next);
		expect(next.getAttribute("aria-disabled")).toBe("true");
	});
});

const FOLDERS: TreeItem[] = [
	{ id: "src", label: "src", children: [{ id: "index", label: "index.ts" }] },
	{ id: "docs", label: "docs", children: [{ id: "guia", label: "guia.md" }] },
];

function Folders() {
	const [open, setOpen] = useState<string[]>([]);
	return (
		<>
			<button type="button" onClick={() => setOpen(["src", "docs"])}>
				Abrir todo
			</button>
			<TreeView aria-label="Archivos" items={FOLDERS} open={open} onOpenChange={setOpen} />
		</>
	);
}

describe("TreeView", () => {
	const items = FOLDERS;
	const row = (name: string) => screen.getByRole("row", { name });
	const isOpen = (name: string) => row(name).getAttribute("aria-expanded") === "true";

	it("the arrow opens a folder without choosing it", async () => {
		const onSelect = vi.fn();
		render(<TreeView aria-label="Archivos" items={items} onSelect={onSelect} />);
		const arrow = within(row("src")).getByRole("button");
		await userEvent.click(arrow);
		expect(isOpen("src")).toBe(true);
		expect(onSelect).not.toHaveBeenCalled();
		await userEvent.click(row("src"));
		expect(isOpen("src")).toBe(false);
		expect(onSelect).toHaveBeenCalledOnce();
	});

	it.each(["default", "advanced"] as const)("%s: the app says which folders are open", async (type) => {
		const onOpenChange = vi.fn();
		const tree = (open: string[]) => (
			<TreeView
				aria-label="Archivos"
				type={type}
				items={items}
				open={open}
				onOpenChange={onOpenChange}
			/>
		);
		const { rerender } = render(tree(["src"]));
		expect([isOpen("src"), isOpen("docs")]).toEqual([true, false]);
		rerender(tree(["src", "docs"]));
		expect(isOpen("docs")).toBe(true);
		await userEvent.click(within(row("src")).getByRole("button"));
		expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(["docs"]);
		// Until the app changes `open`, it stays
		expect(isOpen("src")).toBe(true);
		rerender(tree(["docs"]));
		expect(isOpen("src")).toBe(false);
	});

	it("`open` works with a state of the app", async () => {
		render(<Folders />);
		await userEvent.click(screen.getByRole("button", { name: "Abrir todo" }));
		expect([isOpen("src"), isOpen("docs")]).toEqual([true, true]);
		act(() => row("src").focus());
		await userEvent.keyboard("{ArrowLeft}");
		expect(isOpen("src")).toBe(false);
	});

	it("axe in light and dark", async () => {
		await expectAccessibleInThemes(<TreeView aria-label="Archivos" items={items} open={["src"]} />);
	});
});
