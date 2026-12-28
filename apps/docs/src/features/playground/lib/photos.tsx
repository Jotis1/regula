// Drawn pictures that stand in for photos: the site ships none. The code of the example names a file instead.
import { PHOTOS } from "../../visual/photos";
import { node } from "./options";

const portrait = (back: string, shirt: string) =>
	`data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><path fill="${back}" d="M0 0h600v800H0z"/><path fill="${shirt}" d="M60 800c0-190 100-270 240-270s240 80 240 270z"/><path fill="#d99a6c" d="M250 420h100v150q-50 45-100 0z"/><ellipse cx="300" cy="330" rx="115" ry="145" fill="#e8b088"/><path fill="#4a2f27" d="M180 320c-20-150 60-190 130-185 90 5 130 70 110 185-15-60-40-90-70-100-50 25-120 20-150 20-10 20-15 45-20 80z"/></svg>`,
	)}`;
export const PORTRAIT = portrait("#c3ddfd", "#42389d");

const [harbour, hills] = PHOTOS as [(typeof PHOTOS)[number], (typeof PHOTOS)[number]];

/** A photo that fills its place, with the file that the code names. */
export const photo = (label: string, src: string, file: string, alt = "") =>
	node(label, <img src={src} alt={alt} />, `<img src="${file}" alt="${alt}" />`);

export const HARBOUR = harbour.src;
export const HILLS = hills.src;
