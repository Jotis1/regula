// A photo ready for `src`, in the avatars.
import arthur from "../../../assets/photos/arthur-avatar.webp?url";
import type { Tweak } from "../../../lib/playground";

export const photoTweak: Tweak = {
	kind: "content",
	options: [{ label: "Con foto", value: arthur, code: '"/fotos/arthur.jpg"' }],
};
