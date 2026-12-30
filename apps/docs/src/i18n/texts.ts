// The texts of the interface in the language of a page. Only for what the server paints: an island gets its texts from
// its page as a prop, so that nobody downloads two languages.
import { nav as navEn } from "./en/nav";
import { recipes as recipesEn } from "./en/recipes";
import { shell as shellEn } from "./en/shell";
import { standards as standardsEn } from "./en/standards";
import { nav as navEs } from "./es/nav";
import { recipes as recipesEs } from "./es/recipes";
import { shell as shellEs } from "./es/shell";
import { standards as standardsEs } from "./es/standards";
import type { Lang } from "./index";

const TEXTS = {
	es: { standards: standardsEs, recipes: recipesEs, nav: navEs, shell: shellEs },
	en: { standards: standardsEn, recipes: recipesEn, nav: navEn, shell: shellEn },
};

export const textsOf = (lang: Lang) => TEXTS[lang];
