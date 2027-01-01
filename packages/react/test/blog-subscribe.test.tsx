import { act, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { BlogPostCard, type BlogPostCardMeta, SubscribeCard } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const post = {
	href: "/blog/50-30-20",
	title: "La regla del 50/30/20",
	description: "Reparte tu sueldo en tres partes.",
	image: <div />,
	category: "Ahorro",
	readTime: "8 min de lectura",
	author: { name: "Ana Martín", date: "20 ene 2027" },
	tags: [{ label: "Ahorro" }, { label: "Sueldo", color: "pink" as const }],
};

describe("BlogPostCard", () => {
	it("takes the width it is given, and the one of its `className` if it has one", () => {
		const { container, rerender } = render(<BlogPostCard title="Hola" href="/" />);
		expect(container.firstElementChild?.classList.contains("w-full")).toBe(true);
		rerender(<BlogPostCard title="Hola" href="/" className="w-80" />);
		expect(container.firstElementChild?.classList.contains("w-full")).toBe(false);
		expect(container.firstElementChild?.classList.contains("w-80")).toBe(true);
	});

	it("el título es el enlace y cada tipo pone su cabecera", () => {
		const metas = {
			category: "Ahorro",
			"read-time": "8 min de lectura",
			tags: "Sueldo",
			overlay: "Leer la entrada",
		};
		for (const variant of ["simple", "card"] as const)
			for (const [meta, shown] of Object.entries(metas)) {
				const type = `${variant} ${meta}`;
				const { unmount, container } = render(
					<BlogPostCard variant={variant} meta={meta as BlogPostCardMeta} {...post} />,
				);
				expect(
					screen.getByRole("link", { name: "La regla del 50/30/20" }).getAttribute("href"),
					type,
				).toBe("/blog/50-30-20");
				expect(screen.getByText(shown), type).toBeTruthy();
				expect((container.firstChild as HTMLElement).className.includes("rounded-2xl"), type).toBe(
					variant === "card",
				);
				unmount();
			}
	});

	it("horizontal pasa a fila solo en un contenedor ancho", async () => {
		const ui = <BlogPostCard {...post} orientation="horizontal" />;
		const { container } = render(ui);
		expect(container.querySelector(".\\@xl\\:flex-row")).toBeTruthy();
		await expectAccessibleInThemes(ui);
	});

	it("overlay without a photo keeps the author and the category", () => {
		for (const type of ["simple", "card"] as const) {
			const { unmount } = render(
				<BlogPostCard {...post} variant={type} meta="overlay" image={undefined} />,
			);
			expect(screen.getByText("Ana Martín"), type).toBeTruthy();
			expect(screen.getByText("Ahorro"), type).toBeTruthy();
			unmount();
		}
	});

	it("headingLevel changes the tag of the title", () => {
		render(<BlogPostCard {...post} headingLevel={2} />);
		expect(screen.getByRole("heading", { level: 2, name: post.title })).toBeTruthy();
	});
});

describe("SubscribeCard", () => {
	it("es un formulario: envía el correo", async () => {
		const onSubscribe = vi.fn();
		render(
			<SubscribeCard
				description="Una vez a la semana."
				privacy="Sin spam."
				onSubscribe={onSubscribe}
			/>,
		);
		expect(screen.getByRole("region", { name: "Boletín semanal" })).toBeTruthy();
		await userEvent.type(screen.getByRole("textbox", { name: "Tu correo" }), "ana@regula.app");
		await userEvent.click(screen.getByRole("button", { name: "Suscribirme" }));
		expect(onSubscribe).toHaveBeenCalledWith("ana@regula.app");
	});

	it("line lleva la raya de marca; los dos son accesibles", async () => {
		const ui = <SubscribeCard variant="line" privacy="Sin spam." />;
		const { container } = render(ui);
		expect((container.firstChild as HTMLElement).className).toContain("inset_0_4px_0");
		await expectAccessibleInThemes(ui);
	});

	it("a promise loads the button, does not send twice and says how it went", async () => {
		let end = { ok: () => {}, fail: () => {} };
		const onSubscribe = vi.fn(
			() =>
				new Promise<void>((ok, fail) => {
					end = { ok, fail: () => fail(new Error("500")) };
				}),
		);
		render(<SubscribeCard onSubscribe={onSubscribe} />);
		const field = screen.getByRole<HTMLInputElement>("textbox", { name: "Tu correo" });
		const button = screen.getByRole("button", { name: "Suscribirme" });
		await userEvent.type(field, "ana@regula.app{Enter}{Enter}");
		await userEvent.click(button);
		expect(button.getAttribute("aria-busy")).toBe("true");
		expect(onSubscribe).toHaveBeenCalledTimes(1);

		await act(async () => end.fail());
		expect(screen.getByRole("status").textContent).toBe("No se ha podido enviar. Prueba otra vez.");
		expect(field.value).toBe("ana@regula.app");

		await userEvent.type(field, "s");
		expect(screen.getByRole("status").textContent).toBe("");

		await userEvent.click(button);
		await act(async () => end.ok());
		expect(screen.getByRole("status").textContent).toBe("Gracias por suscribirte.");
		expect(field.value).toBe("");
		expect(button.getAttribute("aria-busy")).toBeNull();
	});

	it("own messages and fields; the name of the field is not its placeholder", async () => {
		render(
			<SubscribeCard
				placeholder="ana@regula.app"
				labels={{ success: "Hecho" }}
				onSubscribe={async () => {}}
			>
				<label>
					<input type="checkbox" required /> Acepto
				</label>
			</SubscribeCard>,
		);
		await userEvent.type(screen.getByRole("textbox", { name: "Tu correo" }), "ana@regula.app");
		await userEvent.click(screen.getByRole("checkbox", { name: "Acepto" }));
		await userEvent.click(screen.getByRole("button", { name: "Suscribirme" }));
		expect(await screen.findByText("Hecho")).toBeTruthy();
	});

	it("headingLevel changes the tag of the title", () => {
		render(<SubscribeCard headingLevel={2} />);
		expect(screen.getByRole("heading", { level: 2, name: "Boletín semanal" })).toBeTruthy();
	});
});
