/** Names that contain every word written, in any order and without minding capitals: «up arrow» finds `ArrowUp`. */
export function searchIcons(names: string[], query: string, max: number): { found: string[]; total: number } {
	const words = query
		.toLowerCase()
		.split(/[\s-]+/)
		.filter(Boolean);
	const all = names.filter((name) => words.every((w) => name.toLowerCase().includes(w)));
	return { found: all.slice(0, max), total: all.length };
}
