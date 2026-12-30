// Fake logos for the tests: `@jotis-me/assets` depends on this package, so it cannot be imported from here.
// They paint a 20×20 SVG with a mark (`data-logo`) to recognise it.
function stub(name: string) {
	// biome-ignore lint/correctness/noComponentHookFactories: factory of test logos, called once per logo when the module loads
	return function Logo({ size = 20 }: { size?: number }) {
		return (
			<svg data-logo={name} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
				<circle cx="10" cy="10" r="8" fill="currentColor" />
			</svg>
		);
	};
}

export const SocialAppleLogoGray = stub("apple-gray");
export const SocialFacebookLogoGray = stub("facebook-gray");
export const SocialGoogleLogo = stub("google");
export const SocialGoogleLogoGray = stub("google-gray");
export const StoreAppStoreLogo = stub("app-store");
export const StoreGooglePlayOutlineLogo = stub("google-play-outline");
