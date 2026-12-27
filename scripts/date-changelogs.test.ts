import { expect, it } from "bun:test";
import { dateNewVersions } from "./date-changelogs";

const before = "# @jotis-me/react\n\n## 0.22.0\n\n### Minor Changes\n\n- abc1234: One.\n";

it("dates only the version that has just been added", () => {
	const added = "## 0.23.0\n\n### Patch Changes\n\n- def5678: Two.\n\n";
	const after = before.replace("## 0.22.0", `${added}## 0.22.0`);
	expect(dateNewVersions(before, after, "2027-01-05")).toBe(
		after.replace("## 0.23.0", "## 0.23.0\n\n2027-01-05"),
	);
});

it("with no new version, nothing changes", () => {
	expect(dateNewVersions(before, before, "2027-01-05")).toBe(before);
});
