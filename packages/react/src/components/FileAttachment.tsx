import { File04 } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { FeaturedIcon } from "./FeaturedIcon.js";

export interface FileAttachmentProps {
	/** The file name. If it does not fit, it is cut with an ellipsis. */
	name: ReactNode;
	/** A piece of data under the name, already written: "720 KB" or "PDF, 3 pages". */
	detail?: ReactNode;
	/**
	 * Icon of the file type, such as `<FileIcon type="pdf" />` from `@untitledui/file-icons`. Without it, a generic one
	 * in a box.
	 */
	icon?: ReactNode;
	/** Where it opens or downloads from. With it, the whole row is a link. */
	href?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** A file: its icon, its name and a detail, such as its size. With `href`, it is a link. */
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
