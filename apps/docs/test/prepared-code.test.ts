import { describe, expect, it } from "vitest";
import type { Tweak } from "../src/lib/playground";
import { STARTS } from "../src/lib/playground-of";

const modules = import.meta.glob<{ tweaks?: Record<string, Tweak> }>("../src/features/playground/*.tsx", {
	eager: true,
});

describe("the prepared code of the examples", () => {
	it("starts and ends at the same level: the example adds the indent of its place", () => {
		const wrong: string[] = [];
		const look = (name: string, tweaks: Record<string, Tweak> = {}) => {
			for (const [prop, tweak] of Object.entries(tweaks))
				if (tweak.kind === "content")
					for (const { label, code } of tweak.options)
						if (/\n\t.*$/.test(code)) wrong.push(`${name}.${prop} «${label}»`);
		};
		for (const [file, module] of Object.entries(modules))
			look(file.split("/").at(-1) as string, module.tweaks);
		for (const [name, start] of Object.entries(STARTS)) look(name, start.tweaks);
		expect(wrong).toEqual([]);
	});
});
