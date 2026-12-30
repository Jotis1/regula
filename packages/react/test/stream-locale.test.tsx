import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import { ChatBox, StreamAlert, StreamEvents, StreamGoal, StreamPoll, StreamStatus } from "../src/index.js";

// Intl puts hard spaces around the units
const text = (ui: ReactElement) => render(ui).container.textContent?.replace(/\u00a0/g, " ") ?? "";

const cases: [string, (locale?: string) => ReactElement, es: string[], en: string[]][] = [
	[
		"StreamAlert",
		(locale) => <StreamAlert type="raid" user="Zed" amount={1284} locale={locale} />,
		["1.284"],
		["1,284"],
	],
	[
		"StreamAlert, money",
		(locale) => <StreamAlert type="donation" user="Zed" amount={5} locale={locale} />,
		["5,00 €"],
		["€5.00"],
	],
	[
		"StreamEvents",
		(locale) => <StreamEvents items={[{ type: "raid", user: "Zed", amount: 1284 }]} locale={locale} />,
		["1.284"],
		["1,284"],
	],
	[
		"StreamGoal",
		(locale) => <StreamGoal label="Subs" current={1284} goal={2568} locale={locale} />,
		["1.284", "2.568", "50 %"],
		["1,284", "2,568", "50%"],
	],
	[
		"StreamGoal, money",
		(locale) => <StreamGoal label="Fund" current={50.3} goal={100} currency="EUR" locale={locale} />,
		["50,30 €", "100,00 €"],
		["€50.30", "€100.00"],
	],
	[
		"StreamPoll",
		(locale) => (
			<StreamPoll
				title="Now?"
				options={[{ id: 1, label: "Yes", votes: 1284 }]}
				labels={locale ? { votes: (n) => `${n} votes` } : undefined}
				locale={locale}
			/>
		),
		["100 %", "1.284"],
		["100%", "1,284"],
	],
	["StreamStatus", (locale) => <StreamStatus viewers={1284} locale={locale} />, ["1.284"], ["1,284"]],
	[
		"ChatBox",
		(locale) => (
			<ChatBox
				messages={[{ type: "superChat", user: "Zed", text: "Hi", amount: 20 }]}
				locale={locale}
			/>
		),
		["20,00 €"],
		["€20.00"],
	],
];

describe("the figures of the stream follow `locale`, and without it they are in Spanish", () => {
	it.each(cases)("%s", (_, ui, es, en) => {
		const spanish = text(ui());
		for (const figure of es) expect(spanish).toContain(figure);
		const english = text(ui("en-GB"));
		for (const figure of en) expect(english).toContain(figure);
		for (const figure of es) expect(english).not.toContain(figure);
	});
});
