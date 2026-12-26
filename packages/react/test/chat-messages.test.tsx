// Types of message, emotes and 7TV in the chat (redesign-stream, D5 and D6)
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
	ChatBox,
	type ChatEmotes,
	type ChatMessage,
	StreamPinnedMessage,
	sevenTvEmotes,
} from "../src/index.js";
import set from "./fixtures/seven-tv-set.json" with { type: "json" };
import { expectAccessibleInThemes } from "./helpers.js";

const EMOTES: ChatEmotes = {
	gatoOk: { url: "/ok.webp", still: "/ok-still.webp", width: 64, height: 64 },
	gatoSusto: { url: "/susto.webp", width: 96, height: 64 },
	nieve: { url: "/nieve.webp", overlay: true },
};
const chat = (m: Partial<ChatMessage>, props = {}) =>
	render(<ChatBox messages={[{ user: "lucia", text: "Hola", ...m }]} emotes={EMOTES} {...props} />);
const text = () => screen.getByRole("log").textContent ?? "";

describe("Types of message", () => {
	it("says in words what a highlight, an announcement, a first message and an answer are", () => {
		const { rerender } = chat({ type: "highlight" });
		expect(text()).toBe("Destacado con puntoslucia:Hola");
		const again = (m: Partial<ChatMessage>) =>
			rerender(<ChatBox messages={[{ user: "lucia", text: "Hola", ...m }]} />);
		again({ type: "announcement" });
		expect(text()).toBe("Anunciolucia:Hola");
		again({ first: true });
		expect(text()).toBe("Primer mensaje en el canallucia:Hola");
		again({ replyTo: { user: "nacho", text: "¿Hay alguien?" } });
		expect(text()).toBe("Responde anacho: ¿Hay alguien?lucia:Hola");
	});

	it("shows what a Super Chat paid, in its currency", () => {
		chat({ type: "superChat", amount: 20, platform: "youtube" });
		expect(text().replace(/\s/g, " ")).toContain("lucia20,00 €Hola");
		expect(screen.getByRole("img", { name: "YouTube" })).toBeDefined();
	});

	it("takes the text of a deleted message out of the page, also when it is pinned", () => {
		const { container } = render(
			<>
				<ChatBox messages={[{ user: "spam", text: "secreto", type: "deleted" }]} />
				<StreamPinnedMessage message={{ user: "spam", text: "secreto", type: "deleted" }} />
			</>,
		);
		expect(container.innerHTML).not.toContain("secreto");
		expect(screen.getAllByText("Mensaje eliminado")).toHaveLength(2);
	});

	it("lets you change its texts with `labels`", () => {
		chat({ type: "deleted" }, { labels: { deleted: "Message deleted" } });
		expect(text()).toBe("Message deleted");
	});

	it("does not let you choose an event or a deleted message", () => {
		const messages: ChatMessage[] = [
			{ id: 1, user: "a", text: "Hola" },
			{ id: 2, user: "b", text: "lleva 14 meses por aquí", type: "event", event: "resub" },
			{ id: 3, user: "c", text: "spam", type: "deleted" },
			{ id: 4, user: "d", text: "Toma", type: "superChat", amount: 5 },
		];
		render(<ChatBox messages={messages} onSelect={vi.fn()} />);
		expect(screen.getAllByRole("button")).toHaveLength(2);
	});

	it("passes axe with every type", async () => {
		const messages: ChatMessage[] = (
			["message", "highlight", "announcement", "superChat", "event", "deleted"] as const
		).map((type, id) => ({
			id,
			user: "lucia",
			text: "Hola gatoOk",
			type,
			amount: 5,
			platform: "twitch",
		}));
		await expectAccessibleInThemes(<ChatBox messages={messages} emotes={EMOTES} />);
	});
});

