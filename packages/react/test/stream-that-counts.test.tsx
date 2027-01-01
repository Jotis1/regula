// Stream (stream-that-counts): the countdown follows the clock, and the data that is missing, repeated or odd holds.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
	ChatBadge,
	ChatBox,
	type ChatMessage,
	NowPlaying,
	StreamAlert,
	StreamCountdown,
	type StreamEventItem,
	StreamEvents,
	StreamGoal,
	StreamPinnedMessage,
	StreamPoll,
	StreamScene,
	StreamStatus,
} from "../src/index.js";

const text = (el: Element | null | undefined) => (el?.textContent ?? "").replace(/\s/g, " ");
const time = () => screen.getByRole("timer").firstElementChild?.textContent;

describe("StreamCountdown", () => {
	beforeEach(() => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-11-02T20:00:00Z"));
	});
	afterEach(() => vi.useRealTimers());
	const tick = (ms: number) => act(() => vi.advanceTimersByTime(ms));

	it("keeps going down in a page that is painted again all the time", () => {
		const at = () => <StreamCountdown target={new Date("2026-11-02T20:01:00Z")} />;
		const { rerender } = render(at());
		for (let i = 0; i < 12; i++) {
			tick(250);
			rerender(at());
		}
		expect(time()).toBe("00:57");
	});

	it("does not fall behind when the page is blocked", () => {
		render(<StreamCountdown seconds={60} />);
		vi.setSystemTime(Date.now() + 5000);
		tick(1000);
		expect(time()).toBe("00:54");
	});

	it("goes on from what was left after a pause", () => {
		const { rerender } = render(<StreamCountdown seconds={60} />);
		tick(3000);
		rerender(<StreamCountdown seconds={60} paused />);
		tick(20_000);
		expect(time()).toBe("00:57");
		rerender(<StreamCountdown seconds={60} />);
		tick(1000);
		expect(time()).toBe("00:56");
	});

	it("shows the time of now over the one that the server wrote, and says that it ended", async () => {
		const onEnd = vi.fn();
		const ui = <StreamCountdown target="2026-11-02T20:00:05Z" onEnd={onEnd} />;
		const host = document.createElement("div");
		host.innerHTML = renderToString(ui);
		expect(host.textContent).toBe("00:05");
		vi.setSystemTime(new Date("2026-11-02T21:00:00Z"));
		const page = await act(async () => hydrateRoot(host, ui));
		expect(host.textContent).toBe("00:00");
		expect(onEnd).toHaveBeenCalledTimes(1);
		act(() => page.unmount());
	});

	it("calls onEnd once in each count, also inside StreamScene", () => {
		const onEnd = vi.fn();
		const at = (seconds: number) => <StreamScene scale={0.5} seconds={seconds} onEnd={() => onEnd()} />;
		const { rerender } = render(at(2));
		tick(1000);
		expect(onEnd).not.toHaveBeenCalled();
		tick(1000);
		rerender(at(2));
		tick(5000);
		expect(onEnd).toHaveBeenCalledTimes(1);
		rerender(at(1));
		tick(1000);
		expect(onEnd).toHaveBeenCalledTimes(2);
	});

	it("does not end with `now`, nor with a time that is not one", () => {
		const onEnd = vi.fn();
		render(<StreamCountdown target="2026-11-02T20:00:00Z" now="2026-11-02T20:00:00Z" onEnd={onEnd} />);
		render(<StreamCountdown target="mañana" onEnd={onEnd} />);
		render(<StreamCountdown seconds={Number.NaN} onEnd={onEnd} />);
		expect(document.body.textContent).toBe("00:0000:0000:00");
		expect(onEnd).not.toHaveBeenCalled();
	});
});

describe("data that is not there yet", () => {
	it("NowPlaying has no bar without a length", () => {
		render(<NowPlaying title="Canción" progress={0 / 0} />);
		expect(screen.queryByRole("progressbar")).toBeNull();
	});

	it.each([0, Number.NaN, -3])("StreamGoal is not reached with a goal of %s", (goal) => {
		const { container } = render(<StreamGoal label="Seguidores" current={5} goal={goal} />);
		const bar = screen.getByRole("progressbar");
		expect((bar.firstElementChild as HTMLElement).style.width).toBe("0%");
		expect(container.textContent).toBe("Seguidores5");
	});

	it("no component writes «NaN»", () => {
		const n = Number.NaN;
		const { container } = render(
			<>
				<StreamAlert type="raid" user="u" amount={n} />
				<StreamAlert type="donation" user="u" amount={n} />
				<StreamAlert type="resub" user="u" months={n} />
				<StreamEvents items={[{ type: "raid", user: "u", amount: n, time: "ahora" }]} />
				<StreamStatus viewers={n} />
				<StreamStatus viewers={{ twitch: n, youtube: 3 }} />
				<StreamGoal label="Meta" current={n} goal={n} level={n} />
				<StreamPoll title="Encuesta" options={[{ id: "a", label: "A", votes: 1 }]} seconds={n} />
				<ChatBox messages={[{ user: "u", text: "a", type: "superChat", amount: n }]} />
			</>,
		);
		expect(container.textContent).not.toContain("NaN");
	});
});

describe("images that do not load", () => {
	it("the cover leaves the icon, a badge its name and an emote its text", () => {
		const { container } = render(
			<>
				<NowPlaying title="Canción" cover="/no.jpg" />
				<ChatBadge src="/no.png" title="Fan" />
				<ChatBox
					messages={[{ user: "u", text: "hola gatoHype" }]}
					emotes={{ gatoHype: { url: "/no.webp" } }}
				/>
			</>,
		);
		for (const img of container.querySelectorAll("img")) fireEvent.error(img);
		expect(container.querySelector("img")).toBeNull();
		expect(container.querySelector("svg")).not.toBeNull();
		expect(screen.getByRole("img", { name: "Fan" }).tagName).toBe("SPAN");
		expect(screen.getByRole("log").textContent).toBe("u:hola gatoHype");
	});
});

