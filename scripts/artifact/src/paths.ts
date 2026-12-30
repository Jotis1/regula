// Paths of the repo that the generator reads. It all comes from the packages and the site.
import { join } from "node:path";

export const ROOT = join(import.meta.dirname, "../../..");
export const DOCS = join(ROOT, "apps/docs");
export const REACT = join(ROOT, "packages/react");
export const ASSETS = join(ROOT, "packages/assets");
export const TOKENS = join(ROOT, "packages/tokens");
/** Default output folder: `dist-artifact/` in the root (in .gitignore). */
export const OUT = join(ROOT, "dist-artifact");

export const REPO = "Jotis1/regula";
export const TITLE = "Jotis.me";
export const NAMESPACE = "Jotis";
