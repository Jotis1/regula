// Turns an emote set of the 7TV API into what `emotes` takes (design D6 of redesign-stream). The app asks for the set:
// this only reads it, and it comes from outside, so whatever does not have the expected shape is left out.
import type { ChatEmote, ChatEmotes } from "./emotes.js";

type Loose = Record<string, unknown>;
const obj = (v: unknown): Loose => (typeof v === "object" && v !== null ? (v as Loose) : {});
const list = (v: unknown): Loose[] => (Array.isArray(v) ? v.map(obj) : []);
const side = (v: unknown) => (typeof v === "number" && v > 0 && Number.isFinite(v) ? v : undefined);

/** `https` addresses only. 7TV sends them without a protocol: `//cdn.7tv.app/emote/…`. */
function address(base: unknown, file: unknown): string | undefined {
	if (typeof base !== "string" || typeof file !== "string") return undefined;
	const url = `${base.startsWith("//") ? "https:" : ""}${base}/${file}`;
	return /^https:\/\/[^\s/]+\/\S+$/.test(url) ? url : undefined;
}

/**
 * Emotes of a 7TV set by name, ready for the `emotes` of ChatBox. Takes the answer of `/v3/emote-sets/<id>`, or the
 * `emote_set` of `/v3/users/twitch/<id>`. What it does not recognize is skipped.
 */
export function sevenTvEmotes(set: unknown): ChatEmotes {
	const found: [string, ChatEmote][] = [];
	for (const item of list(obj(set).emotes)) {
		const data = obj(item.data);
		const host = obj(data.host);
		const webp = list(host.files).filter((f) => f.format === "WEBP");
		// Twice the size it is shown at; WebP because the browser in OBS always reads it
		const file = webp.find((f) => f.name === "2x.webp") ?? webp[0];
		const url = address(host.url, file?.name);
		if (typeof item.name !== "string" || !item.name || !file || !url) continue;
		const emote: ChatEmote = { url };
		const still = data.animated === true ? address(host.url, file.static_name) : undefined;
		if (still) emote.still = still;
		const width = side(file.width);
		const height = side(file.height);
		if (width && height) Object.assign(emote, { width, height });
		// Zero width: bit 1 in the set, bit 256 in the emote
		if ((Number(item.flags) & 1) !== 0 || (Number(data.flags) & 256) !== 0) emote.overlay = true;
		found.push([item.name, emote]);
	}
	// fromEntries makes own keys, also for a name such as "__proto__"
	return Object.fromEntries(found);
}
