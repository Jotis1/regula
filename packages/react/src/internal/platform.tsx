// The platforms a stream can go out on, with their logos in one colour (design D1 of redesign-stream). They are copies of
// `SocialTwitchLogoGray` and `SocialYoutubeLogoGray`: `@jotis-me/assets` depends on this package, so it cannot be imported.

/** The platforms with their own logo and colours. */
export type StreamPlatform = "twitch" | "youtube";

const PLATFORMS: Record<StreamPlatform, { name: string; viewBox: string; paths: string[] }> = {
	twitch: {
		name: "Twitch",
		viewBox: "1096 104 24 24",
		paths: [
			"M1116.68 116.734L1113.21 120.163H1107.75L1104.77 123.102V120.163H1100.31V105.959H1116.68V116.734ZM1098.32 104L1097.33 107.919V125.551H1101.8V128H1104.28L1106.76 125.551H1110.73L1118.66 117.715V104H1098.32Z",
			"M1105.76 115.755H1107.75V109.877H1105.76V115.755ZM1111.22 115.755H1113.21V109.877H1111.22V115.755Z",
		],
	},
	youtube: {
		name: "YouTube",
		viewBox: "1336 104 24 24",
		paths: [
			"M1358.75 108.834C1359.12 109.209 1359.39 109.675 1359.52 110.185C1360.02 112.07 1360.02 116 1360.02 116C1360.02 116 1360.02 119.93 1359.52 121.815C1359.39 122.325 1359.12 122.791 1358.75 123.166C1358.37 123.541 1357.91 123.811 1357.4 123.95C1355.52 124.455 1348.02 124.455 1348.02 124.455C1348.02 124.455 1340.52 124.455 1338.65 123.95C1338.14 123.811 1337.67 123.541 1337.3 123.166C1336.93 122.791 1336.66 122.325 1336.53 121.815C1336.02 119.93 1336.02 116 1336.02 116C1336.02 116 1336.02 112.07 1336.53 110.185C1336.66 109.675 1336.93 109.209 1337.3 108.834C1337.67 108.459 1338.14 108.189 1338.65 108.05C1340.52 107.545 1348.02 107.545 1348.02 107.545C1348.02 107.545 1355.52 107.545 1357.4 108.05C1357.91 108.189 1358.37 108.459 1358.75 108.834ZM1351.84 116L1345.57 112.431V119.569L1351.84 116Z",
		],
	},
};

/** The platform's logo in the colour of the text. A platform it does not know paints nothing. */
export function PlatformMark({ platform, size = 16 }: { platform?: StreamPlatform; size?: number }) {
	if (!platform || !Object.hasOwn(PLATFORMS, platform)) return null;
	const p = PLATFORMS[platform];
	return (
		<svg
			role="img"
			aria-label={p.name}
			width={size}
			height={size}
			viewBox={p.viewBox}
			fill="currentColor"
			fillRule="evenodd"
			className="flex-none"
		>
			<title>{p.name}</title>
			{p.paths.map((d) => (
				<path key={d} d={d} />
			))}
		</svg>
	);
}
