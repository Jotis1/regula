// Every text of the components that a Server Component can also paint comes out of `RegulaMessages` (spec
// component-library, «Proveedor de textos»). Each one is painted with a catalogue whose texts are their own keys.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
// biome-ignore lint/performance/noNamespaceImport: it paints almost all the components
import * as R from "../src/index.js";

type Tree = { [key: string]: unknown };
/** `close` → «[close]»; `rating(4.5, 5)` → «[rating 4.5 5]». */
const marked = (group: Tree, path = ""): Tree =>
	Object.fromEntries(
		Object.entries(group).map(([key, value]) => {
			const at = path + key;
			if (typeof value === "function")
				return [
					key,
					(...args: unknown[]) => `[${at} ${args.map((a) => JSON.stringify(a)).join(" ")}]`,
				];
			if (typeof value === "string") return [key, key === "locale" ? "en-GB" : `[${at}]`];
			return [key, Array.isArray(value) ? value : marked(value as Tree, `${at}.`)];
		}),
	);
const catalogue = marked(R.es) as unknown as R.Messages;

/** The texts, names, tooltips and placeholders on the page. */
const written = (element: ReactElement) => {
	const { container, unmount } = render(
		<R.RegulaMessages messages={catalogue}>{element}</R.RegulaMessages>,
	);
	const names = [...container.querySelectorAll("*")].flatMap((e) =>
		["aria-label", "title", "placeholder", "alt"].map((name) => e.getAttribute(name) ?? ""),
	);
	const all = [container.textContent, ...names].join("\n");
	unmount();
	return all;
};

const no = () => {};
const chat = { id: "1", user: "Ada", text: "Hola" };
const OPTIONS = [
	{ id: "a", label: "A", votes: 1000, users: 1000 },
	{ id: "b", label: "B", votes: 1 },
];
const RULE = [{ value: "x", label: "X" }];
const BADGES = Object.keys(R.es.chatBadge) as R.ChatBadgeType[];

