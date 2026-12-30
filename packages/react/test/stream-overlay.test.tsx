// Stream (13.3): StreamAlert, StreamEvents, StreamStatus y ChatBadge.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { act, render, screen, within } from "@testing-library/react";
import { Bell01 } from "@untitledui/icons";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
	ChatBadge,
	type ChatBadgeType,
	ChatBox,
	StreamAlert,
	type StreamAlertProps,
	type StreamEventItem,
	StreamEvents,
	StreamStatus,
} from "../src/index.js";
import { streamMotion } from "../src/internal/stream.js";
import { es } from "../src/messages/es.js";
import { expectAccessibleInThemes } from "./helpers.js";

const root = join(import.meta.dirname, "..");
const isClient = (file: string) =>
	/^\s*["']use client["']/.test(readFileSync(join(root, "src/components", file), "utf8"));
const classes = (el: Element | null | undefined) => (el?.getAttribute("class") ?? "").split(/\s+/);

describe("frontera servidor/cliente", () => {
	it("los cuatro son de servidor", () => {
		for (const f of ["StreamAlert.tsx", "StreamEvents.tsx", "StreamStatus.tsx", "ChatBadge.tsx"])
			expect(isClient(f), f).toBe(false);
		const html = renderToString(
			<>
				<StreamAlert type="raid" user="TioBigotes" amount={1284} />
				<StreamEvents items={[{ type: "follow", user: "lucia_pixel", time: "ahora" }]} />
				<StreamStatus viewers={1284} uptime="2:14:05" />
				<ChatBadge type="mod" />
			</>,
		);
		expect(html).toContain("TioBigotes");
		expect(html).toContain("1.284");
		expect(html).toContain("espectadores");
	});
});

describe("StreamAlert", () => {
	it("es una región de estado siempre en oscuro, con etiqueta, usuario y texto por defecto", () => {
		render(<StreamAlert type="sub" user="nachoXL" tier={1} />);
		const alert = screen.getByRole("status");
		expect(alert.getAttribute("aria-live")).toBe("polite");
		expect(classes(alert)).toContain("dark-mode");
		expect(alert.textContent).toContain("Nueva suscripción");
		expect(alert.textContent).toContain("nachoXL");
		expect(alert.textContent).toContain("Suscripción de nivel 1.");
	});

	it("los siete tipos llevan el icono en bg-brand-solid: el tipo lo dice la etiqueta, no el color", () => {
		const types = ["follow", "sub", "resub", "gift", "raid", "bits", "donation"] as const;
		const { container } = render(
			types.map((t) => <StreamAlert key={t} type={t} user="u" size="md" amount={5} months={3} />),
		);
		const icons = container.querySelectorAll("[role=status] > div > span:first-child");
		expect(icons).toHaveLength(7);
		for (const icon of icons) expect(classes(icon)).toContain("bg-brand-solid");
		const labels = [...container.querySelectorAll("[role=status]")].map(
			(a) => a.querySelector(":scope > div > div > div > span")?.textContent,
		);
		expect(labels).toEqual([
			"Nuevo seguidor",
			"Nueva suscripción",
			"Suscripción renovada",
			"Suscripciones regaladas",
			"Raid entrante",
			"Bits",
			"Donación",
		]);
		expect(container.textContent).toMatch(/5,00\s€/);
		expect(container.textContent).toContain("Lleva 3 meses por aquí.");
		expect(container.textContent).toContain("suscripciones regaladas");
	});

	it("`detail`, `label` e `icon` sustituyen a los del tipo", () => {
		const { container } = render(
			<StreamAlert
				type="follow"
				size="md"
				user="lucia_pixel"
				detail="Bienvenida."
				label="Seguidora"
				icon={Bell01}
			/>,
		);
		expect(container.textContent).toContain("Seguidora");
		expect(container.textContent).toContain("Bienvenida.");
		expect(container.textContent).not.toContain("Ya no hay vuelta atrás.");
		expect(container.textContent).not.toContain("Nuevo seguidor");
	});

	it("el mensaje del público se pinta como texto plano, nunca como HTML", () => {
		const { container } = render(
			<StreamAlert
				type="donation"
				user="Marta"
				amount={5}
				message="<b>hola</b><img src=x onerror=alert(1)>"
			/>,
		);
		expect(container.querySelector("b")).toBeNull();
		expect(container.querySelector("img")).toBeNull();
		expect(container.textContent).toContain("<b>hola</b><img src=x onerror=alert(1)>");
	});

	it("`motion` aplica la entrada o la salida de la base de Stream; sin él no hay movimiento", () => {
		const { rerender } = render(<StreamAlert user="u" motion="enter" />);
		const alert = screen.getByRole("status");
		for (const c of (streamMotion("enter") ?? "").split(" ")) expect(classes(alert)).toContain(c);
		rerender(<StreamAlert user="u" motion="exit" />);
		for (const c of (streamMotion("exit") ?? "").split(" ")) expect(classes(alert)).toContain(c);
		rerender(<StreamAlert user="u" />);
		expect(classes(alert).some((c) => c.startsWith("starting:") || c.startsWith("transition"))).toBe(
			false,
		);
	});

	it("money goes in the currency it came in, in the alert and in the list", () => {
		const { container } = render(
			<>
				<StreamAlert type="superChat" user="Ana" amount={20} currency="GBP" />
				<StreamEvents items={[{ type: "superChat", user: "Ana", amount: 20, currency: "GBP" }]} />
			</>,
		);
		// Three: the alert has it twice, what moves and what a reader finds
		expect(container.textContent?.match(/20,00\sGBP/g)).toHaveLength(3);
		expect(container.textContent).not.toContain("€");
	});

	it("the event decides the size, and `size` overrides it", () => {
		const width = (props: Partial<StreamAlertProps>) => {
			const { container, unmount } = render(<StreamAlert user="u" {...props} />);
			const c = classes(container.firstElementChild);
			unmount();
			return c.includes("w-[640px]") ? "lg" : c.includes("w-[480px]") ? "md" : "sm";
		};
		for (const type of ["follow", "subscriber", "redemption", "streak"] as const) {
			expect(width({ type })).toBe("sm");
			expect(width({ type, message: "Hola" })).toBe("md");
		}
		expect(width({ type: "raid" })).toBe("lg");
		expect(width({ type: "hype" })).toBe("lg");
		expect(width({ type: "raid", size: "md" })).toBe("md");
		for (const type of ["gift", "memberGift"] as const) {
			expect(width({ type, amount: 9 })).toBe("md");
			expect(width({ type, amount: 10 })).toBe("lg");
		}
		expect(width({ type: "bits", amount: 999 })).toBe("md");
		expect(width({ type: "bits", amount: 1000 })).toBe("lg");
		for (const type of ["donation", "charity", "superChat", "superSticker"] as const) {
			expect(width({ type, amount: 49.99 })).toBe("md");
			expect(width({ type, amount: 50 })).toBe("lg");
			expect(width({ type, amount: 5000, currency: "JPY" })).toBe("md");
		}
	});

	it("the pill says what happened in one line, and no size loses the message by itself", () => {
		const { container, rerender } = render(<StreamAlert user="lucia" />);
		expect(container.textContent).toBe("lucia nuevo seguidor");
		rerender(<StreamAlert type="follow" user="lucia" amount={5} />);
		expect(container.textContent).toBe("lucia nuevo seguidor");
		rerender(<StreamAlert type="streak" user="lucia" amount={5} />);
		expect(container.textContent).toBe("lucia lleva 5 directos seguidos");
		rerender(<StreamAlert type="redemption" user="lucia" reward="Hidratarse" message="¡Agua!" />);
		expect(container.textContent).toContain("¡Agua!");
	});

	it("shows the logo of its platform, and none without it", () => {
		for (const size of ["sm", "md", "lg"] as const) {
			const { rerender, unmount } = render(<StreamAlert user="u" size={size} platform="twitch" />);
			expect(screen.getByRole("img", { name: "Twitch" })).toBeDefined();
			rerender(<StreamAlert user="u" size={size} />);
			expect(screen.queryByRole("img")).toBeNull();
			unmount();
		}
	});

	it("a reader finds the final figure from the start, while the one on screen counts from zero", () => {
		vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"] });
		const { container } = render(<StreamAlert type="raid" user="u" amount={1284} motion="enter" />);
		const seen = () => container.querySelector("[data-final]")?.textContent;
		act(() => vi.advanceTimersByTime(60));
		expect(Number(seen()?.replace(".", ""))).toBeLessThan(1284);
		expect(container.querySelector(".sr-only")?.textContent).toBe("1.284");
		expect(container.querySelector("[data-final]")?.getAttribute("data-final")).toBe("1.284");
		act(() => vi.advanceTimersByTime(300));
		expect(seen()).toBe("1.284");
		vi.useRealTimers();
	});

	it("does not count without `motion` or with less motion", () => {
		vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"] });
		vi.stubGlobal("matchMedia", () => ({ matches: true }));
		const { container } = render(
			<>
				<StreamAlert type="raid" user="u" amount={1284} />
				<StreamAlert type="raid" user="u" amount={1284} motion="enter" />
			</>,
		);
		act(() => vi.advanceTimersByTime(20));
		for (const f of container.querySelectorAll("[data-final]")) expect(f.textContent).toBe("1.284");
		vi.unstubAllGlobals();
		vi.useRealTimers();
	});

	it("pasa axe en claro y oscuro, en los tres tamaños", async () => {
		await expectAccessibleInThemes(
			<>
				<StreamAlert user="lucia_pixel" platform="twitch" />
				<StreamAlert type="superChat" user="Ana" amount={5} message="Hola" platform="youtube" />
				<StreamAlert type="raid" user="TioBigotes" amount={1284} message="Hola" />
			</>,
		);
	});
});

const all: StreamEventItem[] = [
	{ type: "follow", user: "lucia_pixel", time: "ahora" },
	{ type: "donation", user: "Marta_en_Directo", amount: 5, time: "2 min" },
	{ type: "raid", user: "TioBigotes", amount: 1284, time: "9 min" },
	{ type: "resub", user: "nachoXL", months: 14, time: "12 min" },
	{ type: "gift", user: "ElSilencioso", amount: 5, time: "20 min" },
	{ type: "bits", user: "Pixel_Panda", amount: 500, time: "31 min" },
	{ type: "sub", user: "cafeconleche", time: "40 min" },
];

describe("StreamEvents", () => {
	it("enseña cinco por defecto, en una lista con el título como nombre", () => {
		render(<StreamEvents items={all} />);
		const list = screen.getByRole("list", { name: "Últimos eventos" });
		expect(within(list).getAllByRole("listitem")).toHaveLength(5);
		expect(classes(list.parentElement)).toContain("dark-mode");
	});

	it("`max`, `title` y `width` cambian filas, título y ancho", () => {
		render(<StreamEvents items={all} max={7} title="Hoy" width={300} />);
		const list = screen.getByRole("list", { name: "Hoy" });
		expect(within(list).getAllByRole("listitem")).toHaveLength(7);
		expect((list.parentElement as HTMLElement).style.width).toBe("300px");
	});

	it("genera el detalle en es-ES, con la hora relativa al lado; `detail` lo sustituye", () => {
		render(
			<StreamEvents
				items={[...all.slice(0, 6), { type: "sub", user: "x", detail: "Nivel 3" }]}
				max={7}
			/>,
		);
		const rows = screen.getAllByRole("listitem").map((li) => li.textContent?.replace(/ /g, " "));
		expect(rows).toEqual([
			"lucia_pixelNuevo seguidorahora",
			"Marta_en_DirectoDonación - 5,00 €2 min",
			"TioBigotesRaid entrante - 1.2849 min",
			"nachoXLSuscripción renovada - 14 meses12 min",
			"ElSilenciosoSuscripciones regaladas - 520 min",
			"Pixel_PandaBits - 50031 min",
			"xNivel 3",
		]);
	});

	it("marks the big ones, each in its own box, and shows the platform", () => {
		render(
			<StreamEvents
				items={[
					{ type: "raid", user: "a", amount: 1284, platform: "twitch" },
					{ type: "superChat", user: "b", amount: 50, platform: "youtube" },
					{ type: "follow", user: "c" },
				]}
			/>,
		);
		const rows = screen.getAllByRole("listitem");
		expect(rows.map((r) => classes(r).includes("bg-brand-primary/15"))).toEqual([true, true, false]);
		expect(rows.map((r) => within(r).queryByRole("img")?.getAttribute("aria-label"))).toEqual([
			"Twitch",
			"YouTube",
			undefined,
		]);
		expect(classes(rows[0]?.parentElement)).toContain("gap-1");
	});

	it("con `animate` solo entra la primera fila, y al llegar un evento las demás se conservan", () => {
		const enter = streamMotion("enter") ?? "";
		const { rerender } = render(<StreamEvents items={all.slice(1)} animate />);
		const before = screen.getAllByRole("listitem");
		expect(classes(before[0])).toEqual(expect.arrayContaining(enter.split(" ")));
		for (const li of before.slice(1))
			expect(classes(li).some((c) => c.startsWith("starting:"))).toBe(false);

		rerender(<StreamEvents items={all} animate />);
		const after = screen.getAllByRole("listitem");
		expect(after[0]?.textContent).toContain("lucia_pixel");
		// La fila de Marta es el mismo nodo: no se vuelve a montar ni a animar.
		expect(after[1]).toBe(before[0]);
		expect(classes(after[1]).some((c) => c.startsWith("starting:"))).toBe(false);
	});

	it("sin `animate` no hay movimiento", () => {
		render(<StreamEvents items={all} />);
		for (const li of screen.getAllByRole("listitem"))
			expect(classes(li).some((c) => c.startsWith("starting:"))).toBe(false);
	});

	it("pasa axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(<StreamEvents items={all} max={7} />);
	});
});

