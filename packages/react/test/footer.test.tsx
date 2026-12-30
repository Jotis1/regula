import { render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Footer, type FooterColumn, type FooterVariant } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const columns: FooterColumn[] = [
	{
		title: "Producto",
		links: [
			{ label: "Informes", href: "/informes" },
			{ label: "Precios", href: "/precios" },
		],
	},
	{ title: "Empresa", links: [{ label: "Quiénes somos", href: "/nosotros" }] },
	{ title: "Legal", links: [{ label: "Privacidad", href: "/privacidad" }] },
];
const base = {
	brand: <a href="/">Regula</a>,
	description: "Tu dinero, claro.",
	columns,
	links: [{ label: "Precios", href: "/precios" }],
	cta: {
		title: "Empieza hoy",
		description: "Gratis durante 30 días.",
		actions: <a href="/registro">Crear cuenta</a>,
	},
	aside: <p>Descarga la app</p>,
	copyright: "© 2027 Regula",
	legal: [{ label: "Términos", href: "/terminos" }],
	social: <a href="https://x.com/regula">X</a>,
};

describe("Footer", () => {
	it("todos los tipos pintan un footer con su copyright", () => {
		const types: FooterVariant[] = [
			"columns",
			"columns-social",
			"columns-app",
			"columns-newsletter",
			"newsletter-top",
			"links-app",
			"links-newsletter",
			"cta-centered-columns",
			"cta-split",
			"cta-centered-links",
			"cta-band",
			"cta-centered",
			"columns-tagline",
			"centered",
			"centered-newsletter",
			"compact-links",
			"compact",
			"compact-social",
			"compact-app",
		];
		for (const type of types) {
			const { container, unmount } = render(<Footer variant={type} {...base} />);
			const footer = container.querySelector("footer") as HTMLElement;
			expect(footer, type).toBeTruthy();
			expect(within(footer).getByText("© 2027 Regula"), type).toBeTruthy();
			unmount();
		}
	});

	it("cada tipo pone sus piezas: columnas, llamada, bloque de la derecha y pie", () => {
		const { rerender } = render(<Footer variant="columns" {...base} />);
		expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
			"Producto",
			"Empresa",
			"Legal",
		]);
		expect(screen.queryByText("Descarga la app")).toBeNull();
		rerender(<Footer variant="columns-app" {...base} />);
		expect(screen.getByText("Descarga la app")).toBeTruthy();
		// Columnas con título oscuro y enlaces de marca
		expect(screen.getByRole("link", { name: "Informes" }).className).toContain("text-brand-secondary");
		rerender(<Footer variant="cta-centered-columns" {...base} />);
		expect(screen.getByRole("heading", { name: "Empieza hoy" })).toBeTruthy();
		rerender(<Footer variant="columns-newsletter" {...base} />);
		expect(screen.getByRole("link", { name: "Términos" })).toBeTruthy();
		rerender(<Footer variant="centered" {...base} />);
		expect(screen.queryByRole("heading", { name: "Producto" })).toBeNull();
		expect(screen.getByRole("link", { name: "Precios" })).toBeTruthy();
	});

	it("tema de marca y columnas que se apilan de dos en dos en estrecho", async () => {
		const ui = <Footer variant="columns-social" theme="brand" {...base} />;
		const { container } = render(ui);
		expect(container.querySelector("footer")?.className).toContain("bg-brand-section");
		expect(screen.getByRole("link", { name: "Informes" }).className).toContain("text-secondary_on-brand");
		const grid = screen.getByRole("heading", { name: "Producto" }).closest("div")
			?.parentElement as HTMLElement;
		expect(grid.className).toContain("@max-3xl:grid-cols-2");
		await expectAccessibleInThemes(ui);
	});

	it("a link with onClick is a button", async () => {
		const onClick = vi.fn();
		const cookies = { label: "Cookies", onClick };
		render(
			<Footer
				variant="columns-newsletter"
				{...base}
				columns={[{ title: "Legal", links: [cookies] }]}
				legal={[cookies]}
			/>,
		);
		for (const button of screen.getAllByRole("button", { name: "Cookies" }))
			await userEvent.click(button);
		expect(onClick).toHaveBeenCalledTimes(2);
	});

	it("cta-centered shows the brand also without its call", () => {
		render(<Footer variant="cta-centered" {...base} cta={undefined} />);
		expect(screen.getAllByText("Regula")).toHaveLength(1);
	});
});
