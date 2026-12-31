import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Modal } from "../src/components/Modal.js";
import { PageHeader } from "../src/components/PageHeader.js";
import { RegulaMessages } from "../src/components/RegulaMessages.js";
import { StreamAlert } from "../src/components/StreamAlert.js";
import { en, es, type Messages, streamEventsEn } from "../src/index.js";
import { formatNumber } from "../src/internal/format.js";
import { streamDetail, streamShort } from "../src/internal/stream.js";
import { tell } from "../src/internal/tell.js";
import { streamEvents } from "../src/messages/stream-events.js";

type Fn = (...args: unknown[]) => string;

/** Every message by its path (`colorPicker.fills.fit`), with the groups opened. */
const flat = (group: object, path = ""): [string, unknown][] =>
	Object.entries(group).flatMap(([key, value]) =>
		typeof value === "object" && !Array.isArray(value)
			? flat(value, `${path}${key}.`)
			: [[path + key, value] as [string, unknown]],
	);

// The only messages that do not take just figures or words
const ARGS: Record<string, unknown[]> = {
	filesRejected: [["a.exe", "b.exe"]],
	creditCard: [{ company: "Visa", last4: "1234", holder: "Ada", expiry: "06/28" }],
};
const written = (path: string, value: unknown) =>
	String(typeof value === "function" ? (value as Fn)(...(ARGS[path] ?? [2, 3, 4, 5])) : value);
const shape = (value: unknown) =>
	typeof value === "function"
		? `function(${value.length})`
		: Array.isArray(value)
			? value.length
			: typeof value;
const shapes = (catalogue: object) =>
	Object.fromEntries(flat(catalogue).map(([path, value]) => [path, shape(value)]));

const PAIRS = [
	["en", es, en],
	["streamEventsEn", streamEvents, streamEventsEn],
] as const;

// The same word in both languages
const SAME: Record<string, string[]> = {
	en: [
		"hex",
		"dateLetters.day",
		"dateLetters.month",
		"dateLetters.time",
		"countdownUnits.minutes",
		"chart.total",
		"chart.seriesGroup",
		"terminal.name",
		"terminal.error",
		"chatMessage.reaction",
		"chatBadge.broadcaster",
		"chatBadge.vip",
		"chatBadge.bits",
		"chatBadge.prime",
		"chatBadge.turbo",
		"chatBadge.bot",
		"colorPicker.radial",
	],
	streamEventsEn: ["bits.name", "bits.unit", "bits.detail", "superChat.name", "superSticker.name"],
};

describe.each(PAIRS)("%s", (name, spanish, english) => {
	it("tiene las mismas claves que el español, del mismo tipo y con los mismos parámetros", () => {
		expect(shapes(english)).toEqual(shapes(spanish));
	});

	it("no deja ningún texto en español, salvo las palabras que son iguales", () => {
		const own = new Map(flat(spanish));
		const args = (path: string, value: unknown) =>
			name === "streamEventsEn" && path.endsWith(".detail")
				? (value as Fn)({ amount: 2, months: 2, tier: 2, reward: "X" })
				: written(path, value);
		const same = flat(english).filter(([path, value]) => args(path, value) === args(path, own.get(path)));
		expect(same.map(([path]) => path)).toEqual(SAME[name]);
	});

	it("no lleva rayas ni puntos medios", () => {
		const texts = flat(english).map(([path, value]) => written(path, value));
		expect(texts.filter((text) => /[\u2013\u2014\u00b7]/.test(text))).toEqual([]);
	});
});

it("a un catálogo sin un texto le falta para TypeScript", () => {
	const { close, ...rest } = en;
	// @ts-expect-error `close` is missing
	const incomplete: Messages = rest;
	expect(close).toBe("Close");
	expect(incomplete).not.toHaveProperty("close");
});

it("un Modal bajo RegulaMessages con en nombra su X «Close»; sin proveedor, «Cerrar»", () => {
	const modal = <Modal title="Delete" onClose={() => {}} contained />;
	const { rerender } = render(<RegulaMessages messages={en}>{modal}</RegulaMessages>);
	expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
	rerender(modal);
	expect(screen.getByRole("button", { name: "Cerrar" })).toBeTruthy();
});

it.each([
	["notifications", "1 notification", "3 notifications"],
	["pollVotes", "1 vote", "3 votes"],
	["pollPeople", "1 person", "3 people"],
	["charactersLeft", "1 character left", "3 characters left"],
] as const)("en.%s en 1 y en 3", (key, one, three) => {
	const message = en[key] as (n: number) => string;
	expect([message(1), message(3)]).toEqual([one, three]);
});

it("los números de los mensajes van en inglés, y en es siguen en español", () => {
	expect([en.pollVotes(1284), en.pollVotes("1,284"), en.notifications(1_000_000)]).toEqual([
		"1,284 votes",
		"1,284 votes",
		"1,000,000 notifications",
	]);
	expect([en.rating(4.5, 5), en.table.rating(4.5)]).toEqual(["4.5 out of 5", "4.5 out of 5"]);
	expect([es.pollVotes(1284), es.rating(4.5, 5)]).toEqual(["1.284 votos", "4,5 de 5"]);
	expect([formatNumber(1284.5, 2, "en-GB"), formatNumber(1284.5, 2)]).toEqual(["1,284.50", "1.284,50"]);
});

it("la cuenta atrás concuerda con cada cifra", () => {
	expect(en.countdown(1, 2, 3, 4)).toBe("1 day, 2 hours, 3 min, 4 sec");
});

it.each([
	["resub", { months: 1 }, "Around for 1 month."],
	["gift", { amount: 5 }, "5 gifted subscriptions for the chat."],
	["raid", { amount: 1284 }, "1,284 viewers just landed."],
	["raid", { amount: 1 }, "1 viewer just landed."],
	["streak", {}, "Never misses one."],
] as const)("streamEventsEn: la frase de %s con %o", (type, event, sentence) => {
	expect(tell(streamDetail(type, event, streamEventsEn))).toBe(sentence);
});

it("un StreamAlert con streamEventsEn habla en inglés", () => {
	render(<StreamAlert type="raid" user="lucia_88" amount={1} labels={streamEventsEn} />);
	expect(screen.getByRole("status").textContent).toContain("Incoming raid");
	expect(tell(streamShort("follow", {}, streamEventsEn))).toBe("New follower");
});

it("the path of a PageHeader takes its name from `labels`", () => {
	render(
		<PageHeader
			title="Flags"
			breadcrumbs={[{ label: "Icons" }]}
			labels={{ breadcrumbs: en.breadcrumbs }}
		/>,
	);
	expect(screen.getByRole("navigation").getAttribute("aria-label")).toBe("Breadcrumbs");
});
