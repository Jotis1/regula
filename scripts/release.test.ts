import { describe, expect, it } from "bun:test";
import { releasePlan } from "./release";

const packed = (name: string, version = "1.2.3") => ({ name, version, tgz: `${name}.tgz` });

describe("releasePlan", () => {
	it("orders by dependency, and refuses a package without version or one it does not know", () => {
		const plan = releasePlan([
			packed("@jotis-me/assets"),
			packed("@jotis-me/react"),
			packed("@jotis-me/tokens"),
		]);
		expect(plan.map((p) => p.name)).toEqual(["@jotis-me/tokens", "@jotis-me/react", "@jotis-me/assets"]);
		expect(() => releasePlan([packed("@jotis-me/tokens", "0.0.0")])).toThrow("0.0.0");
		expect(() => releasePlan([packed("@jotis-me/other")])).toThrow("@jotis-me/other");
	});
});
