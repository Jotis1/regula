// Entry of the artifact's bundle: @jotis-me/react as it is, plus the examples of the site's registry in `previews`,
// which mount the previews, and the line icons in `icons`. It is compiled as a single classic script (IIFE).
// No type checking here (the tsconfig excludes it): the registry brings the site's .tsx examples, which are
// checked with the site's types.
// biome-ignore lint/performance/noNamespaceImport: looks exports up by name, so it needs the whole module
import * as lib from "@jotis-me/react";
// biome-ignore lint/performance/noNamespaceImport: a design picks any icon by name (`Jotis.icons.SearchLg`)
import * as icons from "@untitledui/icons";
import { COMPOSITIONS } from "../../../apps/docs/src/features/visual/compositions";
import { visualExamples } from "../../../apps/docs/src/features/visual/registry";

// One preview per component of the catalogue: the site's compositions (design D7) are not components
const compositions = new Set(COMPOSITIONS.map((c) => c.name));
const previews = Object.fromEntries(
	Object.entries(visualExamples).filter(([name]) => !compositions.has(name)),
);

window.Jotis = Object.assign({}, lib, { previews, icons });