/** What a screen reader finds: the figure that moves is for the eyes only. */
const heard = (el: Element) => {
	const copy = el.cloneNode(true) as Element;
	for (const hidden of copy.querySelectorAll("[aria-hidden=true]")) hidden.remove();
	return copy.textContent;
};

describe("StreamStatus", () => {
	// Only the word is announced: the card is what holds it
	const card = () => screen.getByRole("status").parentElement as HTMLElement;

	it("en directo: punto fg-success-secondary junto a la palabra, espectadores y tiempo", () => {
		render(<StreamStatus status="live" viewers={1284} uptime="2:14:05" category="Just Chatting" />);
		const status = card();
		expect(classes(status)).toContain("dark-mode");
		const state = status.firstElementChild as HTMLElement;
		expect(state.textContent).toBe("En directo");
		const dot = state.querySelector("[aria-hidden=true]");
		expect(classes(dot)).toContain("bg-fg-success-secondary");
		expect(status.querySelector("[class*=error]")).toBeNull();
		expect(heard(status)).toBe("En directo1.284 espectadores2:14:05 en emisiónJust Chatting");
	});

	it("reemisión y sin directo: su punto y sin espectadores ni tiempo", () => {
		const { container } = render(
			<>
				<StreamStatus status="rerun" viewers={10} uptime="1:00" category="Reemisión del jueves" />
				<StreamStatus status="offline" viewers={10} />
			</>,
		);
		const [rerun, offline] = container.children;
		expect(rerun?.textContent).toBe("ReemisiónReemisión del jueves");
		expect(classes(rerun?.querySelector("[aria-hidden=true]") ?? null)).toContain(
			"bg-fg-warning-secondary",
		);
		expect(offline?.textContent).toBe("Sin directo");
		expect(classes(offline?.querySelector("[aria-hidden=true]") ?? null)).toContain("bg-fg-quaternary");
		expect(container.querySelectorAll("svg")).toHaveLength(0);
	});

	it("espectadores de dos plataformas: la suma y cada una con su logo", () => {
		render(<StreamStatus viewers={{ twitch: 842, youtube: 516 }} />);
		const status = card();
		expect(heard(status)).toBe("En directo1.358 espectadoresTwitch842YouTube516");
		expect(screen.getByRole("img", { name: "Twitch" })).toBeTruthy();
		expect(screen.getByRole("img", { name: "YouTube" })).toBeTruthy();
	});

	it("con una sola plataforma no hay desglose", () => {
		render(<StreamStatus viewers={{ twitch: 842 }} />);
		expect(heard(card())).toBe("En directo842 espectadores");
	});

	it("las cifras son tabulares y los textos se pueden sustituir", () => {
		render(
			<StreamStatus
				viewers={5}
				uptime="0:05"
				labels={{ live: "Live", viewers: "viewers", uptime: "on air" }}
			/>,
		);
		const status = card();
		expect(heard(status)).toBe("Live5 viewers0:05 on air");
		expect(classes(status.children[1] ?? null)).toContain("tabular-nums");
	});

	it("pasa axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<StreamStatus viewers={1284} uptime="2:14:05" category="Just Chatting" />,
		);
	});
});

