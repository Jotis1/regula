// Common base of Stream (design §12): dark root, motion, tabular figures, event types and canvas.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { compile } from "@tailwindcss/node";
import { act, render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PlatformMark } from "../src/internal/platform.js";
import {
	STREAM_ICONS,
	STREAM_ROOT,
	type StreamEventType,
	streamDetail,
	streamMotion,
	streamShort,
	TABULAR,
} from "../src/internal/stream.js";
import { StreamStage } from "../src/internal/stream-stage.js";
import { tell } from "../src/internal/tell.js";
import { streamEvents } from "../src/messages/stream-events.js";

const root = join(import.meta.dirname, "..");
const isClient = (file: string) =>
	/^\s*["']use client["']/.test(readFileSync(join(root, "src", file), "utf8"));

async function css(classes: string[]) {
	const compiler = await compile('@import "tailwindcss";\n@import "../styles.css";', {
		base: join(root, "test"),
		onDependency: () => {},
	});
	return compiler.build(classes);
}

describe("frontera servidor/cliente", () => {
	it("las constantes son de servidor y solo el lienzo, que mide, es de cliente", () => {
		expect(isClient("internal/stream.ts")).toBe(false);
		expect(isClient("internal/stream-stage.tsx")).toBe(true);
	});
});

describe("raíz y cifras", () => {
	it("la raíz lleva `dark-mode`, que redefine los tokens en oscuro dentro de una página clara", async () => {
		expect(STREAM_ROOT.split(" ")).toContain("dark-mode");
		const out = await css(STREAM_ROOT.split(" "));
		expect(out).toMatch(/\.dark-mode\s*\{[^}]*--bg-primary:\s*var\(--gray-950\)/);
	});

	it("las cifras de reloj van en Geist con números tabulares", async () => {
		// Tailwind 4.3.5 writes the empty fallback as `var(--x, )`; older versions, as `var(--x,)`. Both are the same CSS.
		const out = (await css(TABULAR.split(" "))).replaceAll(", )", ",)");
		expect(out).toContain(
			"font-variant-numeric: var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)",
		);
		expect(out).toContain("--tw-numeric-spacing: tabular-nums");
	});
});

describe("movimiento", () => {
	it("sin estado no hay animación", () => {
		expect(streamMotion(undefined)).toBeUndefined();
	});

	it("la entrada parte de @starting-style: fundido y 8px de subida en 250 ms; con menos movimiento, solo fundido", async () => {
		const out = await css((streamMotion("enter") ?? "").split(" "));
		expect(out).toContain("@starting-style");
		expect(out).toContain("transition-duration: 250ms");
		expect(out).toContain("cubic-bezier(.2,.7,.2,1)");
		expect(out).toMatch(
			/@starting-style\s*\{\s*\.starting\\:translate-y-2\s*\{\s*--tw-translate-y: calc\(var\(--spacing\) \* 2\)/,
		);
		expect(out).toMatch(
			/prefers-reduced-motion: reduce\)\s*\{\s*@starting-style\s*\{\s*\.motion-reduce\\:starting\\:translate-y-0\s*\{\s*--tw-translate-y: 0px/,
		);
		// With less motion only the opacity is animated (otherwise, `translate` from 0 to none opens a transition).
		expect(out).toMatch(
			/prefers-reduced-motion: reduce\)\s*\{\s*\.motion-reduce\\:transition-opacity\s*\{\s*transition-property: opacity/,
		);
	});

	it("la salida sube 8px y funde en 200 ms; con menos movimiento, solo funde", async () => {
		const exit = streamMotion("exit") ?? "";
		expect(exit.split(" ")).toEqual(
			expect.arrayContaining([
				"-translate-y-2",
				"opacity-0",
				"duration-200",
				"ease-in",
				"motion-reduce:transition-opacity",
			]),
		);
		const out = await css(exit.split(" "));
		expect(out).toContain("transition-duration: 200ms");
		expect(out).toMatch(
			/prefers-reduced-motion: reduce\)\s*\{\s*\.motion-reduce\\:translate-y-0\s*\{\s*--tw-translate-y: 0px/,
		);
	});
});

describe("tipos de evento", () => {
	const types = Object.keys(STREAM_ICONS) as StreamEventType[];

	it("18 types, each with an icon and its own label", () => {
		expect(types).toHaveLength(18);
		expect(new Set(types.map((t) => streamEvents[t].name)).size).toBe(18);
		expect(streamEvents.redemption.name).toBe("Canje de puntos");
		for (const t of types) expect(typeof STREAM_ICONS[t]).toBe("function");
		expect(streamEvents.raid.name).toBe("Raid entrante");
	});

	it("textos por defecto de las alertas, con cifras en es-ES", () => {
		expect(tell(streamDetail("follow", {}))).toBe("Ya no hay vuelta atrás.");
		expect(tell(streamDetail("sub", { tier: 1 }))).toBe("Suscripción de nivel 1.");
		expect(tell(streamDetail("resub", { months: 14 }))).toBe("Lleva 14 meses por aquí.");
		expect(tell(streamDetail("gift", { amount: 1 }))).toBe("1 suscripción regalada al chat.");
		expect(tell(streamDetail("gift", { amount: 5 }))).toBe("5 suscripciones regaladas al chat.");
		expect(tell(streamDetail("raid", { amount: 1284 }))).toBe("1.284 espectadores acaban de aterrizar.");
		expect(tell(streamDetail("raid", { amount: 1 }))).toBe("1 espectador acaba de aterrizar.");
		expect(tell(streamDetail("bits", { amount: 500 }))).toBe("500 bits.");
		expect(tell(streamDetail("bits", { amount: 1 }))).toBe("1 bit.");
		// Non-breaking space before €, like the rest of the package (formatCurrency); the bundle uses a normal one.
		expect(tell(streamDetail("donation", { amount: 5 }))).toBe("5,00 €");
	});

	it("línea corta de la lista de eventos", () => {
		expect(tell(streamShort("donation", { amount: 5 }))).toBe("Donación - 5,00 €");
		expect(tell(streamShort("raid", { amount: 1284 }))).toBe("Raid entrante - 1.284");
		expect(tell(streamShort("resub", { months: 14 }))).toBe("Suscripción renovada - 14 meses");
		expect(tell(streamShort("follow", {}))).toBe("Nuevo seguidor");
	});
});

describe("YouTube and the rest of Twitch", () => {
	const text = (s: string) => s.replace(/\s/g, " ");

	it.each([
		["streak", { amount: 12 }, "Lleva 12 directos seguidos.", "Racha de directos - 12"],
		["charity", { amount: 15 }, "15,00 €", "Donación benéfica - 15,00 €"],
		["hype", {}, "El chat se ha venido arriba.", "Tren del hype"],
		["subscriber", {}, "Se queda por el canal.", "Nuevo suscriptor"],
		["member", { tier: "Compañía" }, "Miembro de nivel Compañía.", "Nuevo miembro"],
		["milestone", { months: 1 }, "Miembro desde hace 1 mes.", "Aniversario de miembro - 1 mes"],
		["memberGift", { amount: 1 }, "1 membresía regalada al chat.", "Membresías regaladas - 1"],
		["superSticker", { amount: 5 }, "5,00 €", "Super Sticker - 5,00 €"],
		["jewels", { amount: 1300 }, "1.300 joyas.", "Regalo con joyas - 1.300"],
	] as const)("%s says what happened", (type, event, detail, short) => {
		expect(text(tell(streamDetail(type, event)))).toBe(detail);
		expect(text(tell(streamShort(type, event)))).toBe(short);
	});

	it("writes money in its currency, and the bare figure when the code does not exist", () => {
		expect(tell(streamDetail("superChat", { amount: 20, currency: "USD" }))).toMatch(/^20,00\s(US)?\$$/);
		expect(tell(streamDetail("superChat", { amount: 20, currency: "nope" }))).toBe("20");
		expect(tell(streamShort("superChat", { amount: 20, currency: "" }))).toBe("Super Chat - 20");
	});
});

describe("platform logos", () => {
	it("are the ones in @jotis-me/assets", () => {
		// Read as text: that package depends on this one, so it cannot be imported
		const source = readFileSync(
			join(import.meta.dirname, "../../assets/src/logos.generated.tsx"),
			"utf8",
		);
		for (const [platform, logo] of [
			["twitch", "SocialTwitchLogoGray"],
			["youtube", "SocialYoutubeLogoGray"],
		] as const) {
			const line = source.split("\n").find((l) => l.startsWith(`export const ${logo} `)) ?? "";
			const html = renderToString(<PlatformMark platform={platform} />);
			const paths = [...html.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
			expect(paths.length).toBeGreaterThan(0);
			expect([...line.matchAll(/ d=\\"([^"\\]+)\\"/g)].map((m) => m[1])).toEqual(paths);
			expect(line).toContain(/viewBox="([^"]+)"/.exec(html)?.[1]);
		}
	});

	it("paints nothing without a platform or with one it does not know", () => {
		expect(renderToString(<PlatformMark />)).toBe("");
		expect(renderToString(<PlatformMark platform={"constructor" as "twitch"} />)).toBe("");
	});
});

describe("lienzo de tamaño fijo", () => {
	afterEach(() => vi.unstubAllGlobals());

	it("con `scale` mide su tamaño real por la escala, sin medir nada, también en servidor", () => {
		const html = renderToString(
			<StreamStage width={1920} height={1080} scale={0.5}>
				x
			</StreamStage>,
		);
		expect(html).toContain("width:960px;height:540px");
		expect(html).toContain("transform:scale(0.5)");
		expect(html).toContain("dark-mode");
	});

	it("sin `scale` reserva el hueco con aspect-ratio y escala al ancho del contenedor al medirlo", () => {
		let notify = () => {};
		vi.stubGlobal(
			"ResizeObserver",
			class {
				constructor(cb: () => void) {
					notify = cb;
				}
				observe() {}
				disconnect() {}
			},
		);
		const width = vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(960);
		const { container } = render(
			<StreamStage width={1920} height={1080}>
				x
			</StreamStage>,
		);
		const outer = container.firstElementChild as HTMLElement;
		const stage = outer.firstElementChild as HTMLElement;
		expect(outer.style.aspectRatio).toBe("1920 / 1080");
		expect(stage.style.width).toBe("1920px");
		expect(stage.style.transform).toBe("scale(0.5)");
		width.mockReturnValue(480);
		act(() => notify());
		expect(stage.style.transform).toBe("scale(0.25)");
		width.mockRestore();
	});

	it("antes de medir, el contenido está oculto para no verse a tamaño real", () => {
		const html = renderToString(
			<StreamStage width={1200} height={480}>
				x
			</StreamStage>,
		);
		expect(html).toContain("invisible");
		expect(html).toContain("aspect-ratio:1200 / 480");
	});
});

describe("meses en singular", () => {
	it("un mes no es «1 meses»", () => {
		expect(tell(streamDetail("resub", { months: 1 }))).toBe("Lleva 1 mes por aquí.");
		expect(tell(streamShort("resub", { months: 1 }))).toBe("Suscripción renovada - 1 mes");
	});
});
