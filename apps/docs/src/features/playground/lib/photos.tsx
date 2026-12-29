import { node } from "./options";

/** A photo that fills its place, with the file that the code names. */
export const photo = (label: string, src: string, file: string, alt = "") =>
	node(label, <img src={src} alt={alt} />, `<img src="${file}" alt="${alt}" />`);
