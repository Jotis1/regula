// ScreenMockup in the interactive example: one file per component, so that each page only loads its own (design D4).
import { ScreenMockup, type ScreenMockupProps } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";
import { DESKTOP_SCREEN, MOBILE_SCREEN } from "./lib/screens";

export function Component(props: ScreenMockupProps) {
	return <ScreenMockup className="mx-auto" {...props} />;
}

export const tweaks: Record<string, Tweak> = {
	children: { kind: "content", options: [DESKTOP_SCREEN, MOBILE_SCREEN] },
};
