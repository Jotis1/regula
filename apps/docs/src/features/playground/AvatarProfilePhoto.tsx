// AvatarProfilePhoto in the interactive example: one file per component so that each page loads only its own (design
// D4).
import type { Tweak } from "../../lib/playground";
import { photoTweak } from "./lib/photo";

export { AvatarProfilePhoto as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = { src: photoTweak };
