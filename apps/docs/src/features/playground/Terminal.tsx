// Terminal en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";

export { Terminal as Component } from "@jotis-me/react";

const SESSION = [
	"$ bun add @jotis-me/react",
	"✓ 3 paquetes instalados",
	{
		file: "src/Form.tsx",
		diff: '- <Button>Guardar</Button>\n+ <Button hierarchy="secondary">Guardar</Button>\n+ <Button>Publicar</Button>',
	},
	"$ bun run build",
	{ task: "Compilar", state: "done", time: "4,2 s" },
	{ task: "Pasar los tests", state: "running" },
	"dist/index.html  4,1 kB\ndist/app.js  82,4 kB\ndist/app.css  12,0 kB\ndist/icons.js  6,3 kB",
];
const PLAIN = "$ bun add @jotis-me/react\nInstalando\n✓ 3 paquetes instalados\n! Falta importar los estilos";

export const tweaks: Record<string, Tweak> = {
	lines: {
		kind: "content",
		options: [
			{ label: "Instalar y compilar", value: SESSION, code: JSON.stringify(SESSION, null, "\t") },
			{ label: "Texto plano", value: PLAIN, code: JSON.stringify(PLAIN) },
		],
	},
};
