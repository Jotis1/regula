import { Resvg } from "@resvg/resvg-js";
import { render, screen } from "@testing-library/react";
import { Star01 } from "@untitledui/icons";
import jsQR from "jsqr";
import { describe, expect, it } from "vitest";
import { QRCode } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

const LINK = "https://regula.jotis.me/components/qr-code/?tema=directo&ñ=1";

/** Reads the painted code as a phone would, from its pixels. The icon goes on top, as a black square: the worst case. */
function read(root: HTMLElement): string | undefined {
	const svg = (root.querySelector("svg") as SVGElement).cloneNode(true) as SVGElement;
	svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
	const icon = root.querySelectorAll("svg")[1];
	if (icon) {
		const side = Number(svg.getAttribute("viewBox")?.split(" ")[2]);
		const w = (Number(icon.getAttribute("width")) / Number(svg.getAttribute("width"))) * side;
		const at = (side - w) / 2;
		svg.insertAdjacentHTML("beforeend", `<path d="M${at} ${at}h${w}v${w}h-${w}z"/>`);
	}
	const image = new Resvg(svg.outerHTML, { fitTo: { mode: "width", value: 480 } }).render();
	return jsQR.default(new Uint8ClampedArray(image.pixels), image.width, image.height)?.data;
}

describe("QRCode", () => {
	it("reads the same in both themes", async () => {
		const { light, dark } = await expectAccessibleInThemes(
			<QRCode value={LINK} label="QR de la ficha" />,
		);
		expect(read(light)).toBe(LINK);
		expect(read(dark)).toBe(LINK);
	});

	it.each(["a", LINK, LINK.repeat(6)])("reads with an icon in the center (%#)", (value) => {
		const { container } = render(<QRCode value={value} label="QR" icon={Star01} />);
		expect(read(container)).toBe(value);
	});

	it("tells that a text does not fit instead of breaking the page", () => {
		render(<QRCode value={"a".repeat(5000)} label="QR" />);
		expect(screen.getByText("El texto es demasiado largo para un código QR")).toBeTruthy();
		expect(screen.queryByRole("img")).toBeNull();
	});
});