describe("ChatBadge", () => {
	it("cada rol lleva su nombre, su icono y su tono utility, siempre en oscuro", () => {
		const types = [
			["broadcaster", "Streamer", "brand"],
			["mod", "Moderador", "emerald"],
			["vip", "VIP", "pink"],
			["sub", "Suscriptor", "sky"],
			["bits", "Bits", "purple"],
		] as const;
		render(types.map(([k]) => <ChatBadge key={k} type={k} />));
		const icons = new Set<string>();
		for (const [, label, tone] of types) {
			const badge = screen.getByRole("img", { name: label });
			expect(badge.getAttribute("title")).toBe(label);
			expect(classes(badge)).toEqual(
				expect.arrayContaining([
					"dark-mode",
					`bg-utility-${tone}-50`,
					`text-utility-${tone}-700`,
					`inset-ring-utility-${tone}-200`,
				]),
			);
			icons.add(badge.querySelector("svg")?.innerHTML ?? "");
		}
		expect(icons.size).toBe(5);
	});

	it("has 29 badges, each with its own name and icon", () => {
		const names = Object.values(es.chatBadge);
		render(Object.keys(es.chatBadge).map((k) => <ChatBadge key={k} type={k as ChatBadgeType} />));
		const icons = names.map((name) => screen.getByRole("img", { name }).querySelector("svg")?.innerHTML);
		expect(new Set(names).size).toBe(29);
		expect(new Set(icons).size).toBe(29);
	});

	it("paints the channel's own image with its name, alone and in a message", () => {
		const own = { src: "/12-meses.png", title: "Suscriptor de 12 meses" };
		render(<ChatBox messages={[{ user: "lucia", text: "Hola", badges: ["mod", own] }]} />);
		const image = screen.getByRole("img", { name: own.title });
		expect(image.getAttribute("src")).toBe(own.src);
		expect(image.getAttribute("width")).toBe("20");
		expect(screen.getByRole("img", { name: "Moderador" })).toBeDefined();
	});

	it("leaves out a badge it does not know", () => {
		const odd = ["constructor", "inventada"] as unknown as ChatBadgeType[];
		render(<ChatBox messages={[{ user: "lucia", text: "Hola", badges: odd }]} />);
		expect(screen.queryByRole("img")).toBeNull();
		expect(screen.getByText("Hola")).toBeDefined();
	});

	it("20px por defecto con el icono al 65 %; `size` y `title` cambian lado y nombre", () => {
		const { rerender } = render(<ChatBadge />);
		let badge = screen.getByRole("img", { name: "Suscriptor" });
		expect(badge.style.width).toBe("20px");
		expect(badge.style.height).toBe("20px");
		expect(badge.querySelector("svg")?.getAttribute("width")).toBe("13");
		rerender(<ChatBadge type="mod" size={28} title="Moderadora" />);
		badge = screen.getByRole("img", { name: "Moderadora" });
		expect(badge.style.width).toBe("28px");
		expect(badge.querySelector("svg")?.getAttribute("width")).toBe("18");
	});

	it("pasa axe en claro y oscuro", async () => {
		await expectAccessibleInThemes(
			<p>
				<ChatBadge type="broadcaster" /> <ChatBadge type="mod" size={18} /> jotis
			</p>,
		);
	});
});

