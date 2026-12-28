import type { ImageViewerImage } from "@jotis-me/react";

// Drawn landscapes that stand in for photos: the site ships no pictures. They are 1600 px wide so that they can be enlarged.
const landscape = (sky: string, sun: string, far: string, near: string) =>
	`data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000"><path fill="${sky}" d="M0 0h1600v1000H0z"/><circle cx="1120" cy="360" r="110" fill="${sun}"/><path fill="${far}" d="M0 700l320-240 260 180 340-300 360 280 320-160v540H0z"/><path fill="${near}" d="M0 860l420-170 380 150 400-190 400 160v190H0z"/></svg>`,
	)}`;

export const PHOTOS: ImageViewerImage[] = [
	{
		src: landscape("#fcd9bd", "#ff8a4c", "#8da2fb", "#42389d"),
		alt: "El puerto al amanecer",
		caption: "Lunes, 7:40",
	},
	{ src: landscape("#c3ddfd", "#fdf6b2", "#31c48d", "#046c4e"), alt: "La sierra por la tarde" },
	{ src: landscape("#1e2a5e", "#e1effe", "#3f4fa3", "#111a3f"), alt: "La costa de noche" },
];
