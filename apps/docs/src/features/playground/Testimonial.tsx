// Testimonial in the interactive example (one file per component: design D4): the photo and the arrows are nodes or
// functions, chosen from prepared options.
import client from "../../assets/photos/clienta.webp?url";
import trillian from "../../assets/photos/trillian.webp?url";
import type { Tweak } from "../../lib/playground";
import { photo } from "./lib/photos";

export { Testimonial as Component } from "@jotis-me/react";

const arrow = (code: string) => ({ label: "Con flechas", value: () => {}, code });

export const tweaks: Record<string, Tweak> = {
	image: {
		kind: "content",
		options: [
			photo("Foto", trillian, "/clientes/trillian.jpg"),
			photo("Otra foto", client, "/clientes/clienta.jpg"),
		],
	},
	onPrevious: { kind: "content", options: [arrow("() => {}")] },
	onNext: { kind: "content", options: [arrow("() => {}")] },
};
