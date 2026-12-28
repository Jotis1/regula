// VideoPlayer en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { VideoPlayer, type VideoPlayerProps } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";
import { PHOTOS } from "../visual/photos";

/** It only reads `duration` when it is mounted. */
export function Component(props: VideoPlayerProps) {
	return <VideoPlayer key={props.duration} {...props} />;
}

export const tweaks: Record<string, Tweak> = {
	poster: {
		kind: "content",
		options: [{ label: "Una foto", value: PHOTOS[0]?.src, code: '"/fotos/puerto.jpg"' }],
	},
};
