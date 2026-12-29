// The photos of the examples. Not in `visual/`: the artifact and Playwright read that folder without Vite, which is what
// understands `?url`.
import type { ImageViewerImage } from "@jotis-me/react";
import desk from "../../../assets/photos/escritorio.webp?url";
import harbour from "../../../assets/photos/puerto.webp?url";
import hills from "../../../assets/photos/sierra.webp?url";

export const HARBOUR = harbour;
export const HILLS = hills;
export const DESK = desk;

export const PHOTOS: ImageViewerImage[] = [
	{ src: harbour, alt: "El puerto al amanecer", caption: "Lunes, 7:40" },
	{ src: hills, alt: "La sierra por la tarde" },
	{ src: desk, alt: "Un cuaderno y un café junto a la ventana" },
];
