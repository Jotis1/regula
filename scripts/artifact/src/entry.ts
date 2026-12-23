// Entrada del bundle del artefacto: @jotis-me/react tal cual, más los ejemplos del
// registro de la web en `previews`, que montan las vistas previas, y los iconos de línea en `icons`. Se compila como un único script clásico (IIFE).
// Sin comprobación de tipos aquí (el tsconfig lo excluye): el registro trae los ejemplos .tsx de la web, que se
// comprueban con los tipos de la web.
// biome-ignore lint/performance/noNamespaceImport: looks exports up by name, so it needs the whole module
import * as lib from "@jotis-me/react";
// biome-ignore lint/performance/noNamespaceImport: a design picks any icon by name (`Jotis.icons.SearchLg`)
import * as icons from "@untitledui/icons";
import { COMPOSITIONS } from "../../../apps/docs/src/features/visual/compositions";
import { visualExamples } from "../../../apps/docs/src/features/visual/registry";

// Una vista previa por componente del catálogo: las composiciones de la web (design D7) no son componentes
const compositions = new Set(COMPOSITIONS.map((c) => c.name));
const previews = Object.fromEntries(
	Object.entries(visualExamples).filter(([name]) => !compositions.has(name)),
);

window.Jotis = Object.assign({}, lib, { previews, icons });