describe("Canje de puntos de canal", () => {
	it("Alerta de canje: una píldora con su icono y la recompensa en el texto", () => {
		render(<StreamAlert type="redemption" user="lucia_88" reward="Elige el próximo susto" />);
		const alert = screen.getByRole("status");
		expect(alert.textContent).toContain("lucia_88 ha canjeado Elige el próximo susto");
		expect(alert.querySelector(":scope > span:first-child svg")).not.toBeNull();
	});

	it("sin recompensa dice «ha canjeado una recompensa»", () => {
		render(<StreamAlert type="redemption" user="u" />);
		expect(screen.getByRole("status").textContent).toContain("ha canjeado una recompensa");
	});

	it("la recompensa es texto plano", () => {
		const { container } = render(<StreamAlert type="redemption" user="u" reward="<b>hola</b>" />);
		expect(container.querySelector("b")).toBeNull();
		expect(container.textContent).toContain("ha canjeado <b>hola</b>");
	});

	it("Canje en la lista: «Canje de puntos - Hidratarse»", () => {
		render(<StreamEvents items={[{ type: "redemption", user: "nachoXL", reward: "Hidratarse" }]} />);
		expect(screen.getByRole("list").textContent).toContain("Canje de puntos - Hidratarse");
	});

	it("los textos de los demás tipos no cambian", () => {
		const html = renderToString(
			<>
				<StreamAlert type="follow" size="md" user="u" />
				<StreamAlert type="resub" user="u" months={14} />
				<StreamAlert type="donation" user="u" amount={5} />
				<StreamEvents items={[{ type: "bits", user: "u", amount: 500 }]} />
			</>,
		);
		expect(html).toContain("Ya no hay vuelta atrás.");
		expect(html).toContain("Lleva 14 meses por aquí.");
		expect(html).toMatch(/5,00\s€/);
		expect(html).toContain("Bits - 500");
	});
});
