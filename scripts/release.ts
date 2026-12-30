// Release (release.yml): publishes with `npm publish --provenance` the .tgz that scripts/pack.ts left in `.pack/`.
// Nothing is installed or built here: this step has permission to publish. With trusted publishing there is no token:
// npm uses the OIDC of GitHub Actions. It skips the versions and tags that already exist, so it can be repeated.
// With Node and not with Bun, which in CI comes from a cache that other jobs write.
// Usage: bun run scripts/pack.ts && node scripts/release.ts [--dry-run]
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PACKAGES, type Packed, readPacked } from "./pack.ts";

/** npm is a .cmd on Windows and needs a shell; on the runner there is none, so a file name cannot run anything. */
const shell = process.platform === "win32";

/**
 * Dependency order: react depends on tokens, and assets (which uses it to generate the app icons) on react: the three
 * in this order.
 */
export const ORDER = ["@jotis-me/tokens", "@jotis-me/react", "@jotis-me/assets"];

/** Sorts for publishing and refuses to go on if a package has no version (0.0.0) or is unknown. */
export function releasePlan(packed: Packed[]): Packed[] {
	const unknown = packed.filter((p) => !ORDER.includes(p.name));
	if (unknown.length) throw new Error(`Paquetes desconocidos: ${unknown.map((p) => p.name).join(", ")}`);
	const unversioned = packed.filter((p) => p.version === "0.0.0");
	if (unversioned.length)
		throw new Error(
			`Sin versión (0.0.0): ${unversioned.map((p) => p.name).join(", ")}. Fusiona antes el PR de versión.`,
		);
	return [...packed].sort((a, b) => ORDER.indexOf(a.name) - ORDER.indexOf(b.name));
}

/** Refuses to publish anything but what the commit says: the .tgz files come from a job that runs dependencies. */
export function checkVersions(packed: Packed[], manifests: Pick<Packed, "name" | "version">[]): void {
	const wrong = manifests.filter(
		({ name, version }) => packed.filter((p) => p.name === name && p.version === version).length !== 1,
	);
	if (wrong.length || packed.length !== manifests.length)
		throw new Error(
			`Los .tgz no son los del commit: ${(wrong.length ? wrong : packed).map((p) => tagOf(p)).join(", ")}`,
		);
}

/** Git tag of a published version, with the name Changesets gives it. */
export const tagOf = ({ name, version }: Pick<Packed, "name" | "version">) => `${name}@${version}`;

/** npm's tag of a version: the name of its suffix (`beta` for `1.0.0-beta.0`), so that `latest` stays as it is (VER-004). */
export const distTag = (version: string) => /^[\d.]+-([a-z]+)/.exec(version)?.[1] ?? "latest";

function published(name: string, version: string): boolean {
	const r = spawnSync("npm", ["view", `${name}@${version}`, "version"], { encoding: "utf8", shell });
	return r.status === 0 && r.stdout.trim() === version;
}

if (import.meta.main) {
	const dryRun = process.argv.includes("--dry-run");
	const packed = readPacked();
	const root = join(import.meta.dirname, "..");
	checkVersions(
		packed,
		PACKAGES.map((dir) => JSON.parse(readFileSync(join(root, dir, "package.json"), "utf8"))),
	);
	let plan: Packed[];
	try {
		plan = releasePlan(packed);
	} catch (e) {
		// In the dry run it warns and goes on, to be able to test the rest with the current versions.
		if (!dryRun) throw e;
		console.warn(`Aviso (ensayo): ${(e as Error).message}`);
		plan = [...packed].sort((a, b) => ORDER.indexOf(a.name) - ORDER.indexOf(b.name));
	}
	let count = 0;
	for (const { name, version, tgz } of plan) {
		if (published(name, version)) {
			console.log(`${name}@${version} ya está en npm: se salta.`);
			continue;
		}
		const args = [
			"publish",
			tgz,
			"--tag",
			distTag(version),
			"--access",
			"public",
			"--provenance",
			"--ignore-scripts",
		];
		execFileSync("npm", dryRun ? [...args, "--dry-run"] : args, { stdio: "inherit", shell });
		count++;
	}
	// Apart from `count`: if a run published and failed before tagging, the next one creates the tags
	const existing = new Set(execFileSync("git", ["tag"], { encoding: "utf8" }).split("\n"));
	const tags = plan.map(tagOf).filter((tag) => !existing.has(tag));
	if (tags.length && !dryRun) {
		for (const tag of tags) execFileSync("git", ["tag", tag], { stdio: "inherit" });
		execFileSync("git", ["push", "origin", ...tags.map((tag) => `refs/tags/${tag}`)], {
			stdio: "inherit",
		});
	}
	console.log(
		dryRun
			? `Ensayo: ${count} paquetes se publicarían y ${tags.length} etiquetas se crearían.`
			: `${count} paquetes publicados y ${tags.length} etiquetas creadas.`,
	);
}
