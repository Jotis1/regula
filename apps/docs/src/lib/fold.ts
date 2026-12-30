/** Lowercase and without accents: "tipografia" finds "Tipografía". */
export const fold = (s: string) =>
	s
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.toLowerCase();
