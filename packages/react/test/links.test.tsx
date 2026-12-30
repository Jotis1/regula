import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import {
	BlogPostCard,
	Breadcrumbs,
	Button,
	Dropdown,
	Footer,
	HeaderNav,
	JobPostCard,
	type LinkComponent,
	RegulaLinks,
	SidebarNav,
	SkipLink,
	TeamMemberCard,
} from "../src/index.js";

const Own: LinkComponent = (props) => <a data-own="" {...props} />;
const SRC = join(import.meta.dirname, "..", "src");
// jsdom does not put the space between a text and an element out of the line
const inNewTab = (name: string) => new RegExp(`^${name}\\s?\\(se abre en otra pestaña\\)$`);
// The jump inside the page, what somebody writes or sends in a chat, and a file, which is not a page
const PLAIN = ["SkipLink.tsx", "Message.tsx", "FileAttachment.tsx", "link.tsx"];

it("no component writes an <a> by hand: it would not be the link of the framework", () => {
	const written = ["components", "internal"].flatMap((folder) =>
		readdirSync(join(SRC, folder))
			.filter((f) => f.endsWith(".tsx") && !PLAIN.includes(f))
			.filter((f) =>
				readFileSync(join(SRC, folder, f), "utf8")
					.split("\n")
					.some((line) => /<a[\s>]|<a$/.test(line) && !/^\s*(\/?\*|\/\/)/.test(line)),
			),
	);
	expect(written).toEqual([]);
});

it("every link is the chosen one, and without choosing it is an <a>", () => {
	const page = (
		<>
			<HeaderNav brand="Regula" items={[{ label: "Guía", href: "/guia" }]} />
			<SidebarNav brand="Regula" items={[{ label: "Panel", href: "/panel" }]} />
			<Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Aquí" }]} />
			<Button href="/gastos">Gastos</Button>
			<Footer variant="compact-links" links={[{ label: "Términos", href: "/terminos" }]} />
		</>
	);
	const { rerender } = render(<RegulaLinks link={Own}>{page}</RegulaLinks>);
	const links = () => screen.getAllByRole("link", { hidden: true });
	expect(links().length).toBeGreaterThan(4);
	for (const link of links()) expect(link.hasAttribute("data-own")).toBe(true);
	rerender(page);
	for (const link of links()) expect(link.hasAttribute("data-own")).toBe(false);
});

it("what does not go to another page stays an <a>", () => {
	const { container } = render(
		<RegulaLinks link={Own}>
			<SkipLink />
			<Button href="/informe.pdf" download>
				Informe
			</Button>
			<Button href="/gastos" disabled>
				Gastos
			</Button>
		</RegulaLinks>,
	);
	expect(container.querySelectorAll("a")).toHaveLength(3);
	expect(container.querySelector("[data-own]")).toBeNull();
});

it("a link to another tab says so, also with a name of its own", () => {
	render(
		<>
			<JobPostCard href="https://example.com" target="_blank" title="Diseño" />
			<BlogPostCard href="/blog" title="Aquí" />
			<TeamMemberCard name="Ana" role="Directora" href="https://example.com" target="_blank" />
			<Footer
				variant="compact-links"
				links={[{ label: "Estado", href: "https://example.com", target: "_blank" }]}
			/>
			<Button href="https://example.com" target="_blank" aria-label="Ver el código">
				Código
			</Button>
		</>,
	);
	for (const name of ["Diseño", "Ana", "Estado", "Ver el código"])
		expect(screen.getByRole("link", { name: inNewTab(name) }).getAttribute("target")).toBe("_blank");
	expect(screen.getByRole("link", { name: "Aquí" }).hasAttribute("target")).toBe(false);
});

it("an option of a menu goes through `navigate`, and one to another tab says so", async () => {
	const navigate = vi.fn();
	render(
		<RegulaLinks link={Own} navigate={navigate}>
			<Dropdown
				label="Ir a"
				items={[
					{ label: "Gastos", href: "/gastos" },
					{ label: "Ayuda", href: "https://example.com", target: "_blank" },
				]}
			/>
		</RegulaLinks>,
	);
	await userEvent.click(screen.getByRole("button", { name: "Ir a" }));
	expect(screen.getByRole("menuitem", { name: inNewTab("Ayuda") }).getAttribute("target")).toBe("_blank");
	await userEvent.click(screen.getByRole("menuitem", { name: "Gastos" }));
	expect(navigate).toHaveBeenCalledWith("/gastos", undefined);
});
