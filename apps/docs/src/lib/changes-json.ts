// The public JSON `/changes.json` (spec mcp-server, «Historial en JSON»): what changed in each published version, from the
// same CHANGELOG files as `/changelog/`.
import { byMajor, type ChangelogVersion, isBreaking, textIn } from "./changelog";
import { hrefIn, type Lang } from "./i18n";

export function changesJson(versions: ChangelogVersion[], version: string, site: string, lang: Lang = "es") {
	const pathOf = new Map(byMajor(versions).flatMap((m) => m.versions.map((v) => [v.version, m.path])));
	return {
		version,
		versions: versions.map((v) => ({
			version: v.version,
			packages: v.pkgs,
			url: new URL(`${hrefIn(lang, pathOf.get(v.version) ?? "")}#v${v.version}`, site).href,
			changes: v.entries
				.map((e) => ({
					kind: e.kind,
					breaking: isBreaking(e),
					packages: e.pkgs,
					text: textIn(e, lang),
				}))
				.sort((a, b) => Number(b.breaking) - Number(a.breaking)),
		})),
	};
}
