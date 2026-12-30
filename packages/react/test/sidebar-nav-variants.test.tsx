import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import {
	BarChart01,
	Bell01,
	CurrencyEuro,
	Eye,
	HomeLine,
	Settings02,
	Star01,
	Users01,
} from "@untitledui/icons";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { SidebarCards, SidebarNav, type SidebarNavItem } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const BEFORE: { full: string; bare: string } = JSON.parse(
	readFileSync(join(import.meta.dirname, "fixtures/sidebar-nav-before.json"), "utf8"),
);

const dashboardChildren = [
	{ icon: Eye, label: "Resumen", href: "/panel/" },
	{ icon: Bell01, label: "Avisos", href: "/panel/avisos/", badge: 10 },
	{ icon: Star01, label: "Guardados", href: "/panel/guardados/" },
];

// React hands out ids by render order and this component asks for two more than before: not part of the HTML compared
const normalizeIds = (html: string) => html.replace(/_R_[a-z0-9]+_/g, "_R_");

const items: SidebarNavItem[] = [
	{ icon: HomeLine, label: "Inicio", href: "/" },
	{ icon: BarChart01, label: "Panel", children: dashboardChildren },
	{ icon: Users01, label: "Equipo", href: "/equipo/", badge: 8 },
];

describe("SidebarNav: el de siempre", () => {
	const base = [
		{ icon: HomeLine, label: "Inicio", href: "/", current: true },
		{ icon: BarChart01, label: "Panel", href: "/panel/", badge: 3 },
		{ icon: CurrencyEuro, label: "Pecunia" },
	];

	it("sin las props nuevas el HTML es el de antes", () => {
		const full = renderToStaticMarkup(
			<SidebarNav
				brand="jotis.me"
				search
				items={base}
				footerItems={[{ icon: Settings02, label: "Ajustes", href: "/ajustes/" }]}
				user={{ initials: "AD", name: "Administrador", supporting: "admin@jotis.me" }}
				onLogout={() => {}}
			/>,
		);
		expect(normalizeIds(full)).toMatchBefore(normalizeIds(BEFORE.full));
		expect(normalizeIds(renderToStaticMarkup(<SidebarNav items={base} />))).toMatchBefore(
			normalizeIds(BEFORE.bare),
		);
	});
});

describe("SidebarNav: submenús desplegables", () => {
	it("un elemento con hijos es un botón que se abre con el teclado y avisa de su estado", async () => {
		render(<SidebarNav items={items} />);
		const toggle = screen.getByRole("button", { name: "Panel" });
		expect(toggle.getAttribute("aria-expanded")).toBe("false");
		// Closed, the children are not in the accessibility tree
		expect(screen.queryByRole("link", { name: "Resumen" })).toBeNull();
		await userEvent.tab(); // Home
		await userEvent.tab();
		expect(document.activeElement).toBe(toggle);
		await userEvent.keyboard("{Enter}");
		expect(toggle.getAttribute("aria-expanded")).toBe("true");
		expect(screen.getByRole("link", { name: "Resumen" }).getAttribute("href")).toBe("/panel/");
		expect(screen.getByRole("link", { name: /Avisos/ }).textContent).toBe("Avisos10");
		await userEvent.keyboard(" ");
		expect(toggle.getAttribute("aria-expanded")).toBe("false");
		expect(screen.queryByRole("link", { name: "Resumen" })).toBeNull();
	});

	it("empieza abierto si un hijo es la página actual o con defaultOpen, y cerrado si no", () => {
		render(
			<SidebarNav
				items={[
					{ label: "Cerrado", children: [{ label: "Uno", href: "/uno/" }] },
					{ label: "Actual", children: [{ label: "Dos", href: "/dos/", current: true }] },
					{ label: "Forzado", defaultOpen: true, children: [{ label: "Tres", href: "/tres/" }] },
				]}
			/>,
		);
		const open = (name: string) => screen.getByRole("button", { name }).getAttribute("aria-expanded");
		expect(open("Cerrado")).toBe("false");
		expect(open("Actual")).toBe("true");
		expect(open("Forzado")).toBe("true");
	});

	it("se pinta en servidor con el submenú oculto y sin enlaces falsos", () => {
		const html = renderToStaticMarkup(<SidebarNav items={items} />);
		expect(html).toContain('aria-expanded="false"');
		expect(html).toContain("hidden");
		expect(html).not.toContain('href="#"');
	});
});

