import { render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { BarChart01, HomeLine, Inbox01, Settings02, User01 } from "@untitledui/icons";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button, HeaderNav, type HeaderNavItem } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const ITEMS: HeaderNavItem[] = [
	{ label: "Inicio", href: "/", icon: HomeLine },
	{
		label: "Panel",
		href: "/panel/",
		icon: BarChart01,
		current: true,
		children: [
			{ label: "Resumen", href: "/panel/", current: true },
			{ label: "Avisos", href: "/panel/avisos/", badge: 2 },
			{ label: "Analítica", href: "/panel/analitica/" },
		],
	},
	{
		label: "Proyectos",
		href: "/proyectos/",
		icon: Inbox01,
		badge: 8,
		children: [{ label: "Todos", href: "/p/" }],
	},
];

const brand = <span>Yoruverse</span>;
const account = <Button hierarchy="secondary">Cuenta</Button>;
const actions = <Button hierarchy="tertiary" iconOnly={Settings02} label="Ajustes" />;

describe("HeaderNav (escritorio)", () => {
	it("es la cabecera de la página (banner) con la marca, la navegación y la cuenta", () => {
		render(<HeaderNav brand={brand} items={ITEMS} actions={actions} account={account} />);
		const header = screen.getByRole("banner");
		// The brand goes in the desktop version and in the mobile one: both are in the HTML
		expect(within(header).getAllByText("Yoruverse")).toHaveLength(2);
		const nav = within(header).getByRole("navigation", { name: "Principal" });
		expect(
			within(nav)
				.getAllByRole("link")
				.map((a) => a.textContent),
		).toEqual(["Inicio", "Panel", "Proyectos8"]);
		expect(within(header).getByRole("button", { name: "Ajustes" })).toBeTruthy();
		expect(within(header).getByRole("button", { name: "Cuenta" })).toBeTruthy();
	});

	it("la sección actual lleva aria-current=page", () => {
		render(<HeaderNav brand={brand} items={ITEMS} />);
		const nav = screen.getByRole("navigation", { name: "Principal" });
		const links = within(nav).getAllByRole("link");
		expect(links.map((a) => a.getAttribute("aria-current"))).toEqual([null, "page", null]);
		expect(links[1]?.className).toContain("aria-[current=page]:bg-primary_hover");
	});

	it("simple: una sola fila, sin segunda navegación", () => {
		render(<HeaderNav brand={brand} items={ITEMS} />);
		expect(screen.queryByRole("navigation", { name: "Subsecciones" })).toBeNull();
	});

	it("dual-tier: una segunda fila con las subsecciones de la actual y el buscador a la derecha", () => {
		render(
			<HeaderNav
				variant="dual-tier"
				brand={brand}
				items={ITEMS}
				search={<input aria-label="Buscar en el panel" />}
			/>,
		);
		const sub = screen.getByRole("navigation", { name: "Subsecciones" });
		expect(
			within(sub)
				.getAllByRole("link")
				.map((a) => a.textContent),
		).toEqual(["Resumen", "Avisos2", "Analítica"]);
		expect(within(sub).getAllByRole("link")[0]?.getAttribute("aria-current")).toBe("page");
		// The search box of the second row (the one of the mobile menu only exists with the panel open)
		expect(screen.getAllByLabelText("Buscar en el panel")).toHaveLength(1);
		expect(sub.parentElement?.contains(screen.getByLabelText("Buscar en el panel"))).toBe(true);
	});

	it("tabs: la segunda fila son enlaces con aspecto de pestaña, sin tablist", () => {
		render(<HeaderNav variant="tabs" brand={brand} items={ITEMS} />);
		expect(screen.queryByRole("tablist")).toBeNull();
		expect(screen.queryByRole("tab")).toBeNull();
		const sub = screen.getByRole("navigation", { name: "Subsecciones" });
		const link = within(sub).getAllByRole("link")[0] as HTMLElement;
		expect(link.className).toContain(
			"aria-[current=page]:shadow-[inset_0_-2px_0_var(--fg-brand-primary_alt)]",
		);
		expect(link.className).toContain("aria-[current=page]:text-brand-secondary");
	});

	it("centered: la navegación va al centro y la segunda fila, centrada", () => {
		const { container } = render(
			<HeaderNav variant="centered" brand={brand} items={ITEMS} account={account} />,
		);
		const main = screen.getByRole("navigation", { name: "Principal" });
		expect(main.parentElement?.className).toContain("grid-cols-[1fr_auto_1fr]");
		const sub = screen.getByRole("navigation", { name: "Subsecciones" });
		expect(sub.parentElement?.className).toContain("justify-center");
		expect(container.querySelector("header")).not.toBeNull();
	});

	it("sin subsecciones en la actual, no hay segunda fila", () => {
		const flat = ITEMS.map((i) => ({ ...i, children: undefined }));
		render(<HeaderNav variant="dual-tier" brand={brand} items={flat} />);
		expect(screen.queryByRole("navigation", { name: "Subsecciones" })).toBeNull();
	});

	it("los nombres de las navegaciones se pueden sustituir", () => {
		render(
			<HeaderNav
				variant="dual-tier"
				brand={brand}
				items={ITEMS}
				labels={{ nav: "Main", subnav: "Sections", openMenu: "Open menu" }}
			/>,
		);
		expect(screen.getByRole("navigation", { name: "Main" })).toBeTruthy();
		expect(screen.getByRole("navigation", { name: "Sections" })).toBeTruthy();
		expect(screen.getByRole("button", { name: "Open menu" })).toBeTruthy();
	});

	it("se pinta en el servidor, con las dos versiones en el HTML y sin el panel móvil", () => {
		const html = renderToString(<HeaderNav brand={brand} items={ITEMS} />);
		expect(html).toContain("@max-5xl:hidden");
		expect(html).toContain("@5xl:hidden");
		expect(html).toContain("Abrir menú");
		expect(html).not.toContain("px-0.5");
	});
});

