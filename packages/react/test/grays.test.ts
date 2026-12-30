// One family of greys, the `zinc` of Tailwind (spec design-tokens): a `neutral` one next to them looks brown.
import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { expect, it } from "vitest";

const NEUTRAL =
	/#(?:f5f5f5|e5e5e5|d4d4d4|a1a1a1|a3a3a3|737373|525252|404040|262626|171717|0a0a0a)(?![0-9a-f])/gi;
/** Greys that are not ours, or that are shown on purpose. */
const ALLOWED: Record<string, string> = {
	"ColorPicker.tsx": "its palette offers the five families of greys",
	"SocialButton.tsx": "the black of Apple and X",
};
const src = join(import.meta.dirname, "../src");
const tokens = join(import.meta.dirname, "../../tokens/src/tokens.json");

it("no `neutral` grey is left in the tokens or in the components", () => {
	const files = readdirSync(src, { recursive: true, encoding: "utf8" })
		.filter((f) => /\.tsx?$/.test(f) && !(basename(f) in ALLOWED))
		.map((f) => join(src, f));
	const found = [...files, tokens].flatMap((f) =>
		[...readFileSync(f, "utf8").matchAll(NEUTRAL)].map(([hex]) => `${f}: ${hex}`),
	);
	expect(found).toEqual([]);
});
