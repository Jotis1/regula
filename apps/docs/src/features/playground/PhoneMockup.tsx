// PhoneMockup in the interactive example: one file per component, so that each page only loads its own (design D4).
import type { Tweak } from "../../lib/playground";
import { MOBILE_SCREEN } from "./lib/screens";

export { PhoneMockup as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	children: { kind: "content", options: [MOBILE_SCREEN] },
};
