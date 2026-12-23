// Publicación (release.yml): publica con `npm publish --provenance` los .tgz que scripts/pack.ts dejó en `.pack/`.
// Aquí no se instala ni se construye nada: este paso tiene permiso para publicar. Con trusted publishing no hay token:
// npm usa el OIDC de GitHub Actions. Salta las versiones y las etiquetas que ya existen, así que se puede repetir.
// Uso: bun run scripts/pack.ts && bun run release [--dry-run]
import { execFileSync, spawnSync } from "node:child_process";
import { type Packed, readPacked } from "./pack.ts";

/** npm is a .cmd on Windows and needs a shell; on the runner there is none, so a file name cannot run anything. */
const shell = process.platform === "win32";

/** Orden de dependencias: react depende de tokens, y assets (que la usa para generar los iconos de app) de react: los tres en este orden. */
export const ORDER = ["@jotis-me/tokens", "@jotis-me/react", "@jotis-me/assets"];

/** Ordena para publicar y se niega a seguir si algún paquete está sin versión (0.0.0) o es desconocido. */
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

/** Git tag of a published version, with the name Changesets gives it. */
export const tagOf = ({ name, version }: Pick<Packed, "name" | "version">) => `${name}@${version}`;

function published(name: string, version: string): boolean {
	const r = spawnSync("npm", ["view", `${name}@${version}`, "version"], { encoding: "utf8", shell });
	return r.status === 0 && r.stdout.trim() === version;
}

if (import.meta.main) {
	const dryRun = process.argv.includes("--dry-run");
	const packed = readPacked();
	let plan: Packed[];
	try {
		plan = releasePlan(packed);
	} catch (e) {
		// En el ensayo se avisa y se sigue, para poder probar el resto con las versiones de ahora.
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
		const args = ["publish", tgz, "--access", "public", "--provenance", "--ignore-scripts"];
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
