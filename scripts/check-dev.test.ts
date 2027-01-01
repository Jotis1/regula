// biome-ignore-all lint/suspicious/noTemplateCurlyInString: the fixtures hold GitHub Actions expressions, not templates
import { describe, expect, it } from "bun:test";
import {
	agentProblems,
	changesetProblems,
	codeProblems,
	dependencyProblems,
	designProblems,
	devProblems,
	docProblems,
	exceptionProblems,
	featureProblems,
	handmadeProblems,
	iconLibraryProblems,
	inTypographyScope,
	jsdocProblems,
	nestedAgentProblems,
	type Repo,
	routeProblems,
	securityProblems,
	sourceProblems,
	stackProblems,
	structureProblems,
	suppressionProblems,
	TS_FLAGS,
	testingProblems,
	typographyProblems,
	type Workspace,
} from "./check-dev";

const FLAGS = Object.fromEntries(TS_FLAGS.map((f) => [f, true]));
const BIOME = {
	vcs: { enabled: true, clientKind: "git", useIgnoreFile: true },
	formatter: { indentStyle: "tab", indentWidth: 4, lineWidth: 110 },
	linter: {
		rules: {
			preset: "recommended",
			suspicious: {
				noExplicitAny: "error",
				noTsIgnore: "error",
				noFocusedTests: "error",
				noSkippedTests: "error",
				noConsole: { level: "error", options: { allow: ["error", "warn"] } },
			},
			style: {
				noEnum: "error",
				noNonNullAssertion: "error",
				noDefaultExport: "error",
				useImportType: "error",
				useFilenamingConvention: { level: "error", options: { filenameCases: ["kebab-case"] } },
			},
			performance: { noReExportAll: "error", noNamespaceImport: "error" },
			security: { noDangerouslySetInnerHtml: "error", noGlobalEval: "error" },
		},
	},
	javascript: { formatter: { quoteStyle: "double", semicolons: "always" } },
	assist: { actions: { source: { organizeImports: "on" } } },
};
const SHA = "0c5077e51419868618aeaa5fe8019c62421857d6";
const UPDATE = {
	schedule: { interval: "weekly" },
	groups: { "minor-patch": { "update-types": ["minor", "patch"] } },
	"commit-message": { prefix: "build", include: "scope" },
};

const lib = (): Workspace => ({
	dir: "packages/lib",
	pkg: {
		name: "@jotis-me/lib",
		scripts: { typecheck: "tsc --noEmit" },
		sideEffects: false,
		dependencies: { clsx: "^2.1.1", "@untitledui/icons": "0.0.23" },
		peerDependencies: { react: "^19.3.1" },
		devDependencies: { typescript: "^7.0.2" },
	},
	published: true,
	app: false,
	compilerOptions: { ...FLAGS, module: "nodenext", moduleResolution: "nodenext" },
	readme: "# lib\n\nGuide: https://regula.jotis.me",
	hasVercelJson: false,
});
const site = (): Workspace => ({
	dir: "apps/site",
	pkg: {
		name: "me.jotis.site",
		private: true,
		scripts: { typecheck: "astro check" },
		engines: { node: "24.x" },
		dependencies: { astro: "^7" },
		devDependencies: { "@astrojs/check": "^0.9.12", typescript: "^6" },
	},
	published: false,
	app: true,
	compilerOptions: { ...FLAGS },
	readme: null,
	hasVercelJson: true,
});

/** A repo that follows every rule; each test breaks one thing. */
const good = (): Repo => ({
	rootPkg: {
		packageManager: "bun@1.4.3",
		scripts: { build: "turbo run build", typecheck: "turbo run typecheck", test: "turbo run test" },
		devDependencies: { typescript: "^7.0.2" },
		trustedDependencies: [],
		workspaces: ["packages/*", "apps/*"],
	},
	lockfiles: ["bun.lock"],
	foreignConfigs: [],
	biome: structuredClone(BIOME),
	workflows: [
		{
			path: ".github/workflows/ci.yml",
			workflow: {
				permissions: { contents: "read" },
				jobs: {
					checks: {
						steps: [
							{
								uses: `oven-sh/setup-bun@${SHA}`,
								with: { "bun-version-file": "package.json" },
							},
							{ uses: "actions/checkout@v7" },
							{ run: "bun install --frozen-lockfile" },
							{ run: "bunx biome ci --error-on-warnings ." },
							{ name: "Publish", run: "npm publish --provenance" },
						],
					},
				},
			},
			text: `jobs:\n    checks:\n        steps:\n            - uses: actions/checkout@v7\n            - uses: oven-sh/setup-bun@${SHA} # v2.2.0\n            - run: npm publish --provenance\n`,
		} as Repo["workflows"][number],
	],
	dependabot: {
		version: 2,
		updates: [
			{ "package-ecosystem": "bun", ...UPDATE },
			{ "package-ecosystem": "github-actions", ...UPDATE },
		],
	},
	rootReadme:
		"# Repo\n\n```sh\nbun install\nbun run build\nbun run --cwd apps/site dev\nbun run test\n```\n",
	workspaces: [lib(), site()],
	sources: [],
	texts: [],
	files: ["SECURITY.md", "apps/site/src/pages/index.astro", "packages/lib/src/index.ts"],
	gitignore: "node_modules/\n.env\n.env.*\n!.env.example\n.claude/settings.local.json\n",
	standards: [
		{ id: "LOC-003", kind: "review" },
		{ id: "SEO-001", kind: "test" },
	],
	standardsExceptions: null,
	agentsMd:
		"# Repo\n\nGuide: https://regula.jotis.me\n\n```sh\nbun install\nbun run build\nbun run --cwd apps/site dev\nbun run test\n```\n",
	claudeMd: "@AGENTS.md\n",
	mcpJson: JSON.stringify({ mcpServers: { regula: { type: "http", url: "https://regula.jotis.me/mcp" } } }),
	claudeSettings: JSON.stringify({ permissions: { deny: ["Read(**/.env)", "Read(**/.env.*)"] } }),
	nestedAgents: [],
});

const withWorkspace = (repo: Repo, dir: string, change: (w: Workspace) => void): Repo => {
	const copy = structuredClone(repo);
	const w = copy.workspaces.find((x) => x.dir === dir);
	if (!w) throw new Error(`no workspace ${dir}`);
	change(w);
	return copy;
};
const rules = (problems: string[]) => problems.map((p) => /\((\w+-\d+)\)/.exec(p)?.[1]);

