import { render, screen } from "@testing-library/react";
import { File04 } from "@untitledui/icons";
import { describe, expect, it } from "vitest";
import { FileAttachment } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

describe("FileAttachment", () => {
	it("con href, el nombre y el detalle son un solo enlace", () => {
		render(<FileAttachment name="informe.pdf" detail="1,2 MB" href="/informe.pdf" />);
		const link = screen.getByRole("link", { name: /informe\.pdf/ });
		expect(link.getAttribute("href")).toBe("/informe.pdf");
		expect(link.textContent).toContain("1,2 MB");
	});

	it("sin href no hay enlace, y sin detail no queda su hueco", () => {
		const { container } = render(<FileAttachment name="informe.pdf" />);
		expect(screen.queryByRole("link")).toBeNull();
		expect(container.textContent).toBe("informe.pdf");
	});

	it("lleva un documento por defecto, y el icono propio lo sustituye", () => {
		const { container, rerender } = render(<FileAttachment name="informe.pdf" />);
		expect(container.querySelector("svg")).not.toBeNull();
		rerender(<FileAttachment name="informe.pdf" icon={<img alt="" src="/pdf.svg" />} />);
		expect(container.querySelector("svg")).toBeNull();
		expect(container.querySelector("img")).not.toBeNull();
	});

	it("axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<div>
				<FileAttachment name="informe.pdf" detail="1,2 MB" href="/informe.pdf" />
				<FileAttachment icon={<File04 />} name="acta.pdf" />
			</div>,
		);
	});
});
