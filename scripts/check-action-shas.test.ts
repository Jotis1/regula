import { describe, expect, it } from "bun:test";
import { actionProblems } from "./check-action-shas";

const REAL = "0c5077e51419868618aeaa5fe8019c62421857d6";
const OTHER = "a45c4d594aa4e2c509dc14a9f2b3b67ba3780d0d";
const commitOf = (repo: string, tag: string) =>
	repo === "oven-sh/setup-bun" && tag === "v2.2.0" ? REAL : null;
const problems = (line: string) => actionProblems({ "ci.yml": `steps:\n    - ${line}\n` }, commitOf);

describe("actions pinned by SHA (SEC-007)", () => {
	it("accepts the SHA of its version, also in a folder of the repository, and an action by tag", () => {
		expect(problems(`uses: oven-sh/setup-bun@${REAL} # v2.2.0`)).toEqual([]);
		expect(problems(`uses: oven-sh/setup-bun/sub@${REAL} # v2.2.0`)).toEqual([]);
		expect(problems("uses: actions/checkout@v7")).toEqual([]);
	});

	it("rejects the SHA of another code, a version that does not exist and a SHA without version", () => {
		expect(problems(`uses: oven-sh/setup-bun@${OTHER} # v2.2.0`)).toEqual([
			`ci.yml (SEC-007): \`oven-sh/setup-bun\` is pinned to ${OTHER}, but its v2.2.0 is ${REAL}`,
		]);
		expect(problems(`uses: oven-sh/setup-bun@${REAL} # v9.9.9`)[0]).toContain("not in the repository");
		expect(problems(`uses: oven-sh/setup-bun@${REAL}`)[0]).toContain("has no version");
		expect(problems(`{ uses: oven-sh/setup-bun@${REAL} }`)[0]).toContain("has no version");
	});
});
