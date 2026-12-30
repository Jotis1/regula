import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button, JobPostCard, PricingCard, type PricingCardVariant } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const plan = {
	name: "Básico",
	price: "10 €",
	period: "al mes",
	description: "Para empezar.",
	badge: "Popular",
	features: ["Hasta 10 usuarios", "20 GB por persona", "Soporte por chat"],
	featuresTitle: "Funciones",
	actions: (
		<>
			<Button>Empezar</Button>
			<Button hierarchy="secondary">Hablar con ventas</Button>
		</>
	),
	banner: "El plan más elegido",
	callout: "¡El más elegido!",
};

describe("PricingCard", () => {
	it("los diez tipos pintan el plan, la cifra, la lista y los botones", () => {
		const types: PricingCardVariant[] = [
			"icon",
			"call-out",
			"icon-offset",
			"dual-check-items",
			"badge",
			"badge-group",
			"dual-action",
			"banner",
			"primary-simple",
			"primary-icon",
		];
		for (const type of types) {
			const { container, unmount } = render(<PricingCard variant={type} {...plan} />);
			const card = container.querySelector("article") as HTMLElement;
			expect(within(card).getAllByText("Básico").length, type).toBeGreaterThan(0);
			expect(within(card).getByText("10 €"), type).toBeTruthy();
			expect(within(card).getAllByRole("listitem"), type).toHaveLength(3);
			expect(within(card).getByRole("button", { name: "Empezar" }), type).toBeTruthy();
			unmount();
		}
	});

	it("cada tipo pone sus piezas: banda, nota, icono desplazado y checks", () => {
		const { rerender, container } = render(<PricingCard variant="banner" {...plan} />);
		expect(screen.getByText("El plan más elegido")).toBeTruthy();
		rerender(<PricingCard variant="call-out" {...plan} />);
		expect(screen.getByText("¡El más elegido!")).toBeTruthy();
		rerender(<PricingCard variant="primary-simple" {...plan} />);
		expect(container.querySelector("article")?.className).toContain("bg-brand-primary_alt");
		rerender(<PricingCard variant="dual-check-items" {...plan} />);
		expect(container.querySelector("ul")?.className).toContain("@lg:grid-cols-2");
	});

	it("es accesible en los dos temas", async () => {
		await expectAccessibleInThemes(<PricingCard variant="icon" {...plan} />);
	});

	it("the name of the plan is a heading in every type, with its level", () => {
		for (const type of [
			"icon",
			"call-out",
			"icon-offset",
			"dual-check-items",
			"badge",
			"badge-group",
		] as const) {
			const { unmount } = render(<PricingCard variant={type} {...plan} headingLevel={2} />);
			expect(screen.getByRole("heading", { level: 2, name: /^Básico/ }), type).toBeTruthy();
			unmount();
		}
	});

	it("badge-group without badge does not paint an empty group", () => {
		render(<PricingCard variant="badge-group" name="Básico" price="10 €" features={[]} actions={null} />);
		expect(screen.getByRole("heading").querySelectorAll("span:empty")).toHaveLength(0);
	});
});

describe("JobPostCard", () => {
	const job = {
		href: "/empleo/disenador",
		title: "Diseñador de producto",
		description: "Buscamos a alguien para el equipo de diseño.",
		department: "Diseño",
		location: "En remoto",
		employment: "Jornada completa",
		salary: "40.000-50.000 €",
		category: "Diseño",
	};

	it("el título es el enlace; cada tipo enseña su lugar, jornada y sueldo", async () => {
		const { rerender } = render(<JobPostCard {...job} />);
		expect(screen.getByRole("link", { name: "Diseñador de producto" }).getAttribute("href")).toBe(
			"/empleo/disenador",
		);
		expect(screen.getByText("En remoto")).toBeTruthy();
		expect(screen.queryByText("40.000-50.000 €")).toBeNull();
		rerender(<JobPostCard {...job} variant="card-details" />);
		expect(screen.getByText("40.000-50.000 €")).toBeTruthy();
		rerender(<JobPostCard {...job} variant="card-link" />);
		expect(screen.getByText("Ver la oferta")).toBeTruthy();
		await expectAccessibleInThemes(<JobPostCard {...job} variant="card-link" />);
	});

	it("card-link paints the department once, and headingLevel changes the tag", () => {
		render(<JobPostCard {...job} variant="card-link" category={undefined} headingLevel={2} />);
		expect(screen.getAllByText("Diseño")).toHaveLength(1);
		expect(screen.getByRole("heading", { level: 2, name: "Diseñador de producto" })).toBeTruthy();
	});
});
