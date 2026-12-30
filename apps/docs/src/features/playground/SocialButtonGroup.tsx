// SocialButtonGroup en el ejemplo interactivo (un fichero por componente: design D4): sus hijos son botones, que se
// eligen entre opciones preparadas.
import { SocialAppleLogoGray, SocialFacebookLogo, SocialGoogleLogo } from "@jotis-me/assets/logos";
import { SocialButton } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { SocialButtonGroup as Component } from "@jotis-me/react";

const LOGOS = { "@jotis-me/assets/logos": ["SocialAppleLogoGray", "SocialFacebookLogo", "SocialGoogleLogo"] };

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			{
				label: "Google, Facebook y Apple",
				value: (
					<>
						<SocialButton provider="google" variant="color" logo={<SocialGoogleLogo />} />
						<SocialButton provider="facebook" variant="color" logo={<SocialFacebookLogo />} />
						<SocialButton provider="apple" variant="color" logo={<SocialAppleLogoGray />} />
					</>
				),
				code: [
					'<SocialButton provider="google" variant="color" logo={<SocialGoogleLogo />} />',
					'<SocialButton provider="facebook" variant="color" logo={<SocialFacebookLogo />} />',
					'<SocialButton provider="apple" variant="color" logo={<SocialAppleLogoGray />} />',
				].join("\n"),
				imports: { "@jotis-me/react": ["SocialButton"], ...LOGOS },
			},
			{
				label: "Solo los logos",
				value: (
					<>
						<SocialButton
							iconOnly
							provider="google"
							variant="color"
							logo={<SocialGoogleLogo />}
						/>
						<SocialButton
							iconOnly
							provider="facebook"
							variant="color"
							logo={<SocialFacebookLogo />}
						/>
						<SocialButton
							iconOnly
							provider="apple"
							variant="color"
							logo={<SocialAppleLogoGray />}
						/>
					</>
				),
				code: [
					'<SocialButton iconOnly provider="google" variant="color" logo={<SocialGoogleLogo />} />',
					'<SocialButton iconOnly provider="facebook" variant="color" logo={<SocialFacebookLogo />} />',
					'<SocialButton iconOnly provider="apple" variant="color" logo={<SocialAppleLogoGray />} />',
				].join("\n"),
				imports: { "@jotis-me/react": ["SocialButton"], ...LOGOS },
			},
		],
	},
};
