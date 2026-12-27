import { describe, expect, it } from "vitest";
import { ask, previousWithNews } from "../src/lib/home-mcp";
import { data } from "./mcp-fixture";

describe("the answers of the MCP server on the home", () => {
	it("are the ones of the tool, with the call as the agent writes it", () => {
		const id = data.standards.areas[0]?.rules[0]?.id ?? "";
		const { call, raw } = ask(data, "get_standard", "id", id);
		expect(call).toBe(`get_standard("${id}")`);
		expect(JSON.parse(raw).id).toBe(id);
	});

	it("the build fails if a standard or a tool of the examples is gone", () => {
		expect(() => ask(data, "get_standard", "id", "NOPE-999")).toThrow(/does not answer/);
		expect(() => ask(data, "gone", "id", "x")).toThrow(/does not answer/);
	});

	it("updates from the version with news before the last one with news", () => {
		const version = (name: string, kind: "minor" | "patch") => ({
			version: name,
			packages: [],
			url: "",
			changes: [{ kind, breaking: false, packages: [], text: "x" }],
		});
		const versions = [version("0.22.1", "patch"), version("0.22.0", "minor"), version("0.21.1", "patch")];
		expect(previousWithNews([...versions, version("0.21.0", "minor")])).toBe("0.21.0");
		expect(previousWithNews(versions)).toBe("0.21.1");
	});
});