describe("messages safe from what they bring", () => {
	it("a pinned Super Chat shows its amount, also without a text", () => {
		const { container } = render(
			<StreamPinnedMessage
				message={{ user: "lucia_88", text: "", type: "superChat", amount: 50, currency: "EUR" }}
			/>,
		);
		expect(text(container)).toContain("50,00 €");
		expect(text(container)).toMatch(/lucia_88$/);
	});

	it("the name and the text are apart, so that none turns the other around", () => {
		const user = "\u202eatsil";
		const { container } = render(
			<>
				<ChatBox
					messages={[
						{ user, text: "hola a todos" },
						{ user, text: "se ha suscrito", type: "event", event: "sub" },
						{ user: "b", text: "sí", replyTo: { user, text: "¿vienes?" } },
					]}
				/>
				<StreamAlert user={user} />
			</>,
		);
		const names = [...container.querySelectorAll("bdi")].filter((el) => el.textContent === user);
		expect(names).toHaveLength(4);
		expect(screen.getByText("hola a todos").tagName).toBe("BDI");
	});
});

describe("ChatBox", () => {
	it("`announce={false}` silences it", () => {
		const { rerender } = render(<ChatBox messages={[]} />);
		expect(screen.getByRole("log").getAttribute("aria-live")).toBe("polite");
		rerender(<ChatBox messages={[]} announce={false} />);
		expect(screen.getByRole("log").getAttribute("aria-live")).toBe("off");
	});

	it("translucent, its faintest text reaches 4.5:1 over white", () => {
		render(<ChatBox messages={[]} translucent />);
		const alpha = Number(/bg-primary_alt\/(\d+)/.exec(screen.getByRole("log").className)?.[1]) / 100;
		const css = readFileSync(join(import.meta.dirname, "../../tokens/dist/tokens.css"), "utf8");
		const dark = css.slice(css.indexOf("\n.dark-mode {"));
		const rgb = (name: string) => {
			const step = new RegExp(`--${name}: var\\(--([\\w-]+)\\)`).exec(dark)?.[1];
			const hex = new RegExp(`--${step}: #(\\w{6})`).exec(css)?.[1] as string;
			return [0, 2, 4].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
		};
		const light = (c: number[]) => {
			const [r, g, b] = c.map((v) => (v <= 10 ? v / 3294 : ((v / 255 + 0.055) / 1.055) ** 2.4));
			return 0.2126 * (r as number) + 0.7152 * (g as number) + 0.0722 * (b as number) + 0.05;
		};
		const back = light(rgb("bg-primary_alt").map((v) => v * alpha + 255 * (1 - alpha)));
		for (const name of ["text-tertiary", "text-brand-secondary", "utility-brand-700"])
			expect(light(rgb(name)) / back, name).toBeGreaterThanOrEqual(4.5);
	});
});

describe("texts of the events", () => {
	it("one viewer, in singular", () => {
		const { container } = render(<StreamAlert type="raid" user="u" amount={1} />);
		expect(text(container)).toMatch(/1 ?espectador$/);
	});

	it("`labels` translates the alert and the list, and `label` and `detail` win", () => {
		const labels = {
			raid: { name: "Raid", unit: (n: number) => (n === 1 ? "viewer" : "viewers") },
			follow: { name: "New follower", detail: () => "Welcome." },
		};
		const { container, rerender } = render(
			<StreamAlert type="raid" user="u" amount={20} labels={labels} />,
		);
		expect(text(container)).toMatch(/^Raidu(20)+viewers$/);
		rerender(<StreamAlert size="md" user="u" labels={labels} />);
		expect(text(container)).toBe("New followeruWelcome.");
		rerender(<StreamAlert size="md" user="u" labels={labels} label="Hi" detail="Yes" />);
		expect(text(container)).toBe("HiuYes");
		rerender(
			<StreamEvents items={[{ type: "raid", user: "u", amount: 3, time: "now" }]} labels={labels} />,
		);
		expect(text(container)).toContain("Raid - 3");
	});
});

describe("StreamGoal with currency", () => {
	it("writes its two figures and what is left as money", () => {
		const { container } = render(<StreamGoal label="Café" current={50.3} goal={100} currency="EUR" />);
		expect(text(container)).toBe("Café50,30 € / 100,00 €Faltan 49,70 € para la meta.50 %");
	});
});

describe("notices", () => {
	it("StreamStatus only announces the word", () => {
		render(<StreamStatus viewers={1284} uptime="2:14:05" category="Charlando" />);
		expect(screen.getByRole("status").textContent).toBe("En directo");
	});

	it("an event equal to the last one is the row that comes in", () => {
		const one: StreamEventItem = { type: "donation", user: "ana", amount: 5, time: "ahora" };
		const { rerender } = render(<StreamEvents items={[one]} animate />);
		const [old] = screen.getAllByRole("listitem");
		rerender(<StreamEvents items={[one, one]} animate />);
		const rows = screen.getAllByRole("listitem");
		expect(rows).toHaveLength(2);
		expect(rows[1]).toBe(old);
	});
});

it("the messages that fit nowhere are in a box that scrolls only with onSelect", () => {
	const messages: ChatMessage[] = [{ id: 1, user: "u", text: "a" }];
	const { container, rerender } = render(<ChatBox messages={messages} />);
	expect(container.querySelector(".overflow-y-auto")).toBeNull();
	rerender(<ChatBox messages={messages} onSelect={() => {}} />);
	expect(container.querySelector(".overflow-y-auto")).not.toBeNull();
});