describe("SidebarNav: dos niveles y estrecho", () => {
	it("el icono mide 20 px junto a un nombre y 24 px cuando va solo (ICN-002)", () => {
		const size = (type?: "slim") => {
			const { container, unmount } = render(
				<SidebarNav variant={type} items={[items[0] as SidebarNavItem]} />,
			);
			const width = container.querySelector("li svg")?.getAttribute("width");
			unmount();
			return width;
		};
		expect(size()).toBe("20");
		expect(size("slim")).toBe("24");
	});

	it("dos niveles: el elemento elegido enseña su submenú en un segundo panel", async () => {
		render(<SidebarNav variant="dual-tier" items={items} />);
		const panel = document.querySelector('[role="group"]') as HTMLElement;
		expect(panel.hidden).toBe(true); // none chosen
		const parent = screen.getByRole("button", { name: "Panel" });
		expect(parent.getAttribute("aria-controls")).toBe(panel.id);
		await userEvent.click(parent);
		expect(parent.getAttribute("aria-expanded")).toBe("true");
		expect(panel.hidden).toBe(false);
		expect(panel.getAttribute("aria-label")).toBe("Panel");
		expect(within(panel).getByRole("link", { name: "Resumen" })).toBeTruthy();
		await userEvent.click(parent);
		expect(panel.hidden).toBe(true);
	});

	it("dos niveles: empieza con el elemento de la página actual elegido", () => {
		const withActive = [
			items[0],
			{
				...items[1],
				children: [{ ...dashboardChildren[0], current: true }, ...dashboardChildren.slice(1)],
			},
		] as SidebarNavItem[];
		render(<SidebarNav variant="dual-tier" items={withActive} />);
		expect(screen.getByRole("button", { name: "Panel" }).getAttribute("aria-expanded")).toBe("true");
	});

	it("estrecho: solo iconos, cada uno con su nombre en un tooltip", async () => {
		render(<SidebarNav variant="slim" brand="jotis.me" mark="j" items={items} />);
		const home = screen.getByRole("link", { name: "Inicio" });
		expect(home.textContent).toBe("Inicio"); // the name is text for screen readers, it is not seen
		expect(home.querySelector(".sr-only")).toBeTruthy();
		expect(home.className).toContain("size-10");
		await userEvent.tab();
		expect(document.activeElement).toBe(home);
		const tip = await screen.findByRole("tooltip");
		expect(tip.textContent).toBe("Inicio");
		expect(screen.getByRole("link", { name: "Equipo" })).toBeTruthy();
		// The compact mark, not the whole name
		expect(screen.queryByText("jotis.me")).toBeNull();
		expect(screen.getByText("j")).toBeTruthy();
	});

	it("estrecho: el submenú se abre en un segundo panel con su título, con el teclado", async () => {
		const closedItems = items.map((item) => ({ ...item, defaultOpen: false }));
		render(<SidebarNav variant="slim" items={closedItems} />);
		const parent = screen.getByRole("button", { name: "Panel" });
		expect(parent.getAttribute("aria-expanded")).toBe("false");
		expect(document.querySelector('[role="group"]')?.hasAttribute("hidden")).toBe(true);
		parent.focus();
		await userEvent.keyboard("{Enter}");
		const panel = document.querySelector('[role="group"]') as HTMLElement;
		expect(panel.hidden).toBe(false);
		expect(within(panel).getByRole("heading", { name: "Panel" })).toBeTruthy();
		expect(within(panel).getAllByRole("link")).toHaveLength(3);
		// Escape does not exist here: it is closed by pressing again
		await userEvent.keyboard("{Enter}");
		expect(panel.hidden).toBe(true);
	});

	it("estrecho: el estado del usuario se lee tal como es", () => {
		const { rerender, container } = render(
			<SidebarNav variant="slim" items={items} user={{ initials: "OR", name: "Olivia Rhye" }} />,
		);
		expect(container.innerHTML).toContain("En línea");
		rerender(
			<SidebarNav
				variant="slim"
				items={items}
				user={{ initials: "OR", name: "Olivia Rhye", status: "offline" }}
			/>,
		);
		expect(container.innerHTML).toContain("Desconectado");
		expect(container.innerHTML).not.toContain("En línea");
	});

	it("estrecho: la ficha del usuario es el avatar con el nombre para lectores y cerrar sesión", async () => {
		const onLogout = vi.fn();
		render(
			<SidebarNav
				variant="slim"
				items={items}
				user={{ initials: "OR", name: "Olivia Rhye", supporting: "olivia@jotis.me" }}
				onLogout={onLogout}
			/>,
		);
		expect(screen.getByText("Olivia Rhye").className).toContain("sr-only");
		expect(screen.queryByText("olivia@jotis.me")).toBeNull();
		await userEvent.click(screen.getByRole("button", { name: "Cerrar sesión" }));
		expect(onLogout).toHaveBeenCalledOnce();
	});
});

