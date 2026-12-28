// PhoneMockup en el ejemplo interactivo: un fichero por componente para que cada pagina cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";
import { MOBILE_SCREEN } from "./lib/screens";

export { PhoneMockup as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	children: { kind: "content", options: [MOBILE_SCREEN] },
};
