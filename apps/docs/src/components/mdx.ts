// What Markdown paints on the site: components of the package instead of bare tags. Every page with MDX passes it.
import type { Lang } from "../lib/i18n";
import MdxH2 from "./MdxH2.astro";
import MdxLink from "./MdxLink.astro";
import MdxPre from "./MdxPre.astro";
import MdxTable from "./MdxTable.astro";

export const MDX = { h2: MdxH2, pre: MdxPre, table: MdxTable };

/** The same for a page in a language: in English, the links of the text go to the English pages. */
export const mdxIn = (lang: Lang) => (lang === "es" ? MDX : { ...MDX, a: MdxLink });
