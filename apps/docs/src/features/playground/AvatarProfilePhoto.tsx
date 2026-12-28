// AvatarProfilePhoto en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";
import { photoTweak } from "./lib/photo";

export { AvatarProfilePhoto as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = { src: photoTweak };
