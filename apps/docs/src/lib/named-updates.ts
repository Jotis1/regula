/**
 * The versions with a name of their own, shown in the changelog with a picture (`UpdateBanner`) and announced by it on
 * the home. Only the ones whose subject fits in one or two words; the rest have just their number. The name is the same
 * in both languages. Each one also needs its line in the texts of the changelog, its drawing and its image for sharing
 * (`bun run scripts/capture-og.ts`).
 */
export const NAMED_UPDATES: Readonly<Record<string, string>> = {
	"1.0.0-beta.0": "The Beta Update",
};