/** With their optional parts in sight. */
const SHOWN: Record<string, ReactElement> = {
	ActivityFeed: <R.ActivityFeed items={[{ name: "Ada", action: "sube", unread: true }] as never} />,
	Alert: <R.Alert title="A" onClose={no} />,
	Avatar: (
		<>
			<R.Avatar initials="A" alt="Ada" status="online" />
			<R.Avatar initials="A" status="offline" />
			<R.Avatar initials="A" alt="Ada" badge="verified" />
			<R.Avatar initials="A" badge="count" count={3} />
		</>
	),
	AvatarGroup: <R.AvatarGroup items={[{ initials: "A" }, { initials: "B" }]} max={1} onAdd={no} />,
	AvatarProfilePhoto: <R.AvatarProfilePhoto initials="A" alt="Ada" verified />,
	Badge: <R.Badge onRemove={no}>A</R.Badge>,
	BlogPostCard: <R.BlogPostCard href="/" title="A" image="/a.png" meta="overlay" />,
	Breadcrumbs: <R.Breadcrumbs items={[{ label: "A" }]} />,
	CamFrame: <R.CamFrame live name="Ada" />,
	CardHeader: <R.CardHeader title="A" menu />,
	ChannelBanner: <R.ChannelBanner schedule={[{ day: "L", time: "10" }] as never} />,
	ChatBadge: (
		<>
			{BADGES.map((type) => (
				<R.ChatBadge key={type} type={type} />
			))}
		</>
	),
	ChatBox: <R.ChatBox messages={[chat]} onSelect={no} selectedId="1" />,
	CloseButton: <R.CloseButton />,
	CreditCard: <R.CreditCard />,
	DataList: <R.DataList items={[{ label: "A", value: null }]} />,
	ExampleCard: (
		<>
			{(["do", "dont", "instead", "better"] as const).map((verdict) => (
				<R.ExampleCard key={verdict} verdict={verdict} caption="A">
					A
				</R.ExampleCard>
			))}
		</>
	),
	FieldGroup: (
		<R.FieldGroup label="A" required>
			A
		</R.FieldGroup>
	),
	FilterBar: (
		<>
			<R.FilterBar
				segments={RULE as never}
				search
				onOpenFilters={no}
				activeFilters={["A"]}
				onClear={no}
			/>
			<R.FilterBar variant="dropdowns-date" onOpenFilters={no} onOpenSearch={no} onClear={no} />
			<R.FilterBar
				variant="advanced"
				conditions={[{ field: "x", operator: "x", value: "" }]}
				conditionFields={RULE}
				conditionOperators={RULE}
				onConditionsChange={no}
				onOpenFilters={no}
			/>
		</>
	),
	InlineCTA: <R.InlineCTA title="A" type="email" />,
	JobPostCard: <R.JobPostCard href="/" title="A" variant="card-link" />,
	Message: (
		<>
			<R.Message sent status="failed" onRetry={no} reactions={[{ emoji: "👍", count: 2 }]}>
				A
			</R.Message>
			<R.Message sent status="read" actions={[{ label: "A", icon: null, onClick: no }] as never}>
				A
			</R.Message>
			<R.Message sent status="unread" type="typing" />
			<R.Message type="audio" audio={{ duration: "0:10", src: "/a.mp3" }} />
		</>
	),
	MetricCard: (
		<>
			{(["up", "down", "flat"] as const).map((trend) => (
				<R.MetricCard key={trend} label="A" value="1" change="1 %" trend={trend} menu />
			))}
		</>
	),
	NowPlaying: (
		<>
			<R.NowPlaying title="A" progress={0.5} />
			<R.NowPlaying title="A" paused />
		</>
	),
	PageHeader: <R.PageHeader title="A" back={{ href: "/" }} />,
	Pager: <R.Pager previous={{ href: "/", label: "A" }} next={{ href: "/", label: "B" }} />,
	PaginationDots: (
		<>
			<R.PaginationDots total={3} current={1} />
			<R.PaginationDots total={3} current={1} onChange={no} aria-label="A" />
		</>
	),
	ProgressSteps: (
		<R.ProgressSteps
			variant="minimal"
			steps={[{ title: "A" }, { title: "B" }, { title: "C" }]}
			current={1}
		/>
	),
	QRCode: <R.QRCode value={"x".repeat(5000)} label="A" />,
	Rating: <R.Rating value={4.5} />,
	SectionLabel: <R.SectionLabel title="A" required help="B" />,
	SkipLink: <R.SkipLink />,
	SocialButton: (
		<>
			{(["google", "facebook", "apple", "x", "figma", "dribbble"] as const).map((provider) => (
				<R.SocialButton key={provider} provider={provider} logo={null} iconOnly={provider === "x"} />
			))}
		</>
	),
	Spinner: <R.Spinner />,
	StreamEvents: <R.StreamEvents items={[]} />,
	StreamGoal: (
		<>
			<R.StreamGoal label="A" current={0} goal={1000} level={2} />
			<R.StreamGoal label="A" current={1} goal={1} />
		</>
	),
	StreamPinnedMessage: <R.StreamPinnedMessage message={chat} />,
	StreamPoll: (
		<>
			<R.StreamPoll title="A" options={OPTIONS} seconds={90} />
			<R.StreamPoll title="A" options={OPTIONS} type="prediction" state="locked" />
			<R.StreamPoll title="A" options={OPTIONS} state="ended" winnerId="a" />
			<R.StreamPoll title="A" options={OPTIONS} state="ended" />
		</>
	),
	StreamScene: (
		<>
			{(["starting", "brb", "ending", "offline"] as const).map((type) => (
				<R.StreamScene key={type} type={type} />
			))}
		</>
	),
	StreamStatus: (
		<>
			<R.StreamStatus viewers={1000} uptime="1 h" />
			<R.StreamStatus status="rerun" />
			<R.StreamStatus status="offline" />
		</>
	),
	Tag: (
		<>
			<R.Tag onRemove={no}>A</R.Tag>
			<R.Tag onRemove={no}>
				<b>A</b>
			</R.Tag>
		</>
	),
	Testimonial: <R.Testimonial name="Ada" quote="A" onPrevious={no} onNext={no} />,
	"chat-line": (
		<R.ChatBox
			messages={[
				{ ...chat, id: "1", type: "highlight" },
				{ ...chat, id: "2", type: "announcement" },
				{ ...chat, id: "3", type: "deleted" },
				{ ...chat, id: "4", first: true, replyTo: { user: "B", text: "C" } },
			]}
		/>
	),
};

