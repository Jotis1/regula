// What Markdown paints on the site: components of the package instead of bare tags. Every page with MDX passes it.
import MdxH2 from "./MdxH2.astro";
import MdxPre from "./MdxPre.astro";
import MdxTable from "./MdxTable.astro";

export const MDX = { h2: MdxH2, pre: MdxPre, table: MdxTable };
