// The social links of the examples: an icon in a link with its name.
import { SocialLinkedinLogoGray, SocialXLogoGray } from "@jotis-me/assets/logos";
import { node } from "./options";

export const SOCIAL = node(
	"Redes",
	<>
		<a href="#top" aria-label="X" className="flex">
			<SocialXLogoGray size={20} />
		</a>
		<a href="#top" aria-label="LinkedIn" className="flex">
			<SocialLinkedinLogoGray size={20} />
		</a>
	</>,
	`<>
	<a href="https://x.com/ejemplo" aria-label="X" className="flex">
		<SocialXLogoGray size={20} />
	</a>
	<a href="https://linkedin.com/in/ejemplo" aria-label="LinkedIn" className="flex">
		<SocialLinkedinLogoGray size={20} />
	</a>
</>`,
	{ "@jotis-me/assets/logos": ["SocialLinkedinLogoGray", "SocialXLogoGray"] },
);