/** In sight only while the mouse stops the chat (chat-box.test.tsx) or an audio plays (message-variants.test.tsx). */
const ELSEWHERE = ["chatPaused", "chatMessage.pause"];

const src = join(import.meta.dirname, "../src");
const sources = ["components", "internal"].flatMap((folder) =>
	readdirSync(join(src, folder)).map((file) => ({
		file: `${folder}/${file}`,
		name: file.replace(/\.tsx?$/, ""),
		code: readFileSync(join(src, folder, file), "utf8"),
	})),
);
const speaking = sources.filter(({ code }) => /\bsay\(/.test(code) && !code.includes("export function say"));

describe("los textos siguen al proveedor", () => {
	it("nadie toma un texto del catálogo español sin pasar por él", () => {
		const direct = sources.filter(({ code }) =>
			/import \{[^}]*\bes\b[^}]*\} from "\.\.\/messages\/es\.js"/.test(code),
		);
		expect(direct.map(({ file }) => file).sort()).toEqual([
			"components/RegulaMessages.tsx",
			"internal/say.tsx",
		]);
	});

	it("todos los que dicen algo están en la lista", () => {
		expect(speaking.map(({ name }) => name).sort()).toEqual(Object.keys(SHOWN).sort());
	});

	it.each(speaking.map(({ name, code }) => [name, code] as const))("%s", (name, code) => {
		const text = written(SHOWN[name] as ReactElement);
		const keys = [...code.matchAll(/\bsay\(\s*"([^"]+)"/g)]
			.map(([, key]) => key as string)
			.filter((key) => !ELSEWHERE.includes(key));
		expect(keys.filter((key) => !text.includes(`[${key}]`) && !text.includes(`[${key} `))).toEqual([]);
	});

	it("los que eligen la clave por un tipo dicen la de todos", () => {
		const all = Object.values(SHOWN).map(written).join("\n");
		const keys = [
			...["online", "offline", "exampleDo", "exampleDont", "exampleInstead", "exampleBetter"],
			...["streamLive", "streamRerun", "streamOffline"],
			...BADGES.map((type) => `chatBadge.${type}`),
			...Object.keys(R.es.signInWith).map((provider) => `signInWith.${provider}`),
			...Object.keys(R.es.streamScene).flatMap((type) =>
				["badge", "title", "sub"].map((part) => `streamScene.${type}.${part}`),
			),
		];
		expect(keys.filter((key) => !all.includes(`[${key}]`))).toEqual([]);
	});
});

describe("las cifras del directo", () => {
	const plain = (element: ReactElement, messages: R.MessagesOverride = R.en) => {
		const { container, unmount } = render(
			<R.RegulaMessages messages={messages}>{element}</R.RegulaMessages>,
		);
		const text = container.textContent;
		unmount();
		return text;
	};

	it("siguen el idioma del catálogo, también dentro de una frase", () => {
		const goal = plain(<R.StreamGoal label="A" current={0} goal={1000} />);
		expect(goal).toContain(R.en.goalRemaining("1,000"));
		expect(goal).toContain("/ 1,000");
		expect(goal).toContain("0%");
		expect(plain(<R.StreamPoll title="A" options={OPTIONS} />)).toContain("1,000 votes");
		expect(plain(<R.StreamAlert type="raid" user="Ada" amount={1284} />)).toContain("1,284");
		expect(plain(<R.StreamEvents items={[{ type: "donation", user: "Ada", amount: 5 }]} />)).toContain(
			"€5.00",
		);
	});

	it("su propio locale manda", () => {
		const own = plain(<R.StreamGoal label="A" current={0} goal={1000} locale="es-ES" />);
		expect(own).toContain(R.en.goalRemaining("1.000"));
	});

	it("sin proveedor, en español", () => {
		const { container } = render(<R.StreamGoal label="A" current={0} goal={1000} />);
		expect(container.textContent).toContain("Faltan 1.000 para la meta.");
	});
});