describe("check-dev", () => {
	it("accepts a repo that follows the standards", () => {
		expect(devProblems(good())).toEqual([]);
	});

	describe("stack", () => {
		it("rejects an app built with neither Next nor Astro (STK-001)", () => {
			const repo = withWorkspace(good(), "apps/site", (w) => {
				w.pkg.dependencies = { vite: "^7" };
				w.pkg.devDependencies = {};
			});
			expect(stackProblems(repo).join("\n")).toContain("apps/site/package.json (STK-001)");
		});

		it("rejects Bun without an exact version, another lockfile and a setup-bun without the version file (STK-002)", () => {
			const repo = good();
			repo.rootPkg.packageManager = "bun@^1.4";
			repo.lockfiles.push("package-lock.json");
			const step = (repo.workflows[0] as Repo["workflows"][number]).workflow.jobs?.checks?.steps?.[0];
			if (step) (step as { with?: unknown }).with = {};
			const problems = stackProblems(repo);
			expect(problems.filter((p) => p.includes("STK-002"))).toHaveLength(3);
			expect(problems.join("\n")).toContain("package-lock.json (STK-002)");
		});

		it("rejects ESLint and Prettier, as dependency or as config (STK-003)", () => {
			const repo = withWorkspace(good(), "apps/site", (w) => {
				w.pkg.devDependencies = { ...w.pkg.devDependencies, prettier: "^3" };
			});
			repo.foreignConfigs.push(".eslintrc.json");
			const problems = stackProblems(repo);
			expect(problems.join("\n")).toContain("apps/site/package.json (STK-003)");
			expect(problems.join("\n")).toContain(".eslintrc.json (STK-003)");
		});

		it("rejects a missing piece of the Biome block, a rule in warn and a Biome step without the flag (STK-004)", () => {
			const missing = good();
			delete (missing.biome.linter as { rules: Record<string, unknown> }).rules.performance;
			expect(stackProblems(missing).join("\n")).toContain("`linter.rules.performance.noReExportAll`");

			const warn = good();
			(warn.biome.linter as { rules: { style: Record<string, unknown> } }).rules.style.noEnum = "warn";
			expect(stackProblems(warn).join("\n")).toContain('is "warn"');

			const flag = good();
			const steps = (flag.workflows[0] as Repo["workflows"][number]).workflow.jobs?.checks?.steps;
			if (steps?.[2]) steps[2].run = "bunx biome ci .";
			expect(stackProblems(flag).join("\n")).toContain("without `--error-on-warnings`");
		});

		it("does not take the options of a rule for a rule in warn (STK-004)", () => {
			expect(stackProblems(good()).join("\n")).not.toContain('is "warn"');
		});

		it("rejects an indent with spaces or of another width (STK-004)", () => {
			const spaces = good();
			(spaces.biome.formatter as Record<string, unknown>).indentStyle = "space";
			expect(stackProblems(spaces).join("\n")).toMatch(
				/biome\.json \(STK-004\).*`formatter\.indentStyle`/,
			);

			const width = good();
			(width.biome.formatter as Record<string, unknown>).indentWidth = 2;
			expect(stackProblems(width).join("\n")).toContain("`formatter.indentWidth`");
		});

		it("rejects a root script that does not call Turbo (STK-005)", () => {
			const repo = good();
			(repo.rootPkg.scripts as Record<string, string>).test = "bun test";
			expect(rules(stackProblems(repo))).toEqual(["STK-005"]);
		});

		it("does not ask a repo of one app, without workspaces, for Turbo (STK-005)", () => {
			const repo = good();
			repo.rootPkg.workspaces = undefined;
			(repo.rootPkg.scripts as Record<string, string>).test = "bun test";
			expect(stackProblems(repo)).toEqual([]);
		});

		it("rejects a deployed app without engines.node (STK-006)", () => {
			const repo = withWorkspace(good(), "apps/site", (w) => {
				w.pkg.engines = undefined;
			});
			expect(rules(stackProblems(repo))).toEqual(["STK-006"]);
		});

		it("rejects a repo without Dependabot, or with it not weekly, grouped and with the build prefix (STK-007)", () => {
			const none = good();
			none.dependabot = null;
			expect(stackProblems(none).filter((p) => p.includes("STK-007"))).toHaveLength(2);

			const loose = good();
			const bun = (loose.dependabot as { updates: Record<string, unknown>[] }).updates[0] ?? {};
			bun.schedule = { interval: "daily" };
			bun.groups = {};
			bun["commit-message"] = { prefix: "chore" };
			expect(stackProblems(loose).filter((p) => p.includes("STK-007"))).toHaveLength(3);
		});
	});

	describe("code", () => {
		it("rejects a tsconfig that misses a flag (COD-001)", () => {
			for (const flag of TS_FLAGS) {
				const repo = withWorkspace(good(), "apps/site", (w) => {
					w.compilerOptions = { ...FLAGS, [flag]: undefined };
				});
				expect(codeProblems(repo).join("\n")).toContain(
					`apps/site/tsconfig.json (COD-001): \`${flag}\``,
				);
			}
		});

		it("rejects a workspace with a tsconfig and no typecheck script (COD-002)", () => {
			const repo = withWorkspace(good(), "packages/lib", (w) => {
				w.pkg.scripts = {};
			});
			expect(rules(codeProblems(repo))).toEqual(["COD-002"]);
		});

		it("skips a workspace without tsconfig", () => {
			const repo = withWorkspace(good(), "packages/lib", (w) => {
				w.compilerOptions = null;
				w.pkg.scripts = {};
			});
			expect(codeProblems(repo)).toEqual([]);
		});

		it("rejects a published package that does not compile with NodeNext (COD-007)", () => {
			const repo = withWorkspace(good(), "packages/lib", (w) => {
				w.compilerOptions = { ...FLAGS, module: "esnext", moduleResolution: "bundler" };
			});
			expect(rules(codeProblems(repo))).toEqual(["COD-007"]);
		});

		it("does not ask an app for NodeNext", () => {
			expect(codeProblems(good()).join("\n")).not.toContain("COD-007");
		});
	});

	describe("design rules a search can see (TYP-003, COL-001, ICN-002)", () => {
		const rulesOf = (path: string, text: string) =>
			designProblems({ path, text }).map((p) => /\((\w+-\d+)\)/.exec(p)?.[1]);

		it("a text size by hand fails in the web and in the package; a colour, only in the web", () => {
			const text = '<p class="text-[13px] bg-[#ff0000]">x</p>';
			expect(rulesOf("apps/docs/src/components/A.astro", text)).toEqual(["TYP-003", "COL-001"]);
			// The package has its own check of colours, `check:colors`
			expect(rulesOf("packages/react/src/components/Avatar.tsx", text)).toEqual(["TYP-003"]);
			expect(rulesOf("examples/next/src/app/page.tsx", text)).toEqual([]);
			expect(
				rulesOf("apps/docs/src/components/A.astro", '<p class="text-sm text-[0.875em]">x</p>'),
			).toEqual([]);
			// The examples of a rule done wrong break it on purpose
			expect(rulesOf("apps/docs/src/components/standards/visuals/typography.tsx", text)).toEqual([]);
		});

		it("a class of Tailwind's palette fails in the web; a token with a color in its name does not", () => {
			const web = (c: string) => rulesOf("apps/docs/src/components/A.tsx", `<p className="${c}">x</p>`);
			for (const c of ["bg-blue-600", "hover:text-gray-500/50", "bg-white", "border-black"])
				expect(web(c), c).toEqual(["COL-001"]);
			for (const c of ["bg-utility-blue-600", "text-white", "text-fg-white", "bg-alpha-white/10"])
				expect(web(c), c).toEqual([]);
		});

		it("a size by hand passes only with its reason next to it", () => {
			const path = "packages/react/src/components/StreamScene.tsx";
			const size = 'const A = "text-[13px]";';
			expect(rulesOf(path, `// regula-ignore TYP-003: a drawing\n${size}`)).toEqual([]);
			expect(rulesOf(path, `// regula-ignore TYP-003: a drawing\r\n${size}`)).toEqual([]);
			expect(rulesOf(path, `// regula-ignore TYP-003: a drawing\n${size}\n${size}`)).toEqual([
				"TYP-003",
			]);
			expect(rulesOf(path, `// regula-ignore-all TYP-003: a canvas\n\n${size}\n${size}`)).toEqual([]);
			expect(rulesOf(path, `// regula-ignore CNT-007: another rule\n${size}`)).toEqual(["TYP-003"]);
			expect(rulesOf(path, `// regula-ignore TYP-003:\n${size}`)).toEqual(["TYP-003"]);
			expect(sourceProblems({ path, text: "{/* regula-ignore TYP-003 */}" }).join()).toContain(
				"needs a reason",
			);
			expect(sourceProblems({ path, text: "{/* regula-ignore TYP-003: a drawing */}" })).toEqual([]);
		});

		it("a line icon above 24 px fails; an app icon or an avatar of that size does not", () => {
			const head = 'import { File04, Play as Go } from "@untitledui/icons";\n';
			const path = "packages/react/src/components/Table.tsx";
			expect(rulesOf(path, `${head}<File04 size={32} />`)).toEqual(["ICN-002"]);
			expect(rulesOf(path, `${head}<Go className="x" size={28} />`)).toEqual(["ICN-002"]);
			expect(rulesOf(path, `${head}<File04 size={24} /><AppIcon size={48} />`)).toEqual([]);
		});
	});

	describe("pieces of Regula written by hand (AGT-013)", () => {
		const rulesOf = (path: string, text: string) =>
			handmadeProblems({ path, text }).map((p) => /\((\w+-\d+)\)/.exec(p)?.[1]);

		it("a piece that Regula has fails if it is written by hand, and the message names the component", () => {
			const page = "apps/docs/src/pages/changelog.astro";
			const [problem] = handmadeProblems({ path: page, text: '<div>\n\t<details open class="group">' });
			expect(problem).toContain(`${page}:2 (AGT-013)`);
			expect(problem).toContain("Disclosure");
			for (const tag of ["dialog", "table", "select", "textarea", "input", "progress", "meter"])
				expect([tag, rulesOf("examples/next/src/app/page.tsx", `<${tag}\n\tid="a"`)]).toEqual([
					tag,
					["AGT-013"],
				]);
			// The package is the one that makes the pieces, and a test writes what it needs
			expect(rulesOf("packages/react/src/components/Disclosure.tsx", "<details>")).toEqual([]);
			expect(rulesOf("apps/docs/src/lib/a.test.tsx", "<details>")).toEqual([]);
		});

		it("a hidden input, a component, a type and a comment are not a piece by hand", () => {
			const path = "apps/docs/src/components/A.astro";
			for (const text of [
				'<input type="hidden" name="id" />',
				'<input\n\tname="id"\n\ttype="hidden"\n/>',
				"<Table columns={columns} />",
				"useRef<HTMLInputElement>(null)",
				"// `<details>` from the server",
				"{/* paints a <table> inside */}",
				"/**\n * With the submenus as <details>\n */",
				"<!-- a <dialog> -->",
			])
				expect([text, rulesOf(path, text)]).toEqual([text, []]);
			// A URL is not a comment
			expect(rulesOf(path, '<a href="https://a.es">a</a><details>')).toEqual(["AGT-013"]);
		});

		it("a piece by hand passes only with its reason next to it", () => {
			const path = "apps/docs/src/components/A.tsx";
			expect(rulesOf(path, "{/* regula-ignore AGT-013: a print page */}\n<table>")).toEqual([]);
			expect(rulesOf(path, "{/* regula-ignore AGT-013 */}\n<table>")).toEqual(["AGT-013"]);
		});
	});

	describe("rules a search can see in any source", () => {
		const rulesOf = (text: string, path = "apps/docs/src/lib/a.ts") =>
			sourceProblems({ path, text }).map((p) => /\((\w+-\d+)\)/.exec(p)?.[1]);

		it("asks every format for its locale (LOC-002)", () => {
			for (const bad of [
				"n.toLocaleString()",
				"d.toLocaleDateString(undefined, { month: 'long' })",
				"new Intl.NumberFormat()",
				"new Intl.DateTimeFormat(undefined, o)",
				'n.toFixed(2).replace(".", ",")',
				'`${String(n).replace(".", ",")}:1`',
			])
				expect(rulesOf(bad), bad).toEqual(["LOC-002"]);
			for (const good of [
				'n.toLocaleString("es-ES")',
				"new Intl.NumberFormat(locale)",
				"Intl.DateTimeFormat().resolvedOptions().timeZone",
				// What the user typed, before it is read as a number
				'text.replace(".", ",")',
			])
				expect(rulesOf(good), good).toEqual([]);
		});

		it("rejects Math.random in an identifier or a key, and not in a drawing (SEC-014)", () => {
			for (const bad of [
				"const a = Math.random().toString(36);",
				"const userId = `u${Math.random()}`;",
				"{ id: Math.random() }",
				"token = Math.random() * 1e9;",
			])
				expect(rulesOf(bad), bad).toEqual(["SEC-014"]);
			for (const good of ["const x = Math.random() * width;", "const valid = Math.random() > 0.5;"])
				expect(rulesOf(good), good).toEqual([]);
		});

		it("rejects an emoji, and not a sign that is text (CNT-007)", () => {
			expect(rulesOf('"Guardado \u{1F389}"')).toEqual(["CNT-007"]);
			expect(rulesOf('"\u2764\uFE0F"')).toEqual(["CNT-007"]);
			expect(rulesOf('"© 2026, 24×24 → 1.284 € ✓"')).toEqual([]);
		});

		it("rejects the dots of a secret typed by hand (CMP-017)", () => {
			for (const bad of ['"••••••"', "<code>sk_••••1234</code>", 'const a = "***";'])
				expect(rulesOf(bad), bad).toEqual(["CMP-017"]);
			for (const good of ['"a • b"', "/*** a comment ***/", '"src/**/*.ts"', "a ** b"])
				expect(rulesOf(good), good).toEqual([]);
		});

		it("leaves out the tests and the examples of a rule done wrong", () => {
			for (const path of [
				"packages/react/test/a.test.tsx",
				"apps/docs/e2e/a.spec.ts",
				"apps/docs/src/components/standards/visuals/components.tsx",
			])
				expect(rulesOf('"••••••"', path), path).toEqual([]);
		});
	});

	describe("features apart (STR-005)", () => {
		const check = (from: string) =>
			featureProblems({
				path: "apps/docs/src/features/mcp/lib/rank.ts",
				text: `import { a } from "${from}";`,
			});

		it("rejects an import from another feature, relative or with an alias", () => {
			for (const from of ["../../search/entries", "@/features/search/entries", "~/features/search"])
				expect(check(from), from).toHaveLength(1);
			expect(
				featureProblems({ path: "src/a/src/features/mcp/a.ts", text: 'await import("../search/a")' }),
			).toHaveLength(1);
		});

		it("accepts its own files, what is shared and a package", () => {
			for (const from of [
				"./fold",
				"../tools",
				"../../../lib/fold",
				"@/lib/fold",
				"@/features/mcp/a",
				"zod",
			])
				expect(check(from), from).toEqual([]);
		});
	});

	describe("routes in English (LNG-004)", () => {
		it("rejects a route in Spanish, in Astro and in Next", () => {
			for (const path of [
				"apps/docs/src/pages/directo.astro",
				"apps/docs/src/pages/components/[slug]/composiciones.astro",
				"apps/web/src/pages/precios/index.astro",
				"examples/next/src/app/nueva-factura/page.tsx",
				"apps/web/app/(site)/configuracion/page.tsx",
			])
				expect(routeProblems([path]), path).toHaveLength(1);
		});

		it("accepts English, dynamic parts, groups and what is not a route", () => {
			expect(
				routeProblems([
					"apps/docs/src/pages/index.astro",
					"apps/docs/src/pages/live.astro",
					"apps/docs/src/pages/standards.json.ts",
					"apps/docs/src/pages/icons/svg/[kind]/[name].svg.ts",
					"examples/next/src/app/(tienda)/images/page.tsx",
					"examples/next/src/app/interactive/borrar-gasto.tsx",
					"examples/next/src/app/images/mesa.webp",
					"apps/docs/src/components/directo.astro",
				]),
			).toEqual([]);
		});
	});

	describe("one library of icons (ICN-001)", () => {
		const check = (dependencies: Record<string, string>) =>
			iconLibraryProblems({
				rootPkg: {},
				workspaces: [{ ...(good().workspaces[0] as never), pkg: { dependencies } }],
			} as never);

		it("rejects any other library", () => {
			for (const name of [
				"lucide-react",
				"react-icons",
				"@heroicons/react",
				"@fortawesome/fontawesome-svg-core",
			])
				expect(check({ [name]: "1.0.0" }), name).toHaveLength(1);
		});

		it("accepts Untitled UI and what is not icons", () => {
			expect(
				check({ "@untitledui/icons": "1.0.0", "@jotis-me/icons": "1.0.0", react: "19.0.0" }),
			).toEqual([]);
		});
	});

	describe("suppressions (COD-005)", () => {
		const check = (text: string) => suppressionProblems({ path: "src/a.ts", text });

		it("never allows @ts-ignore or @ts-nocheck", () => {
			expect(check("// @ts-ignore\nconst a = 1;")).toHaveLength(1);
			expect(check("// @ts-ignore: it is a long story")).toHaveLength(1);
			expect(check("// @ts-nocheck: the registry brings the web's types")).toHaveLength(1);
		});

		it("asks @ts-expect-error for a reason", () => {
			expect(check("// @ts-expect-error")).toHaveLength(1);
			expect(check("// @ts-expect-error:")).toHaveLength(1);
			expect(check("// @ts-expect-error: there is no `ghost` hierarchy")).toEqual([]);
			expect(check("// @ts-expect-error no label, no accessible name")).toEqual([]);
			expect(check("{/* @ts-expect-error: slots arrive as props */}")).toEqual([]);
		});

		it("asks biome-ignore for a reason after the colon", () => {
			expect(check("// biome-ignore lint/suspicious/noExplicitAny")).toHaveLength(1);
			expect(check("// biome-ignore lint/suspicious/noExplicitAny: ")).toHaveLength(1);
			expect(
				check("// biome-ignore lint/suspicious/noExplicitAny: the library types it that way"),
			).toEqual([]);
			expect(check("// biome-ignore-all lint/style/noEnum: generated")).toEqual([]);
		});

		it("ignores the same words inside a string or a sentence", () => {
			expect(check('const s = "// @ts-ignore";')).toEqual([]);
			expect(check("// we no longer use @ts-ignore here")).toEqual([]);
		});
	});

	describe("documentation", () => {
		const gaps = (text: string) => jsdocProblems({ path: "packages/lib/src/a.tsx", text });

		it("rejects an export without JSDoc (DOC-001)", () => {
			expect(gaps("export function Badge() {}")).toHaveLength(1);
			expect(gaps("export async function load() {}")).toHaveLength(1);
			expect(gaps("export const ALERT = 1;")).toHaveLength(1);
			expect(gaps("export class Store {}")).toHaveLength(1);
		});

		it("accepts an export with JSDoc, a multi-line one, or one with a // comment in between (DOC-001)", () => {
			expect(gaps("/** A badge. */\nexport function Badge() {}")).toEqual([]);
			expect(gaps("/**\n * A badge.\n * @default 1\n */\nexport const BADGE = 1;")).toEqual([]);
			expect(
				gaps("/** A badge. */\n// biome-ignore lint/x: because\nexport function Badge() {}"),
			).toEqual([]);
		});

		it("does not count a // comment as JSDoc, nor a re-export (DOC-001)", () => {
			expect(gaps("// A badge.\nexport function Badge() {}")).toHaveLength(1);
			expect(gaps('export { Badge } from "./Badge.js";')).toEqual([]);
			expect(gaps("export const a = {\n\tb: 1,\n};")).toHaveLength(1);
		});

		it("rejects a prop without JSDoc, optional or read-only (DOC-002)", () => {
			const text =
				"interface BadgeProps {\n\tsize?: string;\n\treadonly label: string;\n\tonClick(): void;\n}";
			expect(gaps(text)).toHaveLength(3);
			expect(gaps("export type X = {\n\tsize?: string;\n};")).toHaveLength(1);
			expect(gaps('interface P {\n\t"aria-label"?: string;\n}')).toHaveLength(1);
		});

		it("accepts documented props and ignores the body of a type member (DOC-002)", () => {
			const text =
				"interface BadgeProps {\n\t/** The size. */\n\tsize?: string;\n\t/** Where. */\n\tauthor?: {\n\t\tname: string;\n\t};\n}";
			expect(gaps(text)).toEqual([]);
		});

		it("rejects a @deprecated without a replacement (VER-005)", () => {
			expect(gaps("/** @deprecated */\nexport const a = 1;")).toHaveLength(1);
			expect(gaps("/**\n * @deprecated\n */\nexport const a = 1;")).toHaveLength(1);
			expect(gaps("/** @deprecated Use `hierarchy` instead. */\nexport const a = 1;")).toEqual([]);
		});

		it("rejects a published package without README or without the link (DOC-004)", () => {
			const none = withWorkspace(good(), "packages/lib", (w) => {
				w.readme = null;
			});
			expect(rules(docProblems(none))).toEqual(["DOC-004"]);
			const noLink = withWorkspace(good(), "packages/lib", (w) => {
				w.readme = "# lib";
			});
			expect(rules(docProblems(noLink))).toEqual(["DOC-004"]);
		});

		it("applies the JSDoc rules to the src of published packages only, without generated or internal files (DOC-001)", () => {
			const repo = good();
			const bad = "export function f() {}";
			repo.sources = [
				{ path: "packages/lib/src/a.ts", text: bad },
				{ path: "packages/lib/src/b.generated.tsx", text: bad },
				{ path: "packages/lib/src/internal/c.ts", text: bad },
				{ path: "packages/lib/scripts/d.ts", text: bad },
				{ path: "apps/site/src/e.ts", text: bad },
			];
			expect(docProblems(repo)).toHaveLength(1);
			expect(docProblems(repo)[0]).toContain("packages/lib/src/a.ts:1");
		});

		it("finds the commands of a root README after a block of another language (DOC-005)", () => {
			const repo = good();
			repo.rootReadme = `\`\`\`css\n@import "a";\n\`\`\`\n\n${repo.rootReadme}`;
			expect(docProblems(repo)).toEqual([]);
		});

		it("finds the commands with the line endings of Windows too (DOC-005, AGT-001)", () => {
			const repo = good();
			repo.rootReadme = repo.rootReadme.replaceAll("\n", "\r\n");
			expect(docProblems(repo)).toEqual([]);
		});

		it("rejects a root README without the commands (DOC-005)", () => {
			const repo = good();
			repo.rootReadme = "# Repo\n\n```sh\nbun install\n```\n";
			const problems = docProblems(repo);
			expect(problems).toHaveLength(3);
			expect(problems.join("\n")).toContain("start (dev)");
			expect(problems.join("\n")).toContain("test");
		});
	});

	describe("structure (STR)", () => {
		const withFiles = (...files: string[]): Repo => {
			const repo = good();
			repo.files.push(...files);
			return repo;
		};
		const next = (): Workspace => ({
			...site(),
			dir: "apps/shop",
			pkg: { name: "me.jotis.shop", private: true, dependencies: { next: "^16" } },
		});

		it("rejects a workspace outside apps, packages, examples and scripts (STR-001)", () => {
			const repo = good();
			repo.rootPkg.workspaces = ["packages/*", "web"];
			expect(structureProblems(repo)).toEqual([
				'package.json (STR-001): workspace "web" is outside apps/, packages/, examples/ and scripts/',
			]);
		});

		it("rejects a test inside src (STR-002)", () => {
			const problems = structureProblems(withFiles("packages/lib/src/components/Button.test.tsx"));
			expect(problems.join("\n")).toContain("packages/lib/src/components/Button.test.tsx (STR-002)");
			expect(structureProblems(withFiles("packages/lib/test/button.test.tsx"))).toEqual([]);
		});

		it("asks a Next app for src/app and no app/ at its root (STR-003)", () => {
			const root = withFiles("apps/shop/app/page.tsx");
			root.workspaces.push(next());
			const problems = structureProblems(root);
			expect(problems.join("\n")).toContain("apps/shop (STR-003)");
			expect(problems.join("\n")).toContain("apps/shop/app (STR-003)");

			const inSrc = withFiles("apps/shop/src/app/page.tsx");
			inSrc.workspaces.push(next());
			expect(structureProblems(inSrc)).toEqual([]);
		});

		it("rejects a loose folder in the src of an app and names where it goes (STR-004)", () => {
			const problems = structureProblems(withFiles("apps/site/src/search/SiteSearch.tsx"));
			expect(problems).toHaveLength(1);
			expect(problems[0]).toContain("apps/site/src/search (STR-004)");
			expect(problems[0]).toContain("src/features/search/");
			const fine = withFiles(
				"apps/site/src/features/search/SiteSearch.tsx",
				"apps/site/src/layouts/Base.astro",
				"apps/site/src/lib/fold.ts",
				"apps/site/src/content.config.ts",
			);
			expect(structureProblems(fine)).toEqual([]);
		});

		it("allows src/app only in a Next app (STR-004)", () => {
			expect(structureProblems(withFiles("apps/site/src/app/page.tsx")).join("\n")).toContain(
				"apps/site/src/app (STR-004)",
			);
		});

		it("rejects build output and caches tracked by Git (STR-008)", () => {
			const problems = structureProblems(
				withFiles(
					"examples/next/tsconfig.tsbuildinfo",
					"packages/lib/dist/index.js",
					"apps/site/.astro/types.d.ts",
				),
			);
			expect(problems.filter((p) => p.includes("(STR-008)"))).toHaveLength(3);
		});
	});

	describe("typography (LNG-005)", () => {
		// Built from code points: this file follows the rule it tests.
		const DOT = String.fromCodePoint(0xb7);
		const EM = String.fromCodePoint(0x2014);
		const EN = String.fromCodePoint(0x2013);
		const withText = (path: string, text: string): Repo => ({ ...good(), texts: [{ path, text }] });

		it("rejects an em dash in a comment and a middle dot in Markdown, with file and line", () => {
			const comment = typographyProblems(
				withText("src/menu.ts", `const a = 1;\n// Close it ${EM} on Escape`),
			);
			expect(comment).toEqual(['src/menu.ts:2 (LNG-005): uses an em dash; write a plain hyphen "-"']);
			const md = typographyProblems(withText("docs/a.md", `Alto: \`sm\` 36 ${DOT} \`md\` 40`));
			expect(md.join("\n")).toContain("docs/a.md:1 (LNG-005): uses a middle dot");
			expect(typographyProblems(withText("a.md", `0${EN}100`))).toHaveLength(1);
		});

		it("allows a lone mention of the character, which is how a text names it", () => {
			expect(typographyProblems(withText("a.md", `No se usa «${DOT}» ni \`${EM}\`.`))).toEqual([]);
			expect(typographyProblems(withText("a.md", `« ${EN} »`))).toEqual([]);
			expect(typographyProblems(withText("a.md", `\`a ${DOT} b\``))).toHaveLength(1);
			expect(typographyProblems(withText("a.md", `\`right\` ${DOT} \`left\``))).toHaveLength(1);
		});

		it("asks a changeset for a sentence before its list, and for the way to migrate if it is major", () => {
			const of = (type: string, body: string) =>
				changesetProblems(
					withText(".changeset/a.md", `---\n"@jotis-me/react": ${type}\n---\n\n${body}\n`),
				);
			expect(of("patch", "Las gráficas aguantan datos incompletos.\n\n- `BarChart`: algo.")).toEqual(
				[],
			);
			expect(of("minor", "**Cambio que rompe:** cambia `a` por `b`.")).toEqual([]);
			expect(of("patch", "- `BarChart`: algo.").join()).toContain("VER-003");
			expect(of("patch", "").join()).toContain("VER-003");
			expect(of("major", "Cambia algo.").join()).toContain("how to migrate");
			expect(of("major", "**Cambio que rompe:** cambia `a` por `b`.")).toEqual([]);
			expect(changesetProblems(withText(".changeset/a.md", "---\n---\n"))).toEqual([]);
			expect(changesetProblems(withText(".changeset/README.md", "# Changesets"))).toEqual([]);
		});

		it("leaves history, outside tools and generated files out of scope", () => {
			for (const path of [
				"openspec/changes/archive/2026-11-01-x/proposal.md",
				"packages/react/CHANGELOG.md",
				".claude/commands/opsx/apply.md",
				".agents/skills/openspec/SKILL.md",
				"packages/assets/assets/logos/a.svg",
				"src/icons.generated.ts",
				"bun.lock",
				"public/photo.png",
			])
				expect(inTypographyScope(path)).toBe(false);
			for (const path of [
				"README.md",
				"openspec/specs/a/spec.md",
				".changeset/a.md",
				"src/A.tsx",
				"x.yaml",
			])
				expect(inTypographyScope(path)).toBe(true);
		});
	});

	describe("dependencies", () => {
		it("rejects a bun install without --frozen-lockfile (VER-006)", () => {
			const repo = good();
			const steps = (repo.workflows[0] as Repo["workflows"][number]).workflow.jobs?.checks?.steps;
			if (steps?.[1]) steps[1].run = "bun install";
			expect(rules(dependencyProblems(repo))).toEqual(["VER-006"]);
		});

		it("rejects a shared framework in dependencies, not in peerDependencies (VER-007)", () => {
			const repo = withWorkspace(good(), "packages/lib", (w) => {
				w.pkg.dependencies = { ...w.pkg.dependencies, react: "^19.3.1" };
			});
			expect(rules(dependencyProblems(repo))).toEqual(["VER-007"]);
		});

		it("rejects a 0.x dependency with a range, but not a dev one (VER-008)", () => {
			const loose = withWorkspace(good(), "packages/lib", (w) => {
				w.pkg.dependencies = { ...w.pkg.dependencies, "@untitledui/icons": "^0.0.23" };
			});
			expect(rules(dependencyProblems(loose))).toEqual(["VER-008"]);
			const dev = withWorkspace(good(), "packages/lib", (w) => {
				w.pkg.devDependencies = { ...w.pkg.devDependencies, publint: "^0.3.25" };
			});
			expect(dependencyProblems(dev)).toEqual([]);
		});

		it("rejects a published package without sideEffects (VER-011)", () => {
			const repo = withWorkspace(good(), "packages/lib", (w) => {
				w.pkg.sideEffects = undefined;
			});
			expect(rules(dependencyProblems(repo))).toEqual(["VER-011"]);
		});

		it("rejects one dependency with different ranges, and names both files (VER-010)", () => {
			const repo = withWorkspace(good(), "apps/site", (w) => {
				w.pkg.dependencies = { ...w.pkg.dependencies, clsx: "^2.0.0" };
			});
			const problems = dependencyProblems(repo);
			expect(rules(problems)).toEqual(["VER-010"]);
			expect(problems[0]).toContain("packages/lib/package.json");
			expect(problems[0]).toContain("apps/site/package.json");
		});

		it("lets only the workspaces whose tools need it pin TypeScript 6 (VER-010)", () => {
			expect(dependencyProblems(good())).toEqual([]);
			const next = withWorkspace(good(), "apps/site", (w) => {
				w.pkg.dependencies = { next: "^16" };
				w.pkg.devDependencies = { typescript: "^6" };
			});
			expect(rules(dependencyProblems(next))).toEqual(["VER-010"]);
			const docgen = withWorkspace(good(), "apps/site", (w) => {
				w.pkg.devDependencies = { "react-docgen-typescript": "^2.4.0", typescript: "^6" };
			});
			expect(dependencyProblems(docgen)).toEqual([]);
			const dts = withWorkspace(good(), "apps/site", (w) => {
				w.pkg.devDependencies = { "dts-bundle-generator": "^9.5.1", typescript: "^6" };
			});
			expect(dependencyProblems(dts)).toEqual([]);
			const plain = withWorkspace(good(), "apps/site", (w) => {
				w.pkg.devDependencies = { typescript: "^6" };
			});
			expect(rules(dependencyProblems(plain))).toEqual(["VER-010"]);
		});

		it("ignores workspace: and npm: ranges (VER-010)", () => {
			const repo = withWorkspace(good(), "apps/site", (w) => {
				w.pkg.dependencies = {
					...w.pkg.dependencies,
					"@jotis-me/lib": "workspace:*",
					"react-18": "npm:react@18.3.1",
				};
			});
			expect(dependencyProblems(repo)).toEqual([]);
		});
	});

	describe("testing", () => {
		const withSource = (path: string, text: string): Repo => {
			const repo = good();
			repo.sources.push({ path, text });
			return repo;
		};

		it("rejects Jest, Mocha and Cypress, and a test script that is not Vitest nor bun test (TST-002)", () => {
			const repo = withWorkspace(good(), "packages/lib", (w) => {
				w.pkg.devDependencies = { ...w.pkg.devDependencies, jest: "^30", "@jest/globals": "^30" };
				w.pkg.scripts = { ...w.pkg.scripts, test: "jest", "test:e2e": "cypress run" };
			});
			const problems = testingProblems(repo);
			expect(rules(problems)).toEqual(["TST-002", "TST-002", "TST-002", "TST-002"]);
			expect(problems.join("\n")).toContain("depends on `jest`");
			expect(problems.join("\n")).toContain("`test:e2e` script does not run Playwright");
		});

		it("accepts vitest run, bun test and playwright test (TST-002)", () => {
			const repo = withWorkspace(good(), "packages/lib", (w) => {
				w.pkg.scripts = { ...w.pkg.scripts, test: "bun test ./test", "test:e2e": "playwright test" };
			});
			expect(testingProblems(repo)).toEqual([]);
		});

		it("rejects a fixed wait in an e2e, with file and line, but not outside e2e/ (TST-004)", () => {
			const text = 'await page.goto("/");\nawait page.waitForTimeout(500);\n';
			expect(testingProblems(withSource("apps/site/e2e/home.spec.ts", text))).toEqual([
				"apps/site/e2e/home.spec.ts:2 (TST-004): a fixed wait; wait for a condition, or move the test clock (`page.clock`)",
			]);
			expect(testingProblems(withSource("apps/site/src/lib/wait.ts", text))).toEqual([]);
		});

		it("rejects a Playwright config that retries and does not say which tests are flaky (TST-004)", () => {
			const retries = "export default defineConfig({\n\tretries: process.env.CI ? 1 : 0,\n});\n";
			expect(rules(testingProblems(withSource("apps/site/playwright.config.ts", retries)))).toEqual([
				"TST-004",
			]);
			const strict = retries.replace("0,\n", "0,\n\tfailOnFlakyTests: !!process.env.CI,\n");
			expect(testingProblems(withSource("apps/site/playwright.config.ts", strict))).toEqual([]);
			const says = retries.replace("0,\n", '0,\n\treporter: [["dot"], ["github"]],\n');
			expect(testingProblems(withSource("apps/site/playwright.config.ts", says))).toEqual([]);
			const none = "export default defineConfig({\n\tretries: 0,\n});\n";
			expect(testingProblems(withSource("apps/site/playwright.config.ts", none))).toEqual([]);
		});
	});

	describe("security", () => {
		const ci = (repo: Repo) => repo.workflows[0] as Repo["workflows"][number];
		const steps = (repo: Repo) =>
			ci(repo).workflow.jobs?.checks?.steps as { uses?: string; run?: string }[];

		it("rejects a workflow that names an npm token, and a repo that publishes without provenance (SEC-005)", () => {
			const token = good();
			ci(token).text +=
				"              env:\n                  NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}\n";
			expect(securityProblems(token)).toEqual([
				".github/workflows/ci.yml (SEC-005): names `NPM_TOKEN`: npm publishes with trusted publishing",
				".github/workflows/ci.yml (SEC-005): names `NODE_AUTH_TOKEN`: npm publishes with trusted publishing",
			]);

			const plain = good();
			ci(plain).text = ci(plain).text.replace(" --provenance", "");
			expect(rules(securityProblems(plain))).toEqual(["SEC-005"]);
			ci(plain).text = `# npm publish --provenance\n${ci(plain).text}`;
			expect(rules(securityProblems(plain))).toEqual(["SEC-005"]);
			const config = withWorkspace(plain, "packages/lib", (w) => {
				(w.pkg as { publishConfig?: unknown }).publishConfig = { provenance: true };
			});
			expect(securityProblems(config)).toEqual([]);
		});

		it("rejects a root package.json without trustedDependencies, and accepts it empty or with packages (SEC-004)", () => {
			const repo = good();
			repo.rootPkg.trustedDependencies = ["sharp"];
			expect(securityProblems(repo)).toEqual([]);
			delete repo.rootPkg.trustedDependencies;
			expect(securityProblems(repo)).toEqual([expect.stringContaining("package.json (SEC-004)")]);
		});

		it("rejects root permissions that write or are missing, and accepts an empty block (SEC-006)", () => {
			const write = good();
			(ci(write).workflow as { permissions?: unknown }).permissions = { contents: "write" };
			expect(securityProblems(write).join("\n")).toContain(
				"(SEC-006): the root `permissions` grant writing",
			);

			const missing = good();
			delete (ci(missing).workflow as { permissions?: unknown }).permissions;
			expect(securityProblems(missing).join("\n")).toContain("(SEC-006): declares no `permissions`");

			const empty = good();
			(ci(empty).workflow as { permissions?: unknown }).permissions = {};
			expect(securityProblems(empty)).toEqual([]);
		});

		it("rejects a third-party action on a tag, and a SHA without its version, naming the action (SEC-007)", () => {
			const tag = good();
			steps(tag).push({ uses: "some-org/some-action@v3" });
			expect(securityProblems(tag)).toEqual([
				'.github/workflows/ci.yml (SEC-007): job "checks" uses `some-org/some-action@v3`: pin it to the full SHA of its commit',
			]);

			const bare = good();
			ci(bare).text = ci(bare).text.replace(" # v2.2.0", "");
			expect(securityProblems(bare).join("\n")).toContain("without its version in a comment");
		});

		it("lets actions/* and github/* stay on a tag (SEC-007)", () => {
			const repo = good();
			steps(repo).push({ uses: "github/codeql-action/init@v4" });
			expect(steps(repo).some((s) => s.uses === "actions/checkout@v7")).toBe(true);
			expect(securityProblems(repo)).toEqual([]);
		});

		it("rejects pull_request_target and the event or the branch name inside run (SEC-008)", () => {
			const target = good();
			ci(target).workflow.on = { pull_request_target: {} };
			expect(rules(securityProblems(target))).toEqual(["SEC-008"]);

			const branch = good();
			steps(branch).push({ run: './check.sh "${{ github.head_ref }}"' });
			steps(branch).push({ run: 'echo "${{ github.event.pull_request.title }}"' });
			const problems = securityProblems(branch);
			expect(rules(problems)).toEqual(["SEC-008", "SEC-008"]);
			expect(problems[0]).toContain('job "checks", step "(unnamed)"');
		});

		it("accepts a matrix value inside run (SEC-008)", () => {
			const repo = good();
			steps(repo).push({ run: "bunx playwright test --shard=${{ matrix.shard }}/3" });
			expect(securityProblems(repo)).toEqual([]);
		});

		it("rejects a .gitignore without .env, and a repo without SECURITY.md (SEC-009, SEC-010)", () => {
			const repo = good();
			repo.gitignore = "node_modules/\n";
			repo.files = repo.files.filter((f) => f !== "SECURITY.md");
			expect(rules(securityProblems(repo))).toEqual(["SEC-009", "SEC-009", "SEC-010"]);
		});
	});

	describe("AGENTS.md outside the root (AGT-001, AGT-002)", () => {
		const rules_ =
			"<!-- BEGIN:nextjs-agent-rules -->\n\n## This is NOT the Next.js you know\n\n<!-- END:nextjs-agent-rules -->\n";
		const feedback =
			"<!-- BEGIN:nextjs-agent-feedback -->\nReport.\n<!-- END:nextjs-agent-feedback -->\n";
		const app = (agentsMd: string, claudeMd: string | null = "@AGENTS.md\n") => [
			{ dir: "examples/next", agentsMd, claudeMd },
		];

		it("says nothing when only the root has one", () => {
			expect(nestedAgentProblems([])).toEqual([]);
		});

		it("accepts Next blocks, any of them, with their CLAUDE.md", () => {
			expect(nestedAgentProblems(app(`${rules_}\n${feedback}`))).toEqual([]);
		});

		it("rejects a Next block with no CLAUDE.md next to it (AGT-002)", () => {
			expect(nestedAgentProblems(app(rules_, null))).toEqual([
				"examples/next/CLAUDE.md (AGT-002): next to examples/next/AGENTS.md it contains only `@AGENTS.md`",
			]);
		});

		it("rejects text outside the Next markers (AGT-001)", () => {
			expect(nestedAgentProblems(app(`${rules_}\nUse bun run dev:web.\n`))).toEqual([
				"examples/next/AGENTS.md (AGT-001): outside the root it holds only the blocks `next dev` writes; the instructions live in the root AGENTS.md",
			]);
		});

		it("does not take markers that do not match as a block", () => {
			const broken = "<!-- BEGIN:nextjs-agent-rules -->\nText.\n<!-- END:nextjs-agent-feedback -->\n";
			expect(nestedAgentProblems(app(broken)).map((p) => p.split(" ")[1])).toEqual(["(AGT-001):"]);
		});

		it("is part of the agent checks", () => {
			expect(agentProblems({ ...good(), nestedAgents: app(rules_, "Use tabs.\n") })).toHaveLength(1);
		});
	});

	describe("agents (AGT)", () => {
		const base = good();
		const changed = (change: Partial<Repo>): Repo => ({ ...base, ...change });

		it("accepts the instructions and the configuration of the good repo", () => {
			expect(agentProblems(base)).toEqual([]);
		});

		it("rejects a repo with no AGENTS.md (AGT-001)", () => {
			expect(agentProblems(changed({ agentsMd: null }))).toEqual([
				"AGENTS.md (AGT-001): missing: the root tells an agent the commands and the structure",
			]);
		});

		it("rejects an AGENTS.md without the link to the guide (AGT-001)", () => {
			const agentsMd = (base.agentsMd as string).replace("https://regula.jotis.me", "the guide");
			expect(agentProblems(changed({ agentsMd }))).toEqual([
				"AGENTS.md (AGT-001): must link to the guide (https://regula.jotis.me)",
			]);
		});

		it("rejects an AGENTS.md whose code blocks miss the commands (AGT-001)", () => {
			const agentsMd = "# Repo\n\nhttps://regula.jotis.me\n\n```sh\nbun install\n```\n";
			expect(agentProblems(changed({ agentsMd }))).toEqual([
				"AGENTS.md (AGT-001): the code blocks must show how to start (dev)",
				"AGENTS.md (AGT-001): the code blocks must show how to build",
				"AGENTS.md (AGT-001): the code blocks must show how to test",
			]);
		});

		it("rejects a repo with no CLAUDE.md (AGT-002)", () => {
			expect(rules(agentProblems(changed({ claudeMd: null })))).toEqual(["AGT-002"]);
		});

		it("rejects a CLAUDE.md with instructions of its own (AGT-002)", () => {
			expect(rules(agentProblems(changed({ claudeMd: "@AGENTS.md\n\nUse tabs.\n" })))).toEqual([
				"AGT-002",
			]);
			expect(rules(agentProblems(changed({ claudeMd: "Use tabs.\n" })))).toEqual(["AGT-002"]);
		});

		it("rejects a missing, broken or wrong .mcp.json (AGT-003)", () => {
			expect(rules(agentProblems(changed({ mcpJson: null })))).toEqual(["AGT-003"]);
			expect(agentProblems(changed({ mcpJson: "{" }))).toEqual([
				".mcp.json (AGT-003): is not valid JSON",
			]);
			const other = JSON.stringify({ mcpServers: { regula: { url: "https://example.com/mcp" } } });
			expect(rules(agentProblems(changed({ mcpJson: other })))).toEqual(["AGT-003"]);
			expect(rules(agentProblems(changed({ mcpJson: "{}" })))).toEqual(["AGT-003"]);
		});

		it("rejects personal configuration that Git does not ignore or tracks (AGT-005)", () => {
			expect(agentProblems(changed({ gitignore: ".env\n" }))).toEqual([
				".gitignore (AGT-005): does not ignore `.claude/settings.local.json`",
			]);
			const tracked = changed({ files: [...base.files, ".claude/settings.local.json"] });
			expect(agentProblems(tracked)).toEqual([
				".claude/settings.local.json (AGT-005): tracked by Git: personal configuration is not shared",
			]);
		});

		it("rejects a shared configuration that lets the agent read .env files (AGT-006)", () => {
			expect(rules(agentProblems(changed({ claudeSettings: null })))).toEqual(["AGT-006"]);
			expect(agentProblems(changed({ claudeSettings: "{" }))).toEqual([
				".claude/settings.json (AGT-006): is not valid JSON",
			]);
			for (const missing of ["Read(**/.env)", "Read(**/.env.*)"]) {
				const deny = ["Read(**/.env)", "Read(**/.env.*)"].filter((r) => r !== missing);
				const claudeSettings = JSON.stringify({ permissions: { deny } });
				expect(agentProblems(changed({ claudeSettings }))).toEqual([
					`.claude/settings.json (AGT-006): \`permissions.deny\` must include \`${missing}\``,
				]);
			}
			expect(rules(agentProblems(changed({ claudeSettings: "{}" })))).toEqual(["AGT-006", "AGT-006"]);
		});
	});

	describe("exceptions to the standards", () => {
		const TODAY = "2026-11-18";
		const withExceptions = (list: unknown): Repo => ({ ...good(), standardsExceptions: list });
		const FILE = "standards-exceptions.json";

		it("accepts a repo without the file, an empty list and a valid exception", () => {
			expect(exceptionProblems(good(), TODAY)).toEqual([]);
			expect(exceptionProblems(withExceptions([]), TODAY)).toEqual([]);
			const valid = [
				{ rule: "LOC-003", why: "The texts move to catalogs in their own change.", until: TODAY },
			];
			expect(exceptionProblems(withExceptions(valid), TODAY)).toEqual([]);
		});

		it("rejects an expired exception and names the standard and the day", () => {
			const list = [{ rule: "LOC-003", why: "Pending.", until: "2026-11-17" }];
			expect(exceptionProblems(withExceptions(list), TODAY)).toEqual([
				`${FILE} #1 (LOC-003): expired on 2026-11-17`,
			]);
		});

		it("rejects a standard that does not exist", () => {
			const list = [{ rule: "LOC-099", why: "Pending.", until: "2027-01-01" }];
			expect(exceptionProblems(withExceptions(list), TODAY)).toEqual([
				`${FILE} #1 (LOC-099): there is no standard with that id`,
			]);
		});

		it("rejects an exception for a standard with an automatic check", () => {
			const list = [{ rule: "SEO-001", why: "Pending.", until: "2027-01-01" }];
			expect(exceptionProblems(withExceptions(list), TODAY)).toEqual([
				`${FILE} #1 (SEO-001): the standard is verified by test, and an exception cannot switch off a check`,
			]);
		});

		it("rejects an exception without its reason or its day, a day that is not one and a file that is not a list", () => {
			expect(exceptionProblems(withExceptions([{ rule: "LOC-003", why: " " }]), TODAY)).toEqual([
				`${FILE} #1 (LOC-003): has no why, until`,
			]);
			const notADay = [{ rule: "LOC-003", why: "Pending.", until: "2027-02-30" }];
			expect(exceptionProblems(withExceptions(notADay), TODAY)).toEqual([
				`${FILE} #1 (LOC-003): the day in until must be YYYY-MM-DD`,
			]);
			expect(exceptionProblems(withExceptions({}), TODAY)).toEqual([`${FILE}: must be an array`]);
		});

		it("is part of the whole check", () => {
			const list = [{ rule: "LOC-003", why: "Pending.", until: "2026-01-01" }];
			expect(devProblems(withExceptions(list), TODAY)).toContain(
				`${FILE} #1 (LOC-003): expired on 2026-01-01`,
			);
		});
	});
});
