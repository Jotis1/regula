// What each token is for, in the language of the page. The package writes it in Spanish.
import english from "./i18n/en/tokens.json" with { type: "json" };
import { said } from "./i18n/said";

export const usageIn = said(english, "src/lib/i18n/en/tokens.json");
