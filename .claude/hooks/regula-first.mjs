// Before Claude Code creates an interface file, it has to have asked Regula something in this session (AGT-013).
// A reminder and not a barrier: editing what exists does not go through here, and if this script fails, the work goes on.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const INTERFACE = /\.(tsx|jsx|astro|vue)$/i;
const TEST = /\.(test|spec)\.\w+$|[\\/](tests?|__tests__|e2e)[\\/]/i;

try {
	const { session_id, tool_name, tool_input } = JSON.parse(readFileSync(0, "utf8"));
	const mark = join(tmpdir(), `regula-first-${session_id.replace(/[^\w-]/g, "")}`);
	const path = tool_input?.file_path ?? "";
	if (tool_name.startsWith("mcp__regula__")) writeFileSync(mark, "");
	else if (INTERFACE.test(path) && !TEST.test(path) && !existsSync(path) && !existsSync(mark)) {
		// Only once per session: when the server is down there is no tool to call, and the work would never go on
		writeFileSync(mark, "");
		console.error(
			"This creates an interface file and nothing has been asked to Regula in this session. " +
				"Look for what already exists with `search`, or read the composition standards with `list_standards` " +
				"(MCP server `regula`), and create the file again. If the server is down, say so and create it anyway.",
		);
		process.exitCode = 2;
	}
} catch {}