describe("HeaderNav (fullWidth)", () => {
	const wide = <HeaderNav variant="dual-tier" brand={brand} items={ITEMS} search={<span>Buscar</span>} />;

	it("sin la prop el HTML es el de siempre: contenido a 1280px", () => {
		const html = renderToString(wide);
		expect(html.match(/max-w-\[var\(--container-max-width-desktop\)\]/g)).toHaveLength(2);
		expect(html).toContain("mx-auto w-full max-w-[var(--container-max-width-desktop)] px-8");
		expect(
			renderToString(
				<HeaderNav
					variant="dual-tier"
					brand={brand}
					items={ITEMS}
					fullWidth={false}
					search={<span>Buscar</span>}
				/>,
			),
		).toBe(html);
	});

	it("con fullWidth, las dos filas ocupan todo el ancho con 32px a los lados y la móvil no lleva max-w", () => {
		const { container } = render(
			<HeaderNav
				fullWidth
				variant="dual-tier"
				brand={brand}
				items={ITEMS}
				search={<span>Buscar</span>}
			/>,
		);
		const html = container.innerHTML;
		expect(html).not.toContain("max-w-[var(--container-max-width-desktop)]");
		expect(html).not.toContain("mx-auto");
		const [desktop, mobileRow] = [
			container.querySelector(".\\@max-5xl\\:hidden"),
			container.querySelector(".\\@5xl\\:hidden"),
		];
		const rows = [...(desktop?.querySelectorAll(".w-full.px-8") ?? [])];
		expect(rows).toHaveLength(2);
		expect(mobileRow?.innerHTML).not.toContain("max-w");
	});
});

describe("HeaderNav (mobileActions)", () => {
	const theme = <button type="button">Tema</button>;
	const mobileRow = (container: HTMLElement) => container.querySelector(".\\@5xl\\:hidden") as HTMLElement;

	it("sin la prop, las acciones no salen en la fila móvil y el HTML es el de siempre", () => {
		const html = renderToString(<HeaderNav brand={brand} items={ITEMS} actions={theme} />);
		expect(
			renderToString(<HeaderNav brand={brand} items={ITEMS} actions={theme} mobileActions={false} />),
		).toBe(html);
		const { container } = render(<HeaderNav brand={brand} items={ITEMS} actions={theme} />);
		expect(within(mobileRow(container)).queryByRole("button", { name: "Tema" })).toBeNull();
	});

	it("con la prop, la fila móvil lleva la marca, las acciones y después el botón de menú", () => {
		const { container } = render(<HeaderNav mobileActions brand={brand} items={ITEMS} actions={theme} />);
		const buttons = within(mobileRow(container)).getAllByRole("button");
		expect(buttons).toHaveLength(2);
		expect(buttons[0]?.textContent).toBe("Tema");
		expect(buttons[1]).toBe(within(mobileRow(container)).getByRole("button", { name: "Abrir menú" }));
	});

	it("con mobileBar, las acciones van antes de lo que da mobileBar", () => {
		const { container } = render(
			<HeaderNav
				mobileActions
				brand={brand}
				items={ITEMS}
				actions={theme}
				mobileBar={<button type="button">Menú propio</button>}
			/>,
		);
		const buttons = within(mobileRow(container)).getAllByRole("button");
		expect(buttons.map((b) => b.textContent)).toEqual(["Tema", "Menú propio"]);
	});
});

