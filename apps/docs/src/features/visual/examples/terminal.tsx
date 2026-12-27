import { Terminal, type TerminalItem } from "@jotis-me/react";

const SESSION: TerminalItem[] = [
	"$ bun add @jotis-me/react",
	"✓ 3 paquetes instalados",
	{
		file: "src/Form.tsx",
		diff: '- <Button>Guardar</Button>\n+ <Button hierarchy="secondary">Guardar</Button>\n+ <Button>Publicar</Button>',
	},
	"$ bun run build",
	{ task: "Comprobar los tipos", state: "done", time: "1,8 s" },
	{ task: "Compilar", state: "failed", time: "4,2 s" },
	{ task: "Pasar los tests", state: "running" },
	"dist/index.html  4,1 kB\ndist/app.js  82,4 kB\ndist/app.css  12,0 kB\ndist/icons.js  6,3 kB",
	"! Falta un archivo",
	"✗ No se ha podido publicar",
];

export function TerminalExample() {
	return (
		<div className="flex flex-col gap-8">
			<Terminal title="regula" cwd="~/regula" branch="main" maxLines={2} lines={SESSION} />
			<Terminal
				title="tu agente"
				step={1}
				lines={[
					{ lines: ["> Pon un campo para la fecha."] },
					{
						note: "Pregunta antes de escribir código.",
						lines: [
							"● Miro si ya hay uno.",
							{ output: 'regula search("fecha")', highlight: true },
						],
					},
					{ lines: ["└ 2 componentes"] },
				]}
			/>
		</div>
	);
}
