// The texts of the events of the stream, for the examples of StreamAlert and StreamEvents.
import { streamEventsEn } from "@jotis-me/react";
import type { Tweak } from "../../../lib/playground";
import { node } from "./options";

export const eventLabels: Tweak = {
	kind: "content",
	options: [node("En inglés", streamEventsEn, "streamEventsEn", ["streamEventsEn"])],
};