describe("HeaderNav (menú móvil)", () => {
	const mobile = {
		footerItems: [
			{ label: "Ajustes", href: "/ajustes/", icon: Settings02 },
			{ label: "Soporte", href: "/soporte/", icon: User01 },
		],
		footer: <p>Olivia Rhye</p>,
	};
	const renderMobile = () =>
		render(
			<HeaderNav
				brand={brand}
				items={ITEMS}
				search={<input aria-label="Buscar" />}
				mobile={mobile}
				actions={actions}
				account={account}
			/>,
		);
	const openButton = () => screen.getByRole("button", { name: "Abrir menú" });

	it("el botón de menú abre un menú a pantalla completa con el buscador, la navegación y el pie", async () => {
		renderMobile();
		expect(screen.queryByRole("dialog")).toBeNull();
		await userEvent.click(openButton());
		const panel = await screen.findByRole("dialog");
		expect(within(panel).getByRole("button", { name: "Cerrar menú" }).getAttribute("aria-expanded")).toBe(
			"true",
		);
		expect(within(panel).getByLabelText("Buscar")).toBeTruthy();
		const nav = within(panel).getByRole("navigation", { name: "Principal" });
		expect(
			within(nav)
				.getAllByRole("link")
				.map((a) => a.textContent),
		).toContain("Inicio");
		expect(within(panel).getByRole("link", { name: "Ajustes" })).toBeTruthy();
		expect(within(panel).getByText("Olivia Rhye")).toBeTruthy();
	});

	it("los iconos del panel miden 20 px, en las secciones y en el pie (ICN-002)", async () => {
		renderMobile();
		await userEvent.click(openButton());
		const panel = await screen.findByRole("dialog");
		for (const name of ["Inicio", "Ajustes"])
			expect(
				within(panel).getByRole("link", { name }).querySelector("svg")?.getAttribute("width"),
			).toBe("20");
	});

	it("el foco queda atrapado en el panel y Escape lo cierra devolviendo el foco al botón", async () => {
		renderMobile();
		const button = openButton();
		await userEvent.click(button);
		const panel = await screen.findByRole("dialog");
		await waitFor(() => expect(panel.contains(document.activeElement)).toBe(true));
		for (let i = 0; i < 12; i++) {
			await userEvent.tab();
			expect(panel.contains(document.activeElement)).toBe(true);
		}
		await userEvent.keyboard("{Escape}");
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
		await waitFor(() => expect(document.activeElement).toBe(button));
	});

	it("a section unfolds wherever it is pressed, and its page is in its list", async () => {
		renderMobile();
		await userEvent.click(openButton());
		const panel = await screen.findByRole("dialog");
		const links = (list: HTMLElement) =>
			within(list)
				.getAllByRole("link", { hidden: true })
				.map((a) => [a.textContent, a.getAttribute("href"), a.getAttribute("aria-current")]);
		const listOf = (button: HTMLElement) =>
			document.getElementById(button.getAttribute("aria-controls") as string) as HTMLElement;
		const projects = within(panel).getByRole("button", { name: /Proyectos/ });
		expect(projects.getAttribute("aria-expanded")).toBe("false");
		expect(listOf(projects).hasAttribute("inert")).toBe(true);
		await userEvent.click(projects);
		expect(projects.getAttribute("aria-expanded")).toBe("true");
		expect(listOf(projects).hasAttribute("inert")).toBe(false);
		// None of its links goes to its page: the menu adds it
		expect(links(listOf(projects))).toEqual([
			["Ir a Proyectos", "/proyectos/", null],
			["Todos", "/p/", null],
		]);
		// The current section starts open, already has its page and only that is marked
		const current = within(panel).getByRole("button", { name: /Panel/ });
		expect(current.getAttribute("aria-expanded")).toBe("true");
		expect(current.hasAttribute("aria-current")).toBe(false);
		expect(links(listOf(current))).toEqual([
			["Resumen", "/panel/", "page"],
			["Avisos2", "/panel/avisos/", null],
			["Analítica", "/panel/analitica/", null],
		]);
	});

	it("three levels: opens the section and the group of the current page, and nothing else", async () => {
		render(
			<HeaderNav
				brand={brand}
				items={[
					{
						label: "Componentes",
						current: true,
						children: [
							{ label: "Todos los componentes", href: "/c/" },
							{
								label: "Acciones",
								children: [{ label: "Button", href: "/c/button/", current: true }],
							},
							{ label: "Datos", children: [{ label: "Table", href: "/c/table/" }] },
						],
					},
					{ label: "Normas", children: [{ label: "Color", href: "/n/color/" }] },
				]}
			/>,
		);
		// On a wide screen, a section without a page goes to the first one inside
		const nav = screen.getByRole("navigation", { name: "Principal" });
		expect(
			within(nav)
				.getAllByRole("link")
				.map((a) => a.getAttribute("href")),
		).toEqual(["/c/", "/n/color/"]);
		await userEvent.click(openButton());
		const panel = await screen.findByRole("dialog");
		const open = within(panel)
			.getAllByRole("button", { expanded: true })
			.map((b) => b.textContent);
		expect(open).toEqual(["Cerrar menú", "Componentes", "Acciones"]);
		expect(within(panel).getByRole("link", { name: "Button" }).getAttribute("aria-current")).toBe("page");
		expect(within(panel).getByRole("link", { name: "Todos los componentes" })).toBeTruthy();
	});

	it("mobile.section goes under the others, open, and only in the menu", async () => {
		render(
			<HeaderNav
				brand={brand}
				items={[{ label: "Inicio", href: "/" }]}
				mobile={{
					section: {
						label: "Ajustes",
						children: [{ label: "Perfil", href: "/perfil/", current: true }],
					},
				}}
			/>,
		);
		expect(screen.queryByText("Ajustes")).toBeNull();
		await userEvent.click(openButton());
		const panel = await screen.findByRole("dialog");
		expect(within(panel).getByRole("button", { name: "Ajustes" }).getAttribute("aria-expanded")).toBe(
			"true",
		);
		expect(
			within(panel)
				.getAllByRole("link")
				.map((a) => a.textContent),
		).toEqual(["Inicio", "Perfil"]);
	});

	it("without anything to show there is no menu button; with only the account there is", () => {
		const { rerender } = render(<HeaderNav brand={brand} items={[]} />);
		expect(screen.queryByRole("button", { name: "Abrir menú" })).toBeNull();
		rerender(<HeaderNav brand={brand} items={[]} account={account} />);
		expect(openButton()).toBeTruthy();
	});

	it("elegir un enlace del panel lo cierra", async () => {
		renderMobile();
		await userEvent.click(openButton());
		const panel = await screen.findByRole("dialog");
		await userEvent.click(within(panel).getByRole("link", { name: "Inicio" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	});

	it("axe en claro y oscuro, con el menú cerrado", async () => {
		await expectAccessibleInThemes(
			<HeaderNav
				variant="dual-tier"
				brand={brand}
				items={ITEMS}
				search={<input aria-label="Buscar" />}
				actions={actions}
				account={account}
			/>,
		);
	});
});

describe("HeaderNav underline y mobileBar", () => {
	it("underline: una fila con la sección actual subrayada, sin segunda navegación", () => {
		render(<HeaderNav variant="underline" brand={brand} items={ITEMS} />);
		expect(screen.queryByRole("navigation", { name: "Subsecciones" })).toBeNull();
		const nav = screen.getByRole("navigation", { name: "Principal" });
		const links = within(nav).getAllByRole("link");
		expect(links.map((a) => a.getAttribute("aria-current"))).toEqual([null, "page", null]);
		expect(links[1]?.className).toContain(
			"aria-[current=page]:shadow-[inset_0_-2px_0_var(--fg-brand-primary_alt)]",
		);
		expect(links[1]?.className).not.toContain("bg-primary_hover");
	});

	it("mobileBar sustituye al botón de menú y al panel integrados", async () => {
		render(<HeaderNav brand={brand} items={ITEMS} mobileBar={<button type="button">Mi menú</button>} />);
		expect(screen.getByRole("button", { name: "Mi menú" })).toBeTruthy();
		expect(screen.queryByRole("button", { name: "Abrir menú" })).toBeNull();
		await userEvent.click(screen.getByRole("button", { name: "Mi menú" }));
		expect(screen.queryByRole("dialog")).toBeNull();
	});

	it("sin las props nuevas el HTML no cambia: los tipos de siempre no llevan el subrayado ni la barra móvil", () => {
		for (const type of ["simple", "dual-tier", "tabs", "centered"] as const) {
			const html = renderToString(<HeaderNav variant={type} brand={brand} items={ITEMS} />);
			expect(html).not.toContain('inset_0_-2px_0_var(--fg-brand-primary_alt)]"' + "h-16");
			expect(html).toContain("Abrir menú");
		}
	});

	it("axe en claro y oscuro con underline", async () => {
		await expectAccessibleInThemes(
			<HeaderNav variant="underline" brand={brand} items={ITEMS} actions={actions} account={account} />,
		);
	});
});
