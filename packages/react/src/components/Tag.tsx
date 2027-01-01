import { Check, XClose } from "@untitledui/icons";
import type { ReactNode } from "react";
import { hiddenInput } from "../internal/choice.js";
import { cx } from "../internal/cx.js";
import { isText, removeAndFocus, TOUCH } from "../internal/removable.js";
import { Named } from "../internal/said.js";
import { say } from "../internal/say.js";

export type TagSize = "sm" | "md" | "lg";

export interface TagProps {
	/** Height: `sm` 24 - `md` 24 with 14 text - `lg` 28. */
	size?: TagSize;
	/** Counter after the text. */
	count?: number;
	/** Green dot before the text. */
	dot?: boolean;
	/** 13px flag before the text, such as `<FlagEs />` from `@untitledui/country-flags`. */
	flag?: ReactNode;
	/** Avatar of 16px before the text: the URL of a photo or a node. */
	avatar?: string | ReactNode;
	/**
	 * Checkbox in front (14, 16 or 18px) that checks and unchecks the tag. The whole tag is its label: it is checked
	 * with a click on the text or with Space.
	 */
	checkable?: boolean;
	/** Checked, if you control it. Without `checked`, the tag keeps its own state (`defaultChecked`). */
	checked?: boolean;
	/** Whether the tag starts checked (uncontrolled). */
	defaultChecked?: boolean;
	/** Called when it is checked or unchecked. */
	onChange?: (checked: boolean) => void;
	/** `name` and `value` of the checkbox, to send it in a form. */
	name?: string;
	/** Value of the checkbox when the form is sent. */
	value?: string;
	/** Shows an X to remove it. */
	onRemove?: () => void;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Accessible name of the X. By default, "Quitar" and the text of the tag. */
		remove?: string;
	};
	/** The text of the tag. It is cut when it does not fit. */
	children: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const SIZE: Record<TagSize, string> = {
	sm: "px-2 py-[3px] text-xs",
	md: "px-[9px] py-0.5 text-sm",
	lg: "px-2.5 py-1 text-sm",
};

// From the Figma (Tag, 3307:417515): with something before the text, the left gap gets narrower (with the checkbox, 5,
// 4 and 5px; with a flag or avatar, 4, 5 and 7px) and what goes before is 4, 5 and 6px away from the text. The general
// spacing of the tag is 3px: the group adds what is missing with its margin.
const LEAD_PAD: Record<"check" | "media", Record<TagSize, string>> = {
	check: { sm: "pl-[5px]", md: "pl-1", lg: "pl-[5px]" },
	media: { sm: "pl-1", md: "pl-[5px]", lg: "pl-[7px]" },
};
const LEAD_GROUP: Record<TagSize, string> = {
	sm: "gap-1 mr-px",
	md: "gap-[5px] mr-0.5",
	lg: "gap-1.5 mr-[3px]",
};
// Checkbox from the Figma (Tag checkbox, 3308:406033)
const BOX: Record<TagSize, string> = { sm: "size-3.5", md: "size-4", lg: "size-4.5" };
const CHECK: Record<TagSize, number> = { sm: 10, md: 12, lg: 14 };

// color-fijo: 0.33px inner border at 16% black of the Figma avatar, on top of the photo
const AVATAR_EDGE =
	"after:absolute after:inset-0 after:rounded-full after:shadow-[inset_0_0_0_0.33px_#00000029]";

/** Neutral chip that the user adds or removes: applied filters, tags, selections. */
export function Tag({
	size = "sm",
	count,
	dot,
	flag,
	avatar,
	checkable,
	checked,
	defaultChecked,
	onChange,
	name,
	value,
	onRemove,
	labels,
	children,
	className,
}: TagProps) {
	const label =
		labels?.remove ?? (typeof children === "string" ? say("removeNamed", children) : say("remove"));
	const media = flag ? (
		<span aria-hidden="true" className="flex size-[13.33px] shrink-0 [&>*]:size-full">
			{flag}
		</span>
	) : avatar ? (
		<span
			aria-hidden="true"
			className={cx(
				"relative flex size-4 shrink-0 overflow-hidden rounded-full [&>*]:size-full",
				AVATAR_EDGE,
			)}
		>
			{typeof avatar === "string" ? <img src={avatar} alt="" className="object-cover" /> : avatar}
		</span>
	) : null;
	const lead = checkable ? "check" : media ? "media" : undefined;
	const Root = checkable ? "label" : "span";
	return (
		<Root
			className={cx(
				"inline-flex max-w-full items-center gap-[3px] whitespace-nowrap rounded-md bg-primary font-body font-medium text-secondary inset-ring inset-ring-primary",
				SIZE[size],
				lead && LEAD_PAD[lead][size],
				checkable && "relative cursor-pointer",
				className,
			)}
		>
			{lead ? (
				<span className={cx("flex shrink-0 items-center", LEAD_GROUP[size])}>
					{checkable ? (
						<>
							<input
								type="checkbox"
								className={hiddenInput}
								checked={checked}
								defaultChecked={checked === undefined ? defaultChecked : undefined}
								onChange={(e) => onChange?.(e.target.checked)}
								name={name}
								value={value}
							/>
							<span
								aria-hidden="true"
								className={cx(
									"inline-flex shrink-0 items-center justify-center rounded-sm bg-primary text-fg-white shadow-[inset_0_0_0_1px_var(--border-primary)] transition-colors duration-100",
									"peer-checked:bg-brand-solid peer-checked:shadow-none peer-checked:hover:bg-brand-solid_hover peer-focus-visible:shadow-focus-ring",
									// Always there, or marking the tag would move its line
									"[&>svg]:invisible peer-checked:[&>svg]:visible",
									BOX[size],
								)}
							>
								<Check size={CHECK[size]} strokeWidth={1.67} />
							</span>
						</>
					) : null}
					{media}
				</span>
			) : null}
			{dot ? (
				<span
					aria-hidden="true"
					className="m-px size-1.5 shrink-0 rounded-full bg-fg-success-secondary"
				/>
			) : null}
			{isText(children) ? <span className="truncate">{children}</span> : children}
			{count != null ? (
				<span className="shrink-0 rounded-[calc(var(--radius-lg)/2)] bg-tertiary px-[5px] text-xs text-secondary">
					{count}
				</span>
			) : null}
			{onRemove ? (
				<Named
					as="button"
					type="button"
					data-remove=""
					onClick={(e) => removeAndFocus(e.currentTarget, onRemove)}
					aria-label={label}
					className={cx(
						"inline-flex shrink-0 cursor-pointer rounded-[calc(var(--radius-lg)/2)] bg-transparent p-0.5 text-fg-quaternary transition-colors duration-100 hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:shadow-focus-ring focus-visible:outline-none",
						TOUCH,
					)}
				>
					<XClose size={size === "sm" ? 12 : 14} />
				</Named>
			) : null}
		</Root>
	);
}
