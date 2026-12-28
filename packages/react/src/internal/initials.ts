const PARTICLES = /^(da|das|de|del|der|di|do|dos|du|el|la|las|los|van|von|y)$/i;

/** The first letter of the first two words of a name, in capitals. The particles do not count: «Ana de la Cruz» is «AC». */
export const initialsOf = (name: string): string => {
	const words = name.split(/\s+/).filter(Boolean);
	const own = words.filter((w) => !PARTICLES.test(w));
	return (own.length ? own : words)
		.slice(0, 2)
		.map((w) => Array.from(w)[0])
		.join("")
		.toUpperCase();
};
