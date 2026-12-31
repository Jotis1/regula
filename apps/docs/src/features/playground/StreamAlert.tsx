// StreamAlert in the interactive example: one file per component, so that each page only loads its own (design D4).
import type { Tweak } from "../../lib/playground";
import { eventLabels } from "./lib/event-labels";

export { StreamAlert as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = { labels: eventLabels };
