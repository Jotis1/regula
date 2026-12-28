// The photo and the logo of the company, ready for Avatar and AvatarLabel: a logo is a node, which does not cross from Astro.
import { SocialStripeLogo } from "@jotis-me/assets/logos";
import type { Tweak } from "../../../lib/playground";
import { photoTweak } from "./photo";

export const avatarTweaks: Record<string, Tweak> = {
	src: photoTweak,
	company: {
		kind: "content",
		options: [
			{
				label: "Stripe",
				value: <SocialStripeLogo />,
				code: "<SocialStripeLogo />",
				imports: { "@jotis-me/assets/logos": ["SocialStripeLogo"] },
			},
		],
	},
};
