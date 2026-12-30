// Strip of six slides for the test page `visual/carousel-strip` (e2e without JavaScript). The slides are React nodes,
// so they cannot be put together in an `.astro`.
import { Carousel } from "@jotis-me/react";

export function CarouselStripTest() {
	return (
		<Carousel
			variant="strip"
			aria-label="Novedades"
			slides={[1, 2, 3, 4, 5, 6].map((n) => (
				<div
					key={n}
					className="flex h-40 items-center justify-center rounded-xl bg-secondary font-semibold text-secondary"
				>
					Diapositiva {n}
				</div>
			))}
		/>
	);
}
