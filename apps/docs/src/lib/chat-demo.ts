// A chat of two platforms at once, for the examples of ChatBox. The emotes are drawn here: the site asks no other server.
import type { ChatEmotes, ChatMessage } from "@jotis-me/react";

const svg = (body: string) =>
	`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">${body}</svg>`)}`;
// color-fijo: drawings of the example emotes, which are art and not interface
const cat = (color: string, face: string, move = "") =>
	`<g>${move}<path d="M10 8l14 10h16L54 8v30a22 20 0 0 1-44 0z" fill="${color}" stroke="#1a1626" stroke-width="3" stroke-linejoin="round"/>${face}</g>`;
const EYES = '<circle cx="23" cy="34" r="4" fill="#1a1626"/><circle cx="41" cy="34" r="4" fill="#1a1626"/>';
const HAPPY = `${EYES}<path d="M26 43q6 6 12 0" fill="none" stroke="#1a1626" stroke-width="3" stroke-linecap="round"/>`;
const LAUGH =
	'<path d="M17 33q5-6 10 0M37 33q5-6 10 0" fill="none" stroke="#1a1626" stroke-width="3"/><path d="M22 41h20q-2 12-10 12T22 41z" fill="#1a1626"/>';
const SCARED =
	'<circle cx="22" cy="33" r="7" fill="#fff"/><circle cx="42" cy="33" r="7" fill="#fff"/><circle cx="22" cy="33" r="2.5"/><circle cx="42" cy="33" r="2.5"/><ellipse cx="32" cy="48" rx="4" ry="5" fill="#1a1626"/>';
const HOP =
	'<animateTransform attributeName="transform" type="translate" values="0 6;0 -4;0 6" dur=".6s" repeatCount="indefinite"/>';
const FALL =
	'<animateTransform attributeName="transform" type="translate" values="0 -6;0 6" dur="1.2s" repeatCount="indefinite"/>';
const FLAKES = [8, 22, 38, 54, 14, 46]
	.map((x, i) => `<circle cx="${x}" cy="${(i * 13) % 64}" r="3" fill="#fff"/>`)
	.join("");
const size = { width: 64, height: 64 };

export const DEMO_EMOTES: ChatEmotes = {
	gatoHype: { url: svg(cat("#ffb347", LAUGH, HOP)), still: svg(cat("#ffb347", LAUGH)), ...size },
	gatoSusto: { url: svg(cat("#c4b5fd", SCARED)), ...size },
	gatoOk: { url: svg(cat("#86e0a8", HAPPY)), ...size },
	nieve: { url: svg(`<g>${FLAKES}${FALL}</g>`), still: svg(FLAKES), overlay: true, ...size },
};

export const DEMO_CHAT: ChatMessage[] = [
	{
		platform: "twitch",
		user: "lucia_pixel",
		tone: "pink",
		badges: ["leadMod", "founder"],
		text: "Buenas noches gatoOk",
	},
	{
		platform: "youtube",
		user: "Ford Retro",
		tone: "sky",
		badges: ["member"],
		text: "¿Hoy toca acabar el capítulo?",
	},
	{
		platform: "twitch",
		user: "Pixel_Panda",
		tone: "emerald",
		badges: ["sub", "bits"],
		text: "gatoHype gatoHype gatoHype",
	},
	{
		platform: "twitch",
		user: "cafeconleche",
		tone: "orange",
		text: "Llego nuevo, ¿de qué va el juego?",
		first: true,
	},
	{
		platform: "youtube",
		type: "superChat",
		user: "Zaphod en Directo",
		amount: 20,
		text: "Para el café. Que se note la ojera.",
	},
	{
		platform: "twitch",
		user: "TioBigotes",
		tone: "sky",
		badges: ["vip"],
		text: "De terror, pero con risas gatoSusto nieve",
		replyTo: { user: "cafeconleche", text: "Llego nuevo, ¿de qué va el juego?" },
	},
	{
		platform: "twitch",
		type: "event",
		event: "resub",
		user: "fordXL",
		text: "lleva 14 meses por aquí",
	},
	{
		platform: "twitch",
		type: "highlight",
		user: "ElSilencioso",
		tone: "purple",
		badges: ["gifter"],
		text: "Mira detrás del cuadro antes de bajar",
	},
	{ platform: "twitch", type: "deleted", user: "spam_4000", text: "" },
	{
		platform: "youtube",
		type: "announcement",
		user: "Arthur Dent",
		tone: "pink",
		badges: ["mod", "member"],
		text: "A las 23:00 sorteamos dos claves del juego.",
	},
];
