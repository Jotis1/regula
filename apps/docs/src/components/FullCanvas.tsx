// Island of the full-size page (design §10): it paints a Stream canvas with `scale={1}`, which measures the same as in
// OBS or on Twitch. It is an island because the countdown of StreamScene runs on the client.
import { ChannelBanner, StreamScene } from "@jotis-me/react";
import type { ComponentType } from "react";
import type { Lang } from "../lib/i18n";
import { InLang } from "./InLang";

const canvases: Record<string, ComponentType<Record<string, unknown>>> = {
	StreamScene: StreamScene as ComponentType<Record<string, unknown>>,
	ChannelBanner: ChannelBanner as ComponentType<Record<string, unknown>>,
};

export function FullCanvas({
	name,
	props,
	lang,
}: {
	name: string;
	props: Record<string, unknown>;
	lang: Lang;
}) {
	const Canvas = canvases[name];
	return Canvas ? (
		<InLang lang={lang}>
			<Canvas {...props} scale={1} />
		</InLang>
	) : null;
}
