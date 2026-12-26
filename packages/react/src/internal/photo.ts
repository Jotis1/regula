/**
 * Borde fino de una foto (COL-010), para la caja que la envuelve: sin él, una foto clara se funde con la página. Va
 * hacia dentro, para no ocupar sitio, y `alpha-black-10` ya es blanco en oscuro.
 */
export const PHOTO =
	"[&>img]:rounded-[inherit] [&>img]:outline-1 [&>img]:-outline-offset-1 [&>img]:outline-[var(--alpha-black-10)]";
