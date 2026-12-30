// What TypeScript says of the code that the site gives to copy.
import { join } from "node:path";
import ts from "typescript";

const docs = join(import.meta.dirname, "..");
/** Where a file of the site would be, which only the compiler sees. */
export const fileAt = (name: string) => join(docs, `src/${name}.tsx`).replaceAll("\\", "/");

/** What TypeScript says of some files that are not on disk. */
export function errorsOf(files: Map<string, string>) {
	const config = join(docs, "tsconfig.json");
	const { options } = ts.parseJsonConfigFileContent(
		ts.readConfigFile(config, ts.sys.readFile).config,
		ts.sys,
		docs,
	);
	const host = ts.createCompilerHost(options);
	const { getSourceFile, fileExists } = host;
	host.fileExists = (name) => files.has(name) || fileExists(name);
	host.getSourceFile = (name, target, ...rest) => {
		const code = files.get(name);
		return code === undefined
			? getSourceFile(name, target, ...rest)
			: ts.createSourceFile(name, code, target, true);
	};
	const program = ts.createProgram([...files.keys()], { ...options, noEmit: true }, host);
	return [...files.keys()].flatMap((name) => {
		const source = program.getSourceFile(name);
		return [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)].map(
			(d) => `${name.split("/").at(-1)}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`,
		);
	});
}
