// A photo ready for `src`, in the avatars. The site ships no pictures: a drawn landscape stands in for one.
import type { Tweak } from "../../../lib/playground";
import { PHOTOS } from "../../visual/photos";

export const photoTweak: Tweak = {
	kind: "content",
	options: [{ label: "Con foto", value: PHOTOS[0]?.src, code: '"/fotos/arthur.jpg"' }],
};
