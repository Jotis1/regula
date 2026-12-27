// The public JSON `/changes.json` (spec mcp-server, «Historial en JSON»): what changed in each published version, from the
// same CHANGELOG files as `/changelog/`.
import { byMajor, type ChangelogVersion, isBreaking } from "./changelog";

export function changesJson(versions: ChangelogVersion[], version: string, site: string) {
	const pathOf = new Map(byMajor(versions).flatMap((m) => m.versions.map((v) => [v.version, m.path])));
	return {
		version,
		versions: versions.map((v) => ({
			version: v.version,
			packages: v.pkgs,
			url: new URL(`${pathOf.get(v.version)}#v${v.version}`, site).href,
			changes: v.entries
				.map((e) => ({ kind: e.kind, breaking: isBreaking(e), packages: e.pkgs, text: e.text }))
				.sort((a, b) => Number(b.breaking) - Number(a.breaking)),
		})),
	};
}
