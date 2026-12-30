// Apart from `en`, like the Spanish ones from `es`: only an app that shows events of a stream carries these texts.
import { formatNumber } from "../internal/format.js";
import { plural } from "../internal/plural.js";
import type { StreamEventText, StreamEventType } from "../internal/stream.js";

const LOCALE = "en-GB";

const months = (n: number) => plural(LOCALE, n, { one: "month", other: "months" });
const inARow = (n: number) => plural(LOCALE, n, { one: "stream in a row", other: "streams in a row" });
const subs = (n: number) => plural(LOCALE, n, { one: "gifted subscription", other: "gifted subscriptions" });
const memberships = (n: number) =>
	plural(LOCALE, n, { one: "gifted membership", other: "gifted memberships" });
const viewers = (n: number) => plural(LOCALE, n, { one: "viewer", other: "viewers" });
const bits = (n: number) => plural(LOCALE, n, { one: "bit", other: "bits" });
const jewels = (n: number) => plural(LOCALE, n, { one: "jewel", other: "jewels" });
const count = (n: number, unit: (n: number) => string) => `${formatNumber(n, undefined, LOCALE)} ${unit(n)}`;

/**
 * Texts of each type of event of the stream, in British English, for the `labels` of `StreamAlert` and `StreamEvents`:
 * `<StreamAlert labels={streamEventsEn} />`. They do not come in `en`.
 */
export const streamEventsEn: Record<StreamEventType, StreamEventText> = {
	follow: { name: "New follower", detail: () => "There's no going back now." },
	sub: {
		name: "New subscription",
		detail: ({ tier }) => (tier ? `Tier ${tier} subscription.` : "Thanks for the support."),
	},
	resub: {
		name: "Subscription renewed",
		unit: months,
		detail: ({ months: n }) => (n ? `Around for ${count(n, months)}.` : "Still around."),
	},
	gift: {
		name: "Gifted subscriptions",
		unit: subs,
		detail: ({ amount = 1 }) => `${count(amount, subs)} for the chat.`,
	},
	raid: {
		name: "Incoming raid",
		unit: viewers,
		detail: ({ amount = 0 }) => `${count(amount, viewers)} just landed.`,
	},
	bits: { name: "Bits", unit: bits, detail: ({ amount = 0 }) => `${count(amount, bits)}.` },
	donation: { name: "Donation" },
	redemption: {
		name: "Points redeemed",
		detail: ({ reward }) => (reward ? `Redeemed ${reward}.` : "Redeemed a reward."),
	},
	streak: {
		name: "Watch streak",
		unit: inARow,
		detail: ({ amount }) => (amount ? `${count(amount, inARow)}.` : "Never misses one."),
	},
	charity: { name: "Charity donation" },
	hype: { name: "Hype train", detail: () => "The chat got carried away." },
	subscriber: { name: "New subscriber", detail: () => "Sticking around for the channel." },
	member: {
		name: "New member",
		detail: ({ tier }) => (tier ? `Level ${tier} member.` : "Thanks for the support."),
	},
	milestone: {
		name: "Member anniversary",
		unit: months,
		detail: ({ months: n }) => (n ? `Member for ${count(n, months)}.` : "Still around."),
	},
	memberGift: {
		name: "Gifted memberships",
		unit: memberships,
		detail: ({ amount = 1 }) => `${count(amount, memberships)} for the chat.`,
	},
	superChat: { name: "Super Chat" },
	superSticker: { name: "Super Sticker" },
	jewels: {
		name: "Gift with jewels",
		unit: jewels,
		detail: ({ amount = 0 }) => `${count(amount, jewels)}.`,
	},
};
