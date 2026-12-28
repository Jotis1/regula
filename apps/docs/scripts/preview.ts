// `astro preview` for the capture scripts: if none is running on its port, starts one (`bun run build` first) and returns
// how to stop it; if one is already running, uses it and leaves it alone.
import { spawn, spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

/** Two copies of the repo at the same time need a port each. */
const PORT = process.env.DOCS_PORT ?? "4321";
export const BASE = `http://127.0.0.1:${PORT}`;

const up = () =>
	fetch(BASE)
		.then((r) => r.ok)
		.catch(() => false);

/** Makes sure the preview is up and returns the function that stops it, which does nothing if this did not start it. */
export async function startPreview(): Promise<() => void> {
	if (await up()) return () => {};
	const server = spawn("bun", ["run", "preview", "--port", PORT], {
		cwd: resolve(import.meta.dirname, ".."),
		stdio: ["ignore", "ignore", "inherit"],
		shell: process.platform === "win32",
	});
	const stop = () => {
		// With `shell`, `kill()` only stops the shell on Windows and leaves the preview listening: stop the tree of the
		// PID this started, never by process name
		if (server.pid && process.platform === "win32")
			spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
		else server.kill();
	};
	for (let i = 0; i < 60 && !(await up()); i++) await sleep(500);
	if (!(await up())) {
		stop();
		throw new Error("`astro preview` does not start on its port: did you run `bun run build`?");
	}
	return stop;
}
