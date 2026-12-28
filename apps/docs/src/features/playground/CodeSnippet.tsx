// CodeSnippet en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { prepared, type Tweak } from "../../lib/playground";

export { CodeSnippet as Component } from "@jotis-me/react";

const COMPONENT = `import { Button } from "@jotis-me/react";

export function Guardar({ guardando }: { guardando: boolean }) {
	return (
		<Button type="submit" loading={guardando}>
			Guardar
		</Button>
	);
}`;
const RUST = `fn main() {
    // El sentido de la vida
    let respuesta: u8 = 42;
    println!("Es {respuesta}");
}`;
const CHANGE = `  <form>
-   <Button>Guardar</Button>
+   <Button type="submit">Publicar</Button>
  </form>`;

export const tweaks: Record<string, Tweak> = {
	code: {
		kind: "content",
		options: [
			prepared("Un componente", COMPONENT),
			prepared("Una orden", "bun add @jotis-me/react"),
			prepared("Un programa en Rust", RUST),
			prepared("Un cambio", CHANGE),
		],
	},
	tabs: {
		kind: "content",
		options: [
			prepared("Con pestañas", [
				{ label: "bun", code: "bun add @jotis-me/react", language: "bash" },
				{ label: "npm", code: "npm install @jotis-me/react", language: "bash" },
			]),
		],
	},
	highlight: {
		kind: "content",
		options: [prepared("Primera línea", [1]), prepared("De la 5 a la 7", [5, 6, 7])],
	},
};
