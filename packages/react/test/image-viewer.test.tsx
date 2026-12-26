import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { ImageViewer, type ImageViewerProps } from "../src/index.js";
import { axeViolations } from "./helpers.js";

const IMAGES = [
	{ src: "/1.jpg", alt: "El puerto", caption: "Al amanecer" },
	{ src: "/2.jpg", alt: "La playa" },
	{ src: "/3.jpg", alt: "El faro" },
];
function Gallery(props: Partial<ImageViewerProps>) {
	const [open, setOpen] = useState(false);
	return (
		<>
			<button type="button" onClick={() => setOpen(true)}>
				Ver fotos
			</button>
			<ImageViewer images={IMAGES} {...props} open={open} onClose={() => setOpen(false)} />
		</>
	);
}
const show = async (props: Partial<ImageViewerProps> = {}) => {
	const user = userEvent.setup();
	render(<Gallery {...props} />);
	await user.click(screen.getByRole("button", { name: "Ver fotos" }));
	return user;
};

describe("ImageViewer", () => {
	it("goes from one to another with the arrows, says where it is and stops at the ends", async () => {
		const onIndexChange = vi.fn();
		const user = await show({ onIndexChange });
		expect(screen.getByRole("dialog", { name: "Visor de imágenes" })).toBeTruthy();
		expect(screen.getByText("Al amanecer")).toBeTruthy();
		await user.keyboard("{ArrowLeft}{ArrowRight}");
		expect(screen.getByRole("img", { name: "La playa" })).toBeTruthy();
		expect(screen.getByText("2 de 3").getAttribute("aria-live")).toBe("polite");
		await user.click(screen.getByRole("button", { name: "Imagen siguiente" }));
		await user.click(screen.getByRole("button", { name: "Imagen siguiente" }));
		expect(screen.getByText("3 de 3")).toBeTruthy();
		expect(onIndexChange.mock.calls).toEqual([[1], [2]]);
	});

	it("closes with Escape, gives the focus back and opens again on its first image", async () => {
		const user = await show({ defaultIndex: 1 });
		await user.keyboard("{ArrowRight}{Escape}");
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
		const opener = screen.getByRole("button", { name: "Ver fotos" });
		expect(document.activeElement).toBe(opener);
		await user.click(opener);
		expect(screen.getByText("2 de 3")).toBeTruthy();
	});

	it("with one image there are no arrows or counter; with none, it does not open", async () => {
		await show({ images: IMAGES.slice(0, 1) });
		expect(screen.queryByRole("button", { name: "Imagen siguiente" })).toBeNull();
		expect(screen.queryByText("1 de 1")).toBeNull();
		render(<ImageViewer open onClose={() => {}} images={[]} labels={{ viewer: "Vacío" }} />);
		expect(screen.queryByRole("dialog", { name: "Vacío" })).toBeNull();
	});

	it("tells that an image did not load, and the others can still be seen", async () => {
		const user = await show();
		fireEvent.error(screen.getByRole("img", { name: "El puerto" }));
		expect(screen.getByText("No se ha podido cargar la imagen")).toBeTruthy();
		expect(screen.getByText("El puerto")).toBeTruthy();
		await user.keyboard("{ArrowRight}");
		expect(screen.getByRole("img", { name: "La playa" })).toBeTruthy();
		expect(screen.queryByText("No se ha podido cargar la imagen")).toBeNull();
	});

	it("shows an image that had arrived before React did, with no load event", async () => {
		const complete = vi.spyOn(HTMLImageElement.prototype, "complete", "get").mockReturnValue(true);
		const width = vi.spyOn(HTMLImageElement.prototype, "naturalWidth", "get").mockReturnValue(1600);
		await show();
		expect(screen.queryByRole("status")).toBeNull();
		expect(screen.getByRole("img", { name: "El puerto" }).className).not.toMatch(/(^| )opacity-0/);
		complete.mockRestore();
		width.mockRestore();
	});

	it("is accessible", async () => {
		await show();
		expect(await axeViolations(screen.getByRole("dialog"))).toEqual([]);
	});
});
