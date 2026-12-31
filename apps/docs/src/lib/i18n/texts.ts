// The texts of the interface in the language of a page. Only for what the server paints: an island gets its texts from
// its page as a prop, so that nobody downloads two languages.

import { changelog as changelogEn } from "./en/changelog";
import { component as componentEn } from "./en/component";
import { components as componentsEn } from "./en/components";
import { copy as copyEn } from "./en/copy";
import { home as homeEn } from "./en/home";
import { icons as iconsEn } from "./en/icons";
import { nav as navEn } from "./en/nav";
import { playground as playgroundEn } from "./en/playground";
import { recipes as recipesEn } from "./en/recipes";
import { shell as shellEn } from "./en/shell";
import { standards as standardsEn } from "./en/standards";
import { tokens as tokensEn } from "./en/tokens";
import { changelog as changelogEs } from "./es/changelog";
import { component as componentEs } from "./es/component";
import { components as componentsEs } from "./es/components";
import { copy as copyEs } from "./es/copy";
import { home as homeEs } from "./es/home";
import { icons as iconsEs } from "./es/icons";
import { nav as navEs } from "./es/nav";
import { playground as playgroundEs } from "./es/playground";
import { recipes as recipesEs } from "./es/recipes";
import { shell as shellEs } from "./es/shell";
import { standards as standardsEs } from "./es/standards";
import { tokens as tokensEs } from "./es/tokens";
import type { Lang } from "./index";

const TEXTS = {
	es: {
		standards: standardsEs,
		recipes: recipesEs,
		home: homeEs,
		nav: navEs,
		changelog: changelogEs,
		component: componentEs,
		components: componentsEs,
		playground: playgroundEs,
		copy: copyEs,
		icons: iconsEs,
		shell: shellEs,
		tokens: tokensEs,
	},
	en: {
		standards: standardsEn,
		recipes: recipesEn,
		home: homeEn,
		nav: navEn,
		changelog: changelogEn,
		component: componentEn,
		components: componentsEn,
		playground: playgroundEn,
		copy: copyEn,
		icons: iconsEn,
		shell: shellEn,
		tokens: tokensEn,
	},
};

export const textsOf = (lang: Lang) => TEXTS[lang];
