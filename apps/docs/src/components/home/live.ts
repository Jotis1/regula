// The shape of the sample stream of the home. What happens in it is in `i18n/<lang>/home.ts`.
import type { ChatMessage, StreamAlertProps } from "@jotis-me/react";

export type EventId = "follow" | "raid" | "superChat";

export interface LiveEvent {
	/** What its button says. */
	name: string;
	alert: StreamAlertProps;
	line: TalkLine;
}

export type TalkLine = Omit<ChatMessage, "id">;
