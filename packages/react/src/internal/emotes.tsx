// Emotes in a chat text (design D6 of redesign-stream): the app brings the list, and nothing here asks a server for it.
import { cx } from "./cx.js";
import { splitLinks } from "./links.js";
import { StreamImage } from "./stream-image.js";

/** The image of an emote. */
export interface ChatEmote {
	/** Image of the emote. */
	url: string;
	/** Image that does not move, for people who ask for less motion. */
	still?: string;
	/** With `height`, keeps the emote's place while its image loads. */
	width?: number;
	/** Its height in px, next to `width`. */
	height?: number;
	/** Goes on top of the emote before it, in the same place. */
	overlay?: boolean;
}

/** Emotes by name, as people write them in the chat. */
export type ChatEmotes = Record<string, ChatEmote>;

interface Placed {
	name: string;
	emote: ChatEmote;
}
type Piece = string | Placed[];

/** Splits a text into plain text and emotes, each with the ones that go on top of it. Whole words, own keys only. */
export function splitEmotes(text: string, emotes: ChatEmotes): Piece[] {
	const pieces: Piece[] = [];
	for (const word of text.split(/(\s+)/)) {
		const emote = Object.hasOwn(emotes, word) ? emotes[word] : undefined;
		const last = pieces.at(-1);
		if (!emote) {
			if (typeof last === "string") pieces[pieces.length - 1] = last + word;
			else if (word) pieces.push(word);
			continue;
		}
		const before = typeof last === "string" && !last.trim() ? pieces.at(-2) : last;
		if (emote.overlay && Array.isArray(before)) {
			before.push({ name: word, emote });
			if (last !== before) pieces.pop();
		} else pieces.push([{ name: word, emote }]);
	}
	return pieces;
}

function Emote({ stack, big }: { stack: Placed[]; big: boolean }) {
	return (
		<span
			className={cx(
				"relative mx-0.5 inline-block max-w-full",
				big ? "h-[2.6em] align-middle" : "h-[1lh] align-top",
			)}
		>
			{stack.map(({ name, emote: e }, i) => (
				<StreamImage
					// biome-ignore lint/suspicious/noArrayIndexKey: the stack does not change its order
					key={i}
					src={e.url}
					still={e.still}
					// One that goes on top has no place of its own for its name
					fallback={i === 0 ? name : <span className="sr-only">{name}</span>}
					alt={name}
					title={name}
					width={e.width}
					height={e.height}
					className={cx(
						"object-contain",
						i === 0 ? "h-full w-auto max-w-full" : "absolute inset-0 size-full max-w-none",
					)}
					style={i === 0 && e.width && e.height ? { aspectRatio: e.width / e.height } : undefined}
				/>
			))}
		</span>
	);
}

/** A message with nothing but emotes shows them bigger. */
export const onlyEmotes = (text: string, emotes: ChatEmotes = {}) =>
	text
		.trim()
		.split(/\s+/)
		.every((word) => Object.hasOwn(emotes, word));

/**
 * The text of a message: links underlined, emotes as images. Always from plain text, never from HTML. In a `bdi`, so that
 * what somebody writes does not turn around what is next to it.
 */
export function ChatText({ text, emotes }: { text: string; emotes?: ChatEmotes }) {
	const parts = splitLinks(text).map((p) => ({
		link: p.link,
		pieces: p.link || !emotes ? [p.text] : splitEmotes(p.text, emotes),
	}));
	const big = onlyEmotes(text, emotes);
	const shown = parts.map((p, i) =>
		p.link ? (
			// biome-ignore lint/suspicious/noArrayIndexKey: los trozos no cambian de orden.
			<span key={i} className="text-brand-secondary underline underline-offset-2">
				{p.pieces[0] as string}
			</span>
		) : (
			p.pieces.map((x, j) =>
				// biome-ignore lint/suspicious/noArrayIndexKey: los trozos no cambian de orden.
				typeof x === "string" ? x : <Emote key={`${i}-${j}`} stack={x} big={big} />,
			)
		),
	);
	return <bdi>{shown}</bdi>;
}
