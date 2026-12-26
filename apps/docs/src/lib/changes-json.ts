// The public JSON `/changes.json` (spec mcp-server, «Historial en JSON»): what changed in each published version, from the
// same CHANGELOG files as `/changelog/`.
import { type ChangelogVersion, isBreaking } from "./changelog";

export function changesJson(versions: ChangelogVersion[], version: string, site: string) {
	return {
		version,
		versions: versions.map((v) => ({
			version: v.version,
			packages: v.pkgs,
			url: new URL(`/changelog/#v${v.version}`, site).href,
			changes: v.entries
				.map((e) => ({ kind: e.kind, breaking: isBreaking(e), packages: e.pkgs, text: e.text }))
				.sort((a, b) => Number(b.breaking) - Number(a.breaking)),
		})),
	};
}
