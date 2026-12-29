import { File04 } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { FeaturedIcon } from "./FeaturedIcon.js";

export interface FileAttachmentProps {
	/** El nombre del archivo. Si no cabe, se corta con puntos suspensivos. */
	name: ReactNode;
	/** Un dato bajo el nombre, ya escrito: «720 KB» o «PDF, 3 páginas». */
	detail?: ReactNode;
	/**
	 * Icono del tipo de archivo, como `<FileIcon type="pdf" />` de `@untitledui/file-icons`. Sin él, uno genérico en un
	 * recuadro.
	 */
	icon?: ReactNode;
	/** Dónde se abre o se descarga. Con él, toda la fila es un enlace. */
	href?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Un archivo: su icono, su nombre y un dato, como el peso. Con `href`, es un enlace. */
export function FileAttachment({ name, detail, icon, href, className }: FileAttachmentProps) {
	const content = (
		<>
			{icon ? (
				<span className="flex size-10 flex-none items-center justify-center [&_svg]:size-10">
					{icon}
				</span>
			) : (
				<FeaturedIcon icon={File04} variant="modern" color="gray" />
			)}
			<div className="flex min-w-0 flex-1 flex-col text-sm font-normal">
				<span
					className={cx(
						"truncate font-medium text-secondary",
						href && "group-hover/file:underline",
					)}
				>
					{name}
				</span>
				{detail ? <div className="wrap-anywhere text-tertiary">{detail}</div> : null}
			</div>
		</>
	);
	const row = cx("flex min-w-0 items-center gap-3 font-body", className);
	// A file is not a page of the app: the browser opens it, not the link of the framework
	return href === undefined ? (
		<div className={row}>{content}</div>
	) : (
		<a
			href={href}
			className={cx(
				"group/file rounded-lg no-underline focus-visible:shadow-focus-ring focus-visible:outline-none",
				row,
			)}
		>
			{content}
		</a>
	);
}
