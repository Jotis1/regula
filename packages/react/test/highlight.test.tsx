import { render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { expect, it } from "vitest";
import { Highlight } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

it("is a mark with only its words, and two handles nobody reads", async () => {
	const { light } = await expectAccessibleInThemes(
		<p>
			Un sistema para <Highlight className="italic">toda la suite</Highlight>
		</p>,
	);
	const mark = light.querySelector("mark") as HTMLElement;
	expect(light.textContent).toBe("Un sistema para toda la suite");
	expect(mark.className).toContain("italic");
	expect(mark.querySelectorAll(":scope > [aria-hidden=true]")).toHaveLength(2);
});

it("is marked unless told otherwise, and changes without animations in the browser", () => {
	const at = (active?: boolean) => <Highlight active={active}>hola</Highlight>;
	const { container, rerender } = render(at());
	const size = () => container.querySelector("mark")?.className.match(/bg-size-\[(\d+)%/)?.[1];
	expect(size()).toBe("100");
	rerender(at(false));
	expect(size()).toBe("0");
	rerender(at(true));
	expect(size()).toBe("100");
	expect(renderToString(at())).toContain("<mark");
});
