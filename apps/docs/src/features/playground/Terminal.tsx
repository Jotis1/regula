// Terminal en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { IntegrationClaudeLogo } from "@jotis-me/assets/logos";
import type { TerminalItem, TerminalPart } from "@jotis-me/react";
import { prepared, type Tweak } from "../../lib/playground";

export { Terminal as Component } from "@jotis-me/react";

const INSTALL: TerminalItem[] = [
	{ command: "bun add @jotis-me/react" },
	{ question: "¿Instalar también los estilos? (s/n)", answer: "s" },
	{ success: "3 paquetes instalados" },
	{ command: "bun run build" },
	{ task: "Comprobar los tipos", state: "done", time: "1,8 s" },
	{ task: "Compilar", state: "running" },
	{ output: "dist/index.html  4,1 kB\ndist/app.js  82,4 kB\ndist/app.css  12,0 kB\ndist/icons.js  6,3 kB" },
	{ info: "Hay una versión nueva de Bun" },
	{ warning: "Falta el archivo de licencia" },
	{ error: "No se ha podido publicar" },
];
const AGENT: TerminalItem[] = [
	{ ask: "Pon un campo para la fecha de entrega." },
	{ agent: "Miro si ya hay uno." },
	{ tool: 'regula search("fecha")' },
	{ result: "2 componentes: DatePicker y CalendarView" },
	{ agent: "Ya hay un DatePicker. Lo uso en vez de hacer otro." },
	{ file: "Pedido.tsx", diff: '+ <DatePicker label="Fecha de entrega" />' },
];
const PARTS: TerminalPart[] = [
	{ lines: [{ command: "bun add @jotis-me/react" }], note: "Primero se instala el paquete." },
	{ lines: [{ output: "Instalando" }, { success: "3 paquetes instalados" }], note: "Tarda unos segundos." },
	{ lines: [{ command: "bun run dev" }], note: "Y ya se puede arrancar." },
];
const PASTED = "$ bun add @jotis-me/react\nInstalando\n✓ 3 paquetes instalados\n! Falta importar los estilos";

export const tweaks: Record<string, Tweak> = {
	lines: {
		kind: "content",
		options: [
			prepared("Una instalación", INSTALL),
			prepared("Una sesión con un agente", AGENT),
			prepared("Por partes", PARTS),
			prepared("Un texto pegado", PASTED),
		],
	},
	agentIcon: {
		kind: "content",
		options: [
			{
				label: "Claude",
				value: <IntegrationClaudeLogo />,
				code: "<IntegrationClaudeLogo />",
				imports: { "@jotis-me/assets/logos": ["IntegrationClaudeLogo"] },
			},
		],
	},
};
