// Lo que comparten ScreenMockup, LaptopMockup y PhoneMockup: el contenido de la pantalla.
import type { ReactNode } from "react";
import { cx } from "./cx.js";

export interface ScreenContent {
	/** Imagen de la pantalla. Con `alt`, es lo único que anuncian los lectores; el marco es decorativo. */
	src?: string;
	/** La captura del tema oscuro. Sin ella, se ve `src` en los dos. */
	srcDark?: string;
	/**
	 * Cuándo se descarga la imagen: `lazy` espera a que esté cerca de verse. Con `srcDark`, es lo que evita descargar la
	 * del tema que no se usa.
	 * @default "eager"
	 */
	loading?: "eager" | "lazy";
	/** Texto alternativo de la imagen: qué enseña la pantalla. */
	alt?: string;
	/** Contenido de la pantalla en lugar de una imagen: componentes, un iframe… */
	children?: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** La pantalla: la imagen a sangre o el contenido, recortados a su caja. */
export function Screen({ src, srcDark, loading, alt = "", children }: Omit<ScreenContent, "className">) {
	if (!src) return children;
	const image = "absolute inset-0 size-full object-cover object-top";
	// `loading` goes before `src`: React sets them in order, and the other way Safari and Firefox download it at once
	return (
		<>
			<img loading={loading} src={src} alt={alt} className={cx(image, srcDark && "dark:hidden")} />
			{srcDark ? (
				<img loading={loading} src={srcDark} alt={alt} className={cx(image, "hidden dark:block")} />
			) : null}
		</>
	);
}