describe("Emotes", () => {
	it("changes a whole word for its image, with its place kept and a still version", () => {
		chat({ text: "hola gatoOk" });
		const image = screen.getByRole("img", { name: "gatoOk" });
		expect(image.style.aspectRatio).toBe("1 / 1");
		const still = image.parentElement?.querySelector("source");
		expect(still?.getAttribute("srcset")).toBe("/ok-still.webp");
		expect(still?.getAttribute("media")).toBe("(prefers-reduced-motion: reduce)");
		expect(text()).toBe("lucia:hola ");
	});

	it("leaves as text part of a word and the names every object has", () => {
		chat({ text: "gatoOkey constructor __proto__ toString" });
		expect(screen.queryByRole("img")).toBeNull();
		expect(text()).toBe("lucia:gatoOkey constructor __proto__ toString");
	});

	it("puts an overlay on the emote before it, and alone when there is none", () => {
		chat({ text: "gatoSusto nieve nieve" });
		const cat = screen.getByRole("img", { name: "gatoSusto" }).closest("span");
		expect(cat?.querySelectorAll("img")).toHaveLength(3);
		chat({ text: "cae nieve" });
		expect(screen.getAllByRole("img", { name: "nieve" })).toHaveLength(3);
	});

	it("shows them bigger when there is nothing else, and never inside a link", () => {
		chat({ text: "gatoOk gatoOk" });
		for (const i of screen.getAllByRole("img"))
			expect(i.closest("span")?.className).toContain("h-[2.6em]");
		chat({ text: "https://jotis.me/gatoOk gatoSusto" });
		expect(screen.getByRole("img", { name: "gatoSusto" }).closest("span")?.className).toContain(
			"h-[1lh]",
		);
		expect(screen.getByText("https://jotis.me/gatoOk")).toBeDefined();
	});

	it("reads a message of 500 words against 1,000 emotes at once", () => {
		const many = Object.fromEntries(
			Array.from({ length: 1000 }, (_, i) => [`e${i}`, { url: `/${i}.webp` }]),
		);
		const words = Array.from({ length: 500 }, (_, i) => (i % 2 ? `e${i}` : "hola")).join(" ");
		const start = performance.now();
		render(<ChatBox messages={[{ user: "u", text: words }]} emotes={many} />);
		expect(performance.now() - start).toBeLessThan(1000);
		expect(document.querySelectorAll("img")).toHaveLength(250);
	});
});

describe("sevenTvEmotes", () => {
	it("reads a real set: address, still version, size and overlays", () => {
		const emotes = sevenTvEmotes(set);
		expect(Object.keys(emotes)).toEqual(set.emotes.map((e) => e.name));
		expect(emotes.SteerR).toEqual({
			url: "https://cdn.7tv.app/emote/01FHPDFPMG000DWASEV07BSCYM/2x.webp",
			still: "https://cdn.7tv.app/emote/01FHPDFPMG000DWASEV07BSCYM/2x_static.webp",
			width: 64,
			height: 64,
			overlay: true,
		});
		expect(emotes.EZ?.overlay).toBeUndefined();
	});

	it("skips what does not have the expected shape or is not https", () => {
		for (const odd of [null, undefined, "hola", 7, [], {}, { emotes: "x" }, { emotes: [null, 3, {}] }])
			expect(sevenTvEmotes(odd)).toEqual({});
		const files = [{ name: "2x.webp", format: "WEBP", width: "64", height: -1 }];
		const at = (name: string, url: string) => ({ name, data: { animated: true, host: { url, files } } });
		const emotes = sevenTvEmotes({
			emotes: [
				at("a", "javascript:alert(1)"),
				at("b", "http://x.test"),
				at("c", "https://x.test/e"),
				at("__proto__", "//x.test/e"),
			],
		});
		expect(Object.keys(emotes)).toEqual(["c", "__proto__"]);
		expect(emotes.c).toEqual({ url: "https://x.test/e/2x.webp" });
		expect(Object.getPrototypeOf(emotes)).toBe(Object.prototype);
	});
});
