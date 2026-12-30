// VideoPlayer, MessageInput, Carousel, CodeSnippet and CompareSlider after the review (`media-that-works`).
import { act, createEvent, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Carousel, CodeSnippet, CompareSlider, MessageInput, VideoPlayer } from "../src/index.js";
import { expectAccessibleInThemes } from "./helpers.js";

afterEach(() => {
	vi.useRealTimers();
	vi.unstubAllGlobals();
});

describe("VideoPlayer", () => {
	const TRACKS = [
		{ src: "/es.vtt", lang: "es", label: "Español" },
		{ src: "/en.vtt", lang: "en", label: "English" },
	];
	const video = () => document.querySelector("video") as HTMLVideoElement;
	const bar = () =>
		screen.getByRole("button", { name: /Reproducir|Pausa/ }).closest(".absolute") as HTMLElement;

	it("shows the whole video and says that it could not load it", () => {
		render(<VideoPlayer src="/v.mp4" />);
		expect(video().className).toContain("object-contain");
		fireEvent.error(video());
		expect(screen.getByRole("alert").textContent).toBe("No se ha podido cargar el vídeo");
		fireEvent.loadStart(video());
		expect(screen.queryByRole("alert")).toBeNull();
	});

	it("reads a duration that arrives late, and leaves out one without end", () => {
		render(<VideoPlayer src="/v.mp4" />);
		Object.defineProperty(video(), "duration", { value: 65, configurable: true });
		fireEvent.durationChange(video());
		expect(screen.getByText("0:00 / 1:05")).toBeTruthy();
		Object.defineProperty(video(), "duration", { value: Number.POSITIVE_INFINITY, configurable: true });
		fireEvent.durationChange(video());
		expect(screen.getByText("0:00 / 0:00")).toBeTruthy();
	});

	it("on an iPhone, full screen is that of the video", async () => {
		render(<VideoPlayer src="/v.mp4" />);
		const enter = vi.fn();
		Object.assign(video(), { webkitEnterFullscreen: enter });
		await userEvent.click(screen.getByRole("button", { name: "Pantalla completa" }));
		expect(enter).toHaveBeenCalledOnce();
	});

	it("the subtitles button goes through the tracks and ends in none", async () => {
		render(<VideoPlayer src="/v.mp4" tracks={TRACKS} />);
		const button = screen.getByRole("button", { name: "Subtítulos" });
		expect(button.getAttribute("aria-pressed")).toBe("false");
		await userEvent.click(button);
		expect(button.getAttribute("aria-label")).toBe("Subtítulos: Español");
		expect(button.getAttribute("aria-pressed")).toBe("true");
		await userEvent.click(button);
		expect(button.getAttribute("aria-label")).toBe("Subtítulos: English");
		await userEvent.click(button);
		expect(button.getAttribute("aria-pressed")).toBe("false");
	});

	it("paints the subtitles of the moment, over the controls", async () => {
		render(<VideoPlayer src="/v.mp4" tracks={TRACKS} />);
		const cue = { getCueAsHTML: () => new DOMParser().parseFromString("<i>Hola</i>", "text/html").body };
		const track = Object.assign(new EventTarget(), { mode: "disabled", activeCues: [cue] as object[] });
		Object.defineProperty(video(), "textTracks", { value: [track] });
		await userEvent.click(screen.getByRole("button", { name: "Subtítulos" }));
		expect(track.mode).toBe("hidden");
		expect(screen.getByText("Hola")).toBeTruthy();
		track.activeCues = [];
		act(() => void track.dispatchEvent(new Event("cuechange")));
		expect(screen.queryByText("Hola")).toBeNull();
	});

	it("the controls hide only while it plays, and a touch brings them back without stopping it", () => {
		vi.useFakeTimers();
		render(<VideoPlayer src="/v.mp4" />);
		const pause = vi.spyOn(video(), "pause").mockImplementation(() => {});
		Object.defineProperty(video(), "paused", { value: false });
		act(() => vi.advanceTimersByTime(10_000));
		expect(bar().className).not.toContain(" opacity-0");
		fireEvent.play(video());
		act(() => vi.advanceTimersByTime(3000));
		expect(bar().className).toContain(" opacity-0");
		fireEvent.pointerDown(video(), { pointerType: "touch" });
		fireEvent.click(video());
		expect(bar().className).not.toContain(" opacity-0");
		expect(pause).not.toHaveBeenCalled();
		fireEvent.pointerDown(video(), { pointerType: "touch" });
		fireEvent.click(video());
		expect(pause).toHaveBeenCalledOnce();
		fireEvent.pause(video());
		act(() => vi.advanceTimersByTime(10_000));
		expect(bar().className).not.toContain(" opacity-0");
	});

	it("is accessible with subtitles and with the notice", async () => {
		await expectAccessibleInThemes(<VideoPlayer src="/v.mp4" size="lg" tracks={TRACKS} />);
	});
});

/** An app that holds the text and adds an emoji to it. */
function App({ onSend }: { onSend: (text: string) => void }) {
	const [text, setText] = useState("Hola");
	return (
		<MessageInput
			variant="textarea"
			value={text}
			onChange={setText}
			onSend={onSend}
			onEmoji={() => setText(`${text} 🙂`)}
		/>
	);
}

