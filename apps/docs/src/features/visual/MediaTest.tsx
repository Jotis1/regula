// Video, message, carousel and code cases for the test page `visual/media-test`, in the three browsers.
import { Badge, Carousel, CodeSnippet, CompareSlider, MessageInput, VideoPlayer } from "@jotis-me/react";
import { useState } from "react";

const Slide = ({ n }: { n: number }) => (
	<div className="flex h-40 items-center justify-center bg-secondary font-semibold text-secondary">
		Diapositiva {n}
	</div>
);
const TRACKS = [{ src: "/media-test/es.vtt", lang: "es", label: "Español" }];

export function MediaTest() {
	const [sent, setSent] = useState<string>();
	return (
		<div className="grid grid-cols-[minmax(0,1fr)] gap-6">
			{/* The test serves the video and the subtitles */}
			<div data-case="video">
				<VideoPlayer src="/media-test/vertical.webm" tracks={TRACKS} />
			</div>
			<div data-case="video-lg">
				<VideoPlayer size="lg" src="/media-test/vertical.webm" tracks={TRACKS} />
			</div>
			<div data-case="video-bad">
				<VideoPlayer src="/media-test/missing.webm" />
			</div>
			<div data-case="message">
				<MessageInput onSend={setSent} />
				<output>{sent}</output>
			</div>
			<div data-case="message-files">
				<MessageInput variant="minimal" attachments={<Badge>mapa.pdf</Badge>} />
			</div>
			<div data-case="carousel">
				<Carousel
					aria-label="Enlaces"
					slides={[1, 2, 3].map((n) => (
						<a key={n} href={`#s${n}`} className="block no-underline">
							<Slide n={n} />
						</a>
					))}
				/>
			</div>
			<div data-case="strip">
				<Carousel
					variant="strip"
					aria-label="Tira"
					slides={[1, 2, 3, 4, 5].map((n) => <Slide key={n} n={n} />)}
				/>
			</div>
			<div data-case="strip-fits">
				<Carousel
					variant="strip"
					aria-label="Corta"
					slideWidth={100}
					slides={[<Slide key="1" n={1} />]}
				/>
			</div>
			<div data-case="tabs">
				<CodeSnippet
					tabs={["npm install", "pnpm add", "yarn add", "bun add", "deno add", "Dockerfile"].map(
						(label) => ({ label, code: `${label} @jotis-me/react`, language: "bash" }),
					)}
				/>
			</div>
			<div data-case="title">
				<CodeSnippet title="Formulario.tsx" language="tsx" code="const a = 1;" />
			</div>
			<div data-case="compare" className="max-w-80">
				<CompareSlider label="Tema" ratio="16 / 9" before={<Slide n={1} />} after={<Slide n={2} />} />
			</div>
		</div>
	);
}
