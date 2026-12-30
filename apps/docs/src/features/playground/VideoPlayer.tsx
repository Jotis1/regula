// VideoPlayer in the interactive example: one file per component, so that each page only loads its own (design D4).
import { VideoPlayer, type VideoPlayerProps } from "@jotis-me/react";
import video from "../../assets/photos/local.mp4?url";
import poster from "../../assets/photos/local.webp?url";
import type { Tweak } from "../../lib/playground";

/** It only reads `duration` when it is mounted. */
export function Component(props: VideoPlayerProps) {
	return <VideoPlayer key={props.duration} {...props} />;
}

export const tweaks: Record<string, Tweak> = {
	src: {
		kind: "content",
		options: [{ label: "Un vídeo", value: video, code: '"/videos/local.mp4"' }],
	},
	poster: {
		kind: "content",
		options: [{ label: "Una foto", value: poster, code: '"/videos/local.jpg"' }],
	},
};
