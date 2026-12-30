// The texts of the interface in the language of a page. Only for what the server paints: an island gets its texts from
// its page as a prop, so that nobody downloads two languages.
import { nav as navEn } from "./en/nav";
import { shell as shellEn } from "./en/shell";
import { nav as navEs } from "./es/nav";
import { shell as shellEs } from "./es/shell";
import type { Lang } from "./index";

const TEXTS = { es: { nav: navEs, shell: shellEs }, en: { nav: navEn, shell: shellEn } };

export const textsOf = (lang: Lang) => TEXTS[lang];