describe("SidebarNav: secciones", () => {
	const sections = [
		{
			title: "General",
			items: [{ icon: HomeLine, label: "Panel", href: "/", current: true }],
		},
		{
			title: "Equipos",
			items: [
				{ label: "Catálogo", shortcut: "⌘1", trailing: <span aria-hidden>›</span>, href: "/c/" },
				{ label: "Carpetas", children: [{ label: "Recientes", href: "/r/", badge: 8 }] },
			],
		},
	];

	it("cada grupo con subtítulo es una lista con nombre", () => {
		render(<SidebarNav variant="sections-subheadings" brand="jotis.me" search sections={sections} />);
		expect(screen.getByRole("heading", { name: "General" })).toBeTruthy();
		expect(screen.getByRole("list", { name: "Equipos" })).toBeTruthy();
		// The magnifying glass replaces the search field
		expect(screen.queryByRole("textbox")).toBeNull();
		expect(screen.getByRole("button", { name: "Buscar" })).toBeTruthy();
		expect(screen.getByRole("link", { name: /Catálogo/ }).textContent).toBe("Catálogo⌘1›");
	});

	it("con divisores, una raya entre grupos y los hijos se despliegan", async () => {
		const { container } = render(<SidebarNav variant="sections-dividers" sections={sections} />);
		expect(container.querySelector("nav > div > div")?.className).toContain("[&>*+*]:border-t");
		await userEvent.click(screen.getByRole("button", { name: "Carpetas" }));
		expect(screen.getByRole("link", { name: /Recientes/ })).toBeTruthy();
	});
});

