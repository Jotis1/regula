import { IntegrationClaudeLogo } from "@jotis-me/assets/logos";
import { Terminal, type TerminalItem } from "@jotis-me/react";

const INSTALL: TerminalItem[] = [
	{ command: "bun add @jotis-me/react" },
	{ question: "¿Instalar también los estilos? (s/n)", answer: "s" },
	{ success: "3 paquetes instalados" },
	{ command: "bun run build" },
	{ task: "Comprobar los tipos", state: "done", time: "1,8 s" },
	{ task: "Compilar", state: "failed", time: "4,2 s" },
	{ task: "Pasar los tests", state: "running" },
	{ output: "dist/index.html  4,1 kB\ndist/app.js  82,4 kB\ndist/app.css  12,0 kB\ndist/icons.js  6,3 kB" },
	{ info: "Hay una versión nueva de Bun" },
	{ warning: "Falta un archivo" },
	{ error: "No se ha podido publicar" },
];
const AGENT: TerminalItem[] = [
	{ ask: "Pon Guardar como acción secundaria." },
	{ agent: "Miro qué dice la norma de los botones." },
	{ tool: 'regula search("botones")' },
	{ result: "2 normas" },
	{ agent: "Solo puede haber un botón principal." },
	{
		file: "src/Form.tsx",
		diff: '- <Button>Guardar</Button>\n+ <Button hierarchy="secondary">Guardar</Button>\n+ <Button>Publicar</Button>',
	},
];

export function TerminalExample() {
	return (
		<div className="flex flex-col gap-8">
			<Terminal title="regula" cwd="~/regula" branch="main" maxLines={2} lines={INSTALL} />
			<Terminal title="tu agente" agentIcon={<IntegrationClaudeLogo />} lines={AGENT} />
			<Terminal
				title="por partes"
				step={1}
				lines={[
					{ lines: [{ ask: "Pon un campo para la fecha." }] },
					{
						note: "Pregunta antes de escribir código.",
						lines: [{ agent: "Miro si ya hay uno." }, { tool: 'regula search("fecha")' }],
					},
					{ lines: [{ result: "2 componentes" }] },
				]}
			/>
		</div>
	);
}
