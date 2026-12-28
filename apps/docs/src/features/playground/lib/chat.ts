// The emotes of the chats of the examples. They are drawings in the page: the code names files instead.
import { DEMO_EMOTES } from "../../../lib/chat-demo";
import type { ContentOption } from "../../../lib/playground";

export const EMOTES: ContentOption = {
	label: "Los de ejemplo",
	value: DEMO_EMOTES,
	code: `{
	gatoHype: { url: "/emotes/gato-hype.webp", width: 64, height: 64 },
	gatoSusto: { url: "/emotes/gato-susto.webp", width: 64, height: 64 },
	gatoOk: { url: "/emotes/gato-ok.webp", width: 64, height: 64 },
}`,
};