describe("SidebarNav: tarjetas destacadas y cuenta", () => {
	it("la tarjeta de progreso se anuncia como barra y la X avisa", async () => {
		const onClose = vi.fn();
		render(
			<SidebarNav
				items={items}
				featured={
					<SidebarCards.Progress
						title="Espacio usado"
						description="Has usado el 80 %."
						value={80}
						onClose={onClose}
						actions={<button type="button">Descartar</button>}
					/>
				}
			/>,
		);
		const bar = screen.getByRole("progressbar", { name: "Espacio usado" });
		expect(bar.getAttribute("aria-valuenow")).toBe("80");
		await userEvent.click(screen.getByRole("button", { name: "Cerrar aviso" }));
		expect(onClose).toHaveBeenCalledOnce();
	});

	it("con anillo, el progreso va arriba; el aviso admite cualquier contenido", () => {
		render(
			<>
				<SidebarCards.Progress title="Espacio" value={40} variant="circle" />
				<SidebarCards.Notice
					outline
					title="Cookies"
					description="Usamos cookies."
					actions={<a href="/c">Aceptar</a>}
				>
					<p>Contenido libre</p>
				</SidebarCards.Notice>
			</>,
		);
		expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("40");
		expect(screen.getByText("Contenido libre")).toBeTruthy();
		expect(screen.getByRole("link", { name: "Aceptar" })).toBeTruthy();
	});

	it("mejora de plan: etiqueta, texto y botón principal", async () => {
		const onCta = vi.fn();
		render(
			<SidebarCards.Upgrade
				title="Pasa a PRO"
				badge="20% OFF"
				description="Más integraciones."
				cta="Mejorar ahora"
				onCta={onCta}
			/>,
		);
		expect(screen.getByText("20% OFF")).toBeTruthy();
		await userEvent.click(screen.getByRole("button", { name: "Mejorar ahora" }));
		expect(onCta).toHaveBeenCalledOnce();
	});

	it("la cuenta es la tarjeta del Dropdown: muestra la elegida, cambia de cuenta y avisa", async () => {
		const onAccountChange = vi.fn();
		render(
			<SidebarNav
				items={items}
				account={{
					items: [{ label: "Ver perfil", shortcut: "⌘P" }],
					accounts: [
						{ value: "olivia", name: "Olivia Rhye", email: "olivia@jotis.me", initials: "OR" },
						{ value: "sienna", name: "Sienna Hewitt", email: "sienna@jotis.me", initials: "SH" },
					],
					onAccountChange,
				}}
			/>,
		);
		const trigger = screen.getByRole("button", { name: /Olivia Rhye/ });
		expect(trigger.textContent).toContain("olivia@jotis.me");
		await userEvent.click(trigger);
		expect(screen.getByRole("menuitem", { name: /Ver perfil/ })).toBeTruthy();
		await userEvent.click(screen.getByRole("menuitemradio", { name: /Sienna Hewitt/ }));
		expect(onAccountChange).toHaveBeenCalledWith("sienna");
	});
});

