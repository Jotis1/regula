// ScreenMockup en el ejemplo interactivo: un fichero por componente para que cada pagina cargue solo el suyo (design D4).
import { ScreenMockup, type ScreenMockupProps } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";
import { DESKTOP_SCREEN, MOBILE_SCREEN } from "./lib/screens";

export function Component(props: ScreenMockupProps) {
	return <ScreenMockup className="mx-auto" {...props} />;
}

export const tweaks: Record<string, Tweak> = {
	children: { kind: "content", options: [DESKTOP_SCREEN, MOBILE_SCREEN] },
};