describe("MessageInput", () => {
	const field = () => screen.getByRole("textbox") as HTMLTextAreaElement;

	it("the app puts text in it, and it is emptied after sending", async () => {
		const onSend = vi.fn();
		render(<App onSend={onSend} />);
		await userEvent.click(screen.getByRole("button", { name: "Añadir un emoji" }));
		expect(field().value).toBe("Hola 🙂");
		await userEvent.type(field(), "!{Enter}");
		expect(onSend).toHaveBeenCalledWith("Hola 🙂!");
		expect(field().value).toBe("");
	});

	it("starts with a draft", () => {
		render(<MessageInput defaultValue="Un borrador" />);
		expect(field().value).toBe("Un borrador");
	});

	it("on a touch screen Enter breaks the line, and the button sends", async () => {
		vi.stubGlobal("matchMedia", (q: string) => ({ matches: q !== "(any-pointer: fine)" }));
		const onSend = vi.fn();
		render(<MessageInput onSend={onSend} />);
		await userEvent.type(field(), "Uno{Enter}Dos");
		expect(onSend).not.toHaveBeenCalled();
		await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
		expect(onSend).toHaveBeenCalledWith("Uno\nDos");
	});

	it.each([undefined, "minimal", "textarea", "advanced"] as const)(
		"%s: with something attached it sends without text",
		async (variant) => {
			const onSend = vi.fn();
			const { rerender } = render(
				<MessageInput variant={variant} onSend={onSend} attachments={[false, null]} />,
			);
			const send = () => screen.getByRole("button", { name: "Enviar" }) as HTMLButtonElement;
			expect(send().disabled).toBe(true);
			rerender(<MessageInput variant={variant} onSend={onSend} attachments={<span>mapa.pdf</span>} />);
			expect(screen.getByText("mapa.pdf")).toBeTruthy();
			await userEvent.click(send());
			expect(onSend).toHaveBeenCalledWith("");
		},
	);
});

describe("Carousel", () => {
	const region = () => screen.getByRole("region");
	const track = () => region().querySelector("[style*=translateX]") as HTMLElement;
	const at = (x: number) => ({ clientX: x, pointerId: 1, pointerType: "mouse", button: 0 });
	const slides = [
		<a key="a" href="#uno">
			Uno
		</a>,
		<p key="b">Dos</p>,
		<p key="c">Tres</p>,
	];

	it("the slide follows the pointer, and gives way only a little at the ends", () => {
		render(<Carousel aria-label="Fotos" slides={slides} />);
		const link = screen.getByRole("link");
		fireEvent.pointerDown(link, at(200));
		fireEvent.pointerMove(link, { ...at(197), buttons: 1 });
		expect(track().style.transform).not.toContain("px");
		fireEvent.pointerMove(link, { ...at(180), buttons: 1 });
		expect(track().style.transform).toContain("- 20px");
		expect(track().className).toContain("transition-none");
		fireEvent.pointerMove(link, { ...at(240), buttons: 1 });
		expect(track().style.transform).toContain("+ 10px");
		fireEvent.pointerUp(link, at(220));
		expect(track().style.transform).not.toContain("px");
	});

	it("dragging a link does not open it; pressing it does", () => {
		render(<Carousel aria-label="Fotos" slides={slides} />);
		const link = screen.getByRole("link");
		const press = () => {
			const click = createEvent.click(link, { detail: 1 });
			fireEvent(link, click);
			return click.defaultPrevented;
		};
		fireEvent.pointerDown(link, at(200));
		const native = createEvent.dragStart(link);
		fireEvent(link, native);
		expect(native.defaultPrevented).toBe(true);
		fireEvent.pointerMove(link, { ...at(180), buttons: 1 });
		fireEvent.pointerUp(link, at(180));
		expect(press()).toBe(true);
		fireEvent.pointerDown(link, at(200));
		fireEvent.pointerUp(link, at(200));
		expect(press()).toBe(false);
	});

	it("says the slide only after someone moves it", async () => {
		render(<Carousel aria-label="Fotos" slides={slides} />);
		const said = () => region().querySelector("[aria-live]")?.textContent;
		expect(said()).toBe("");
		await userEvent.click(screen.getByRole("button", { name: "Diapositiva siguiente" }));
		expect(said()).toBe("2 de 3");
	});

	it("with only one slide there are no arrows nor dots", () => {
		render(<Carousel aria-label="Fotos" slides={[<p key="a">Uno</p>]} />);
		expect(screen.queryAllByRole("button")).toEqual([]);
	});
});

describe("CodeSnippet", () => {
	it("puts the title over the code, unless there are several tabs", () => {
		const { rerender, container } = render(<CodeSnippet title="Form.tsx" code="const a = 1" />);
		expect(screen.getByText("Form.tsx")).toBeTruthy();
		rerender(<CodeSnippet variant="vertical" title="Form.tsx" code="const a = 1" />);
		expect(screen.getByText("Form.tsx")).toBeTruthy();
		expect(screen.getAllByRole("button", { name: "Copiar código" })).toHaveLength(1);
		rerender(
			<CodeSnippet
				title="Form.tsx"
				tabs={[
					{ label: "a", code: "a" },
					{ label: "b", code: "b" },
				]}
			/>,
		);
		expect(container.textContent).not.toContain("Form.tsx");
	});

	it("each tab has the colours of its language", async () => {
		const { container } = render(
			<CodeSnippet
				language="sql"
				tabs={[
					{ label: "consulta", code: "select 1 -- nota" },
					{ label: "estilos", code: "a { color: #fff }", language: "css" },
				]}
			/>,
		);
		const comment = () => container.querySelector("code .text-utility-green-700")?.textContent;
		expect(comment()).toBe("-- nota");
		await userEvent.click(screen.getByRole("tab", { name: "estilos" }));
		expect(comment()).toBeUndefined();
	});
});

it("CompareSlider keeps its proportion, and then the height does not count", () => {
	const { container } = render(
		<CompareSlider label="Tema" before="a" after="b" ratio="16 / 9" height={500} />,
	);
	const box = container.firstElementChild as HTMLElement;
	expect(box.style.aspectRatio).toBe("16 / 9");
	expect(box.style.height).toBe("");
});