describe("SidebarNav: diseño adaptable", () => {
	it("con responsive, una barra con el botón de menú abre el menú a pantalla completa", async () => {
		const { container } = render(<SidebarNav responsive brand="jotis.me" items={items} />);
		const wide = container.querySelector("nav > .hidden");
		expect(wide?.className).toContain("lg:flex"); // the side one, only from `lg`
		const button = screen.getByRole("button", { name: "Abrir menú" });
		expect(button.getAttribute("aria-expanded")).toBe("false");
		await userEvent.click(button);
		const menu = await screen.findByRole("dialog", { name: "Principal" });
		expect(within(menu).getByText("jotis.me")).toBeTruthy();
		await userEvent.click(within(menu).getByRole("button", { name: "Cerrar menú" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
		await waitFor(() => expect(document.activeElement).toBe(button));
	});

	it("the menu is the same list in the five types, and has no repeated ids", async () => {
		for (const type of [
			"simple",
			"dual-tier",
			"slim",
			"sections-dividers",
			"sections-subheadings",
		] as const) {
			const { unmount } = render(
				<SidebarNav
					responsive
					variant={type}
					brand="jotis.me"
					items={items}
					sections={[{ title: "Uno", items }]}
				/>,
			);
			await userEvent.click(screen.getByRole("button", { name: "Abrir menú" }));
			const menu = await screen.findByRole("dialog");
			const parent = items.find((item) => item.children?.length);
			const row = within(menu).getByRole("button", { name: new RegExp(String(parent?.label)) });
			expect(row.hasAttribute("aria-expanded"), type).toBe(true);
			expect(within(menu).queryByRole("group"), type).toBeNull();
			const ids = [...document.querySelectorAll("[id]")].map((el) => el.id);
			expect(new Set(ids).size, type).toBe(ids.length);
			unmount();
		}
	});

	it("defaultMenuOpen: the menu is open in its place, without a dialog", async () => {
		render(<SidebarNav responsive defaultMenuOpen brand="jotis.me" items={items} />);
		expect(screen.queryByRole("dialog")).toBeNull();
		await userEvent.click(screen.getByRole("button", { name: "Cerrar menú" }));
		expect(screen.getByRole("button", { name: "Abrir menú" })).toBeTruthy();
	});

	it("what was typed in the search field is there when the menu opens again", async () => {
		const typed: string[] = [];
		render(<SidebarNav responsive search onSearchChange={(text) => typed.push(text)} items={items} />);
		const open = () => userEvent.click(screen.getByRole("button", { name: "Abrir menú" }));
		await open();
		await userEvent.type(within(await screen.findByRole("dialog")).getByLabelText("Buscar"), "a");
		await userEvent.keyboard("{Escape}");
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
		await open();
		const again = within(await screen.findByRole("dialog")).getByLabelText<HTMLInputElement>("Buscar");
		expect([again.value, typed]).toEqual(["a", ["a"]]);
	});

	it("sin responsive no hay barra ni botón de menú", () => {
		render(<SidebarNav brand="jotis.me" items={items} />);
		expect(screen.queryByRole("button", { name: "Abrir menú" })).toBeNull();
	});
});

describe("SidebarNav: accesibilidad", () => {
	const featured = (
		<SidebarCards.Progress
			title="Espacio usado"
			description="Has usado el 80 %."
			value={80}
			onClose={() => {}}
		/>
	);
	const account = {
		items: [{ label: "Ver perfil" }],
		accounts: [{ value: "o", name: "Olivia Rhye", email: "olivia@jotis.me", initials: "OR" }],
	};

	it("axe en claro y oscuro: simple con submenú, tarjeta y cuenta", async () => {
		await expectAccessibleInThemes(
			<SidebarNav brand="jotis.me" search items={items} featured={featured} account={account} />,
		);
	});

	it("axe en claro y oscuro: dos niveles, estrecho y secciones", async () => {
		await expectAccessibleInThemes(<SidebarNav variant="dual-tier" brand="jotis.me" items={items} />);
		await expectAccessibleInThemes(<SidebarNav variant="slim" mark="j" brand="jotis.me" items={items} />);
		await expectAccessibleInThemes(
			<SidebarNav
				variant="sections-subheadings"
				brand="jotis.me"
				search
				sections={[{ title: "General", items: [{ label: "Panel", href: "/" }] }]}
			/>,
		);
	});
});

describe("SidebarNav: marca y cuenta según el tipo", () => {
	const account = {
		items: [{ label: "Ver perfil" }],
		accounts: [{ value: "o", name: "Olivia Rhye", email: "olivia@jotis.me", initials: "OR" }],
	};

	it("estrecho: la cuenta es solo el avatar, sin la tarjeta que no cabe en la columna", async () => {
		render(<SidebarNav variant="slim" items={items} account={account} />);
		expect(screen.queryByText("olivia@jotis.me")).toBeNull();
		const trigger = screen.getByRole("button", { name: /Principal/ });
		expect(trigger.className).toContain("rounded-full");
		await userEvent.click(trigger);
		expect(screen.getByRole("menuitemradio", { name: /Olivia Rhye/ })).toBeTruthy();
	});

	it("con subtítulos y lupa, la marca (logo y nombre) va junta y la lupa a la derecha", () => {
		render(
			<SidebarNav
				variant="sections-subheadings"
				search
				brand={
					<>
						<svg aria-hidden data-testid="logo" />
						Regula
					</>
				}
				sections={[{ title: "General", items: [{ label: "Panel", href: "/" }] }]}
			/>,
		);
		const group = screen.getByTestId("logo").parentElement as HTMLElement;
		expect(group.tagName).toBe("SPAN");
		expect(group.textContent).toBe("Regula");
		expect(group.nextElementSibling?.textContent).toContain("Buscar");
	});
});

describe("SidebarNav: disclosure", () => {
	const grouped: SidebarNavItem[] = [
		{ icon: HomeLine, label: "Inicio", href: "/" },
		{ icon: BarChart01, label: "Panel", badge: 2, children: dashboardChildren },
		{
			icon: Users01,
			label: "Equipo",
			children: [{ label: "Miembros", href: "/equipo/miembros/", current: true }],
		},
		{ icon: Star01, label: "Favoritos", defaultOpen: true, children: [{ label: "Uno", href: "/uno/" }] },
	];
	const parse = (html: string) => {
		const host = document.createElement("div");
		host.innerHTML = html;
		return host;
	};

	it("por defecto es script: botones con aria-expanded y ningún details", () => {
		const html = renderToStaticMarkup(<SidebarNav items={grouped} />);
		expect(html).not.toContain("<details");
		expect(html).toContain("aria-expanded");
		expect(normalizeIds(html)).toBe(
			normalizeIds(renderToStaticMarkup(<SidebarNav items={grouped} disclosure="script" />)),
		);
	});

	it.each(["simple", "sections-dividers", "sections-subheadings"] as const)(
		"con native en %s cada elemento con hijos es un details, abierto si lleva defaultOpen o contiene el activo",
		(type) => {
			const props =
				type === "simple" ? { items: grouped } : { sections: [{ title: "General", items: grouped }] };
			const host = parse(
				renderToStaticMarkup(<SidebarNav variant={type} disclosure="native" {...props} />),
			);
			const details = [...host.querySelectorAll("details")];
			expect(details).toHaveLength(3);
			expect(details.map((d) => d.querySelector("summary")?.textContent)).toEqual([
				"Panel2",
				"Equipo",
				"Favoritos",
			]);
			// Panel: closed; Equipo: contains the active one; Favoritos: defaultOpen
			expect(details.map((d) => d.hasAttribute("open"))).toEqual([false, true, true]);
			expect(details[1]?.querySelector("a[aria-current='page']")?.textContent).toBe("Miembros");
			// The browser announces the state of the summary: no aria-expanded or aria-controls
			expect(host.innerHTML).not.toContain("aria-expanded");
			expect(host.innerHTML).not.toContain("aria-controls");
			expect(host.querySelector("button")).toBeNull();
			// The chevron turns with details[open], and without motion if reducing it is requested
			const chevron = details[0]?.querySelector("summary svg:last-of-type");
			expect(chevron?.getAttribute("class")).toContain("group-open/disclosure:rotate-180");
			expect(chevron?.getAttribute("class")).toContain("motion-reduce:transition-none");
		},
	);

	it("con native se pinta en el servidor y los enlaces de un grupo cerrado siguen en el HTML", () => {
		const html = renderToStaticMarkup(<SidebarNav items={grouped} disclosure="native" />);
		expect(html).toContain('href="/panel/avisos/"');
	});

	it.each(["dual-tier", "slim"] as const)("en %s se ignora: el mismo HTML que con script", (type) => {
		const render = (disclosure: "script" | "native") =>
			normalizeIds(
				renderToStaticMarkup(<SidebarNav variant={type} items={grouped} disclosure={disclosure} />),
			);
		expect(render("native")).toBe(render("script"));
		expect(render("native")).not.toContain("<details");
	});
});

describe("SidebarNav: el buscador de la app", () => {
	it("onOpenSearch: un botón con su atajo, en vez del campo, en todos los tipos", async () => {
		for (const type of [
			"simple",
			"dual-tier",
			"sections-dividers",
			"sections-subheadings",
			"slim",
		] as const) {
			const onOpenSearch = vi.fn();
			const { unmount } = render(
				<SidebarNav
					variant={type}
					items={items}
					search
					onOpenSearch={onOpenSearch}
					searchShortcut="Ctrl K"
				/>,
			);
			expect(screen.queryByRole("searchbox"), type).toBeNull();
			const buttons = screen.getAllByRole("button", { name: "Buscar" });
			expect(buttons, type).toHaveLength(1);
			await userEvent.click(buttons[0] as HTMLElement);
			expect(onOpenSearch, type).toHaveBeenCalledOnce();
			expect(screen.queryByText("Ctrl K") === null, type).toBe(type === "slim");
			unmount();
		}
	});

	it("en el menú del móvil, el menú se cierra antes de abrir el buscador", async () => {
		const onOpenSearch = vi.fn(() =>
			expect(screen.getByRole("button", { name: "Abrir menú" }).getAttribute("aria-expanded")).toBe(
				"false",
			),
		);
		render(<SidebarNav responsive items={items} onOpenSearch={onOpenSearch} />);
		await userEvent.click(screen.getByRole("button", { name: "Abrir menú" }));
		const menu = await screen.findByRole("dialog");
		await userEvent.click(within(menu).getByRole("button", { name: "Buscar" }));
		expect(onOpenSearch).toHaveBeenCalledOnce();
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	});

	it("axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<SidebarNav items={items} onOpenSearch={() => {}} searchShortcut="Ctrl K" />,
		);
	});
});
