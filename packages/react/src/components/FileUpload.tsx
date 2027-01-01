"use client";

import { AlertCircle, CheckCircle, Loading02, Trash01, UploadCloud02 } from "@untitledui/icons";
import { type DragEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { cx } from "../internal/cx.js";
import { formatBytes } from "../internal/format.js";
import { FeaturedIcon } from "./FeaturedIcon.js";
import { FileAttachment } from "./FileAttachment.js";
import { ProgressBar } from "./ProgressBar.js";
import { useMessages } from "./RegulaMessages.js";

/** A file of the list, with how its upload is going. */
export interface UploadFile {
	/** The file name. */
	name: string;
	/** Size in bytes. */
	size?: number;
	/** From 0 to 100. */
	progress?: number;
	/** `complete` or `error`. Without it, the file counts as uploading until `progress` gets to 100. */
	status?: "complete" | "error";
	/** Message if `status` is `error`. */
	error?: string;
	/**
	 * Icon of the file instead of the generic one: the one of its type, such as `<FileIcon type="pdf" />` from
	 * `@untitledui/file-icons`. The package does not import them. With an error, the warning is still rendered.
	 */
	icon?: ReactNode;
}

/** The texts that the component brings, to replace or translate them. */
export interface FileUploadLabels {
	/** Text of the upload link. */
	upload: string;
	/** Text after the link, inviting to drag files. */
	orDrag: string;
	/** Text of a finished upload. */
	complete: string;
	/** Text of an upload in progress. */
	uploading: string;
	/** Text of an upload that failed. */
	failed: string;
	/** Accessible name of the button that removes the file called `name`. */
	remove: (name: string) => string;
	/** Text about the dropped files that `accept` does not allow. */
	rejected: (names: string[]) => string;
	/** Accessible name of the progress bar of the file called `name`. */
	progress: (name: string) => string;
}

export interface FileUploadProps {
	/** Accepted formats, as in `<input type="file">`: `.csv,.md`, `image/*`. */
	accept?: string;
	/** Allows choosing more than one file. */
	multiple?: boolean;
	/** Formats and maximum size. Always say it before the user tries. */
	hint?: ReactNode;
	/** Files chosen with a click or dropped. The component does not upload anything. */
	onFiles?: (files: File[]) => void;
	/** Files in progress, with the progress that you manage. */
	files?: UploadFile[];
	/** Called with the index of the file the user removed. */
	onRemove?: (index: number) => void;
	/** Disables the control. */
	disabled?: boolean;
	/**
	 * How the progress of each file is seen.
	 * - `bar`: a bar under the name.
	 * - `fill`: the background of the file fills up, and the percentage goes next to the size.
	 * @default "bar"
	 */
	progressVariant?: "bar" | "fill";
	/**
	 * Icon of each file when the file does not bring its own (`UploadFile.icon`): it receives the file and returns a
	 * node, for example according to its extension.
	 */
	fileIcon?: (file: UploadFile) => ReactNode;
	/** Replaceable texts. */
	labels?: Partial<FileUploadLabels>;
	/** Id of the control, for a `<label htmlFor>` to point at it. */
	id?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Whether `file` passes an `accept` list: extensions (`.pdf`), exact MIME types and `type/*` wildcards. */
function accepts(file: File, accept?: string): boolean {
	const rules = (accept ?? "")
		.split(",")
		.map((r) => r.trim().toLowerCase())
		.filter(Boolean);
	if (!rules.length) return true;
	const name = file.name.toLowerCase();
	const type = file.type.toLowerCase();
	return rules.some((r) =>
		r.startsWith(".")
			? name.endsWith(r)
			: r.endsWith("/*")
				? type.startsWith(r.slice(0, -1))
				: type === r,
	);
}

/** Area to upload files with a click or by dragging, and a list of files with their progress. */
export function FileUpload({
	accept,
	multiple,
	hint,
	onFiles,
	files = [],
	onRemove,
	disabled,
	progressVariant = "bar",
	fileIcon,
	labels,
	id: givenId,
	className,
}: FileUploadProps) {
	const m = useMessages();
	const autoId = useId();
	const id = givenId ?? autoId;
	const t: FileUploadLabels = {
		upload: m.upload,
		orDrag: m.orDrag,
		complete: m.uploadComplete,
		uploading: m.uploading,
		failed: m.uploadFailed,
		remove: m.removeFile,
		rejected: m.filesRejected,
		progress: m.uploadProgress,
		...labels,
	};
	const [dragging, setDragging] = useState(false);
	const [rejected, setRejected] = useState<string[]>([]);
	const root = useRef<HTMLDivElement>(null);
	// The file whose button was pressed, until the parent takes it out of the list
	const removing = useRef<{ index: number; count: number } | null>(null);
	useEffect(() => {
		const { index, count } = removing.current ?? { index: 0, count: 0 };
		removing.current = null;
		// Its button took the focus with it
		if (files.length >= count || document.activeElement !== document.body) return;
		const buttons = root.current?.querySelectorAll<HTMLElement>("li > button");
		(buttons?.[Math.min(index, files.length - 1)] ?? root.current?.querySelector("input"))?.focus();
	}, [files.length]);
	const take = (list: FileList | File[] | null) => {
		if (!disabled && onFiles && list?.length) onFiles(Array.from(list));
	};
	const onDrop = (e: DragEvent) => {
		e.preventDefault();
		setDragging(false);
		// A drop skips the checks the browser does in the file dialog
		const all = Array.from(e.dataTransfer.files);
		const dropped = all.filter((f) => accepts(f, accept));
		if (!disabled) setRejected(all.filter((f) => !accepts(f, accept)).map((f) => f.name));
		take(multiple ? dropped : dropped.slice(0, 1));
	};

	return (
		<div ref={root} className={cx("flex flex-col gap-4 font-body", className)}>
			<label
				htmlFor={id}
				onDragOver={(e) => {
					e.preventDefault();
					if (!disabled) setDragging(true);
				}}
				onDragLeave={() => setDragging(false)}
				onDrop={onDrop}
				className={cx(
					"flex cursor-pointer flex-col items-center gap-3 rounded-xl bg-primary px-6 py-4 text-center shadow-[inset_0_0_0_1px_var(--border-secondary)] focus-within:shadow-[inset_0_0_0_2px_var(--border-brand)]",
					disabled
						? "cursor-not-allowed opacity-50"
						: "hover:shadow-[inset_0_0_0_2px_var(--border-brand)]",
					dragging && "shadow-[inset_0_0_0_2px_var(--border-brand)]",
				)}
				data-dragging={dragging || undefined}
			>
				<input
					id={id}
					type="file"
					accept={accept}
					multiple={multiple}
					disabled={disabled}
					onChange={(e) => {
						setRejected([]);
						take(e.target.files);
						e.target.value = "";
					}}
					className="sr-only"
				/>
				<FeaturedIcon icon={UploadCloud02} variant="modern" size="md" color="gray" />
				<span className="text-sm text-tertiary">
					<span className="font-semibold text-brand-secondary">{t.upload}</span> {t.orDrag}
				</span>
				{hint ? <span className="-mt-2 text-xs text-tertiary">{hint}</span> : null}
			</label>
			<div role="status" className="-mt-2 text-sm text-error-primary wrap-anywhere empty:hidden">
				{rejected.length ? t.rejected(rejected) : null}
			</div>
			{files.length ? (
				<ul className="m-0 flex list-none flex-col gap-3 p-0">
					{files.map((f, i) => {
						const failed = f.status === "error";
						const done = !failed && (f.status === "complete" || (f.progress ?? 0) >= 100);
						const fill = progressVariant === "fill";
						const size =
							f.size === undefined ? null : (
								<>
									{formatBytes(f.size, m.locale)}
									<span aria-hidden="true"> | </span>
								</>
							);
						const percent = done ? 100 : Math.round(f.progress ?? 0);
						return (
							<li
								// biome-ignore lint/suspicious/noArrayIndexKey: the parent manages the list by index (onRemove(index))
								key={i}
								className={cx(
									"relative flex gap-3 rounded-xl bg-primary p-4",
									fill && "overflow-hidden",
									failed
										? "shadow-[inset_0_0_0_2px_var(--border-error_subtle)]"
										: "shadow-[inset_0_0_0_1px_var(--border-secondary)]",
								)}
							>
								{fill && !failed ? (
									<div
										role="progressbar"
										aria-label={t.progress(f.name)}
										aria-valuemin={0}
										aria-valuemax={100}
										aria-valuenow={percent}
										className="absolute top-px bottom-px left-px rounded-l-[calc(var(--radius-xl)-1px)] bg-secondary transition-[width] duration-200"
										// 1px of margin so as not to cover the border of the card, which is an inner shadow
										style={{ width: `calc(${percent}% - 2px)` }}
									/>
								) : null}
								<FileAttachment
									name={f.name}
									icon={
										failed ? (
											<FeaturedIcon
												icon={AlertCircle}
												variant="modern"
												// The place of the icon makes the drawing of a file as big as it is
												className="text-fg-error-primary [&_svg]:size-5!"
											/>
										) : (
											(f.icon ?? fileIcon?.(f))
										)
									}
									className="relative flex-1 items-start pr-8"
									detail={
										<>
											<div className="flex items-center gap-1 [&>span]:inline-flex [&>span]:items-center [&>span]:gap-1">
												{failed ? (
													<span className="text-error-primary">
														{f.error || t.failed}
													</span>
												) : fill ? (
													<>
														{size}
														{done ? (
															<span className="font-medium text-success-primary tabular-nums">
																<CheckCircle size={14} /> {percent}%
																<span className="sr-only">
																	, {t.complete}
																</span>
															</span>
														) : (
															<span className="tabular-nums">
																<UploadCloud02 size={14} /> {percent}%
																<span className="sr-only">
																	, {t.uploading}
																</span>
															</span>
														)}
													</>
												) : (
													<>
														{size}
														{done ? (
															<span className="font-medium text-success-primary">
																<CheckCircle size={14} /> {t.complete}
															</span>
														) : (
															<span>
																<Loading02
																	size={14}
																	className="animate-spin motion-reduce:animate-none"
																/>{" "}
																{t.uploading}
															</span>
														)}
													</>
												)}
											</div>
											{!done && !failed && !fill ? (
												<ProgressBar
													value={f.progress ?? 0}
													aria-label={t.progress(f.name)}
													className="mt-1"
												/>
											) : null}
										</>
									}
								/>
								<button
									type="button"
									disabled={disabled}
									onClick={() => {
										removing.current = { index: i, count: files.length };
										onRemove?.(i);
									}}
									aria-label={t.remove(f.name)}
									className={cx(
										"absolute top-3 right-3 inline-flex cursor-pointer rounded-md border-0 bg-transparent p-1.5 text-fg-quaternary transition-colors duration-100 hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:shadow-focus-ring focus-visible:outline-none",
										disabled && "pointer-events-none opacity-50",
									)}
								>
									<Trash01 size={16} />
								</button>
							</li>
						);
					})}
				</ul>
			) : null}
		</div>
	);
}
