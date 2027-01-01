// The hook that asks for a look at Regula before creating an interface file (spec engineering-standards, «Un aviso antes
// de crear interfaz sin consultar»). It runs as Claude Code runs it: the event through stdin, and 2 stops the tool.
import { afterAll, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const HOOK = join(import.meta.dir, "../.claude/hooks/regula-first.mjs");
const dir = mkdtempSync(join(tmpdir(), "regula-first-test-"));
afterAll(() => rmSync(dir, { recursive: true, force: true }));

function run(input: string) {
	// The marks go to a folder of the test, not to the real one
	const env = { ...process.env, TMPDIR: dir, TEMP: dir, TMP: dir };
	const { exitCode, stderr } = Bun.spawnSync(["bun", HOOK], { stdin: Buffer.from(input), env });
	return { exitCode, message: stderr.toString() };
}
const write = (session_id: string, file: string) =>
	run(JSON.stringify({ session_id, tool_name: "Write", tool_input: { file_path: join(dir, file) } }));

test("a new screen without asking Regula is stopped, and the message says how to go on", () => {
	const { exitCode, message } = write("new", "Screen.tsx");
	expect(exitCode).toBe(2);
	expect(message).toContain("`search`");
	expect(message).toContain("`list_standards`");
});

test.each(["PostToolUse", "PostToolUseFailure"])(
	"after a call to Regula the file is created, and only in that session (%s)",
	(hook_event_name) => {
		const session_id = `asked-${hook_event_name}`;
		run(
			JSON.stringify({ session_id, hook_event_name, tool_name: "mcp__regula__search", tool_input: {} }),
		);
		expect(write(session_id, "Screen.tsx").exitCode).toBe(0);
		expect(write(`not-${session_id}`, "Screen.tsx").exitCode).toBe(2);
	},
);

test("it stops only once per session: with the server down there is no tool to call", () => {
	expect(write("down", "Screen.tsx").exitCode).toBe(2);
	expect(write("down", "Screen.tsx").exitCode).toBe(0);
});

test("what exists, a test and what is not interface go through", () => {
	writeFileSync(join(dir, "Existing.tsx"), "");
	for (const file of ["Existing.tsx", "screen.test.tsx", "e2e/screen.tsx", "data.ts", "notes.md"])
		expect([file, write("other", file).exitCode]).toEqual([file, 0]);
});

test("if the hook does not understand the event, the work goes on", () => {
	expect(run("not json").exitCode).toBe(0);
	expect(run("{}").exitCode).toBe(0);
});
