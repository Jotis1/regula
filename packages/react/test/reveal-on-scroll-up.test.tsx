import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { HeaderNav } from "../src/index.js";

const HEIGHT = 64;
const covers = () => document.documentElement.style.getPropertyValue("--header-nav-height");
const scrollTo = (y: number) => {
	vi.stubGlobal("scrollY", y);
	window.dispatchEvent(new Event("scroll"));
};

beforeEach(() => {
	vi.stubGlobal("matchMedia", () => ({ matches: false }));
	vi.stubGlobal("scrollY", 0);
	vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(HEIGHT);
	vi.spyOn(Element.prototype, "scrollHeight", "get").mockReturnValue(5000);
});
afterEach(() => {
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
});

const items = [{ label: "Inicio", href: "/" }];

it("without the prop, the header stays where it is", () => {
	render(<HeaderNav brand="Regula" items={items} />);
	scrollTo(500);
	scrollTo(400);
	expect(screen.getByRole("banner").getAttribute("style")).toBeNull();
	expect(covers()).toBe("");
});

it("comes back after 8 px up, leaves after 8 down and says how much it covers", () => {
	render(<HeaderNav brand="Regula" items={items} revealOnScrollUp />);
	const header = screen.getByRole("banner");
	scrollTo(500);
	expect(header.style.top).toBe("-64px");
	scrollTo(495);
	expect(covers()).toBe("");
	scrollTo(492);
	expect(header.style.top).toBe("0px");
	expect(covers()).toBe("64px");
	scrollTo(497);
	expect(covers()).toBe("64px");
	scrollTo(500);
	expect(covers()).toBe("");
});

it("does not take the bounce of Safari at the end for a change of direction", () => {
	render(<HeaderNav brand="Regula" items={items} revealOnScrollUp />);
	const end = 5000 - innerHeight;
	scrollTo(end);
	scrollTo(end + 60);
	scrollTo(end);
	expect(covers()).toBe("");
});

it("leaves nothing behind when it goes away", () => {
	const { rerender } = render(<HeaderNav brand="Regula" items={items} revealOnScrollUp />);
	scrollTo(500);
	scrollTo(400);
	expect(covers()).toBe("64px");
	rerender(<HeaderNav brand="Regula" items={items} />);
	expect(covers()).toBe("");
	expect(screen.getByRole("banner").style.position).toBe("");
	scrollTo(300);
	expect(covers()).toBe("");
});
