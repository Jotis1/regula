import { describe, expect, it } from "vitest";
import { dateOrder, dateToIso, dateToText, maskDate, readDate } from "../src/internal/date-text.js";

const ES = dateOrder("es-ES");
const US = dateOrder("en-US");
const type = (keys: string, order = ES, time = false) =>
	[...keys].reduce((text, key) => maskDate(text + key, order, time), "");

describe("date typed by hand", () => {
	it("takes the order and the separator from the language", () => {
		expect(ES).toEqual({ parts: ["day", "month", "year"], separator: "/" });
		expect(US).toEqual({ parts: ["month", "day", "year"], separator: "/" });
		expect(dateOrder("de-DE")).toEqual({ parts: ["day", "month", "year"], separator: "." });
		expect(dateOrder("sv-SE")).toEqual({ parts: ["year", "month", "day"], separator: "-" });
	});

	it.each([
		["14031989", "14/03/1989"],
		["14/3/1989", "14/03/1989"],
		["140319891", "14/03/1989"],
		["1403", "14/03"],
		["hola", ""],
	])("typing %s shows %s", (keys, text) => expect(type(keys)).toBe(text));

	it.each([
		["160420281030", "16/04/2028, 10:30"],
		["16/4/2028 10:30", "16/04/2028, 10:30"],
		["16/04/2028, 9:05", "16/04/2028, 09:05"],
	])("typing %s with a time shows %s", (keys, text) => expect(type(keys, ES, true)).toBe(text));

	it.each(["14/03/1989", "14.3.1989", "14-3-1989", "14 03 1989", "1989-03-14"])("pastes %s", (text) =>
		expect(maskDate(text, ES, false)).toBe("14/03/1989"),
	);

	it("pastes an ISO date with its time, in the order of the language", () => {
		expect(maskDate("2028-04-16T10:30", ES, true)).toBe("16/04/2028, 10:30");
		expect(maskDate("1989-03-14", US, false)).toBe("03/14/1989");
		expect(type("03141989", US)).toBe("03/14/1989");
	});

	it.each([
		["14/03/1989", null],
		["1/3/1989", null],
		["14031989", null],
		["29/02/2024", null],
		["29/02/2023", "date"],
		["31/02/1989", "date"],
		["14/13/1989", "date"],
		["143/03/1989", "date"],
		["14/03/0089", "date"],
		["14/03/19891", "date"],
		["14/03/89", "incomplete"],
		["14/03", "incomplete"],
		["", "incomplete"],
	])("reads %s: problem %s", (text, problem) => expect(readDate(text, ES, false).problem).toBe(problem));

	it("reads the time, and keeps the day when only the time is missing", () => {
		expect(readDate("16/04/2028, 9:05", ES, true)).toEqual({
			date: new Date(2028, 3, 16),
			time: "09:05",
			problem: null,
		});
		expect(readDate("16/04/2028", ES, true)).toMatchObject({
			date: new Date(2028, 3, 16),
			problem: "incomplete",
		});
		expect(readDate("16/04/2028, 24:00", ES, true).problem).toBe("time");
		expect(readDate("16/04/2028, 10:3", ES, true).problem).toBe("incomplete");
	});

	it("writes text and ISO with the local day", () => {
		expect(dateToText(new Date(1989, 2, 14), null, US)).toBe("03/14/1989");
		expect(dateToText(null, null, ES)).toBe("");
		expect(dateToIso(new Date(1989, 2, 14), null)).toBe("1989-03-14");
		expect(dateToIso(new Date(2028, 3, 16), "10:30")).toBe("2028-04-16T10:30");
	});
});
