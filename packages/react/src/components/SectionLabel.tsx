import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Named } from "../internal/said.js";
import { said, say } from "../internal/say.js";
import { HelpIcon } from "./HelpIcon.js";

export type SectionLabelSize = "sm" | "md";

export interface SectionLabelProps {
	/** Name of the section: "Team", "Notifications". */
	title: ReactNode;
	/** One line that explains what is set here. */
	description?: ReactNode;
	/** Marks the section as required: an asterisk in the brand colour and "obligatorio" for screen readers. */
	required?: boolean;
	/** Text of the help icon next to the title. Without it, there is no icon. */
	help?: ReactNode;
	/** Actions under the text, usually `link-gray` and `link-color` `Button`s of size `sm`. */
	actions?: ReactNode;
	/**
	 * `sm` title and supporting text of 14 - `md` of 16.
	 * @default "sm"
	 */
	size?: SectionLabelSize;
	/**
	 * Heading level of the title. It only changes the tag, not the look.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Texts that the component brings, to replace them: the required mark and the name of the help icon. */
	labels?: { required?: string; help?: (title: string) => string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Title of a settings section, with its supporting text, and if needed the required mark, a help icon and actions
 * below. It goes in the left column, next to the fields of the section.
 */
export function SectionLabel({
	title,
	description,
	required,
	help,
	actions,
	size = "sm",
	headingLevel = 3,
	labels,
	className,
}: SectionLabelProps) {
	const Heading = `h${headingLevel}` as "h1";
	const md = size === "md";
	return (
		<div className={cx("flex flex-col items-start gap-3 font-body", className)}>
			<div className="flex flex-col">
				<div className={cx("flex items-center", md ? "gap-1" : "gap-0.5")}>
					<Heading className={cx("m-0 font-semibold text-secondary", md ? "text-md" : "text-sm")}>
						{title}
						{required ? (
							<>
								<span
									aria-hidden="true"
									className={cx("text-sm text-brand-tertiary", md ? "ml-1" : "ml-0.5")}
								>
									*
								</span>
								<span className="sr-only">
									{" "}
									({said(labels?.required ?? say("required"))})
								</span>
							</>
						) : null}
					</Heading>
					{help ? (
						<Named
							as={HelpIcon}
							title={help}
							label={
								typeof title === "string"
									? (labels?.help?.(title) ?? say("help", title))
									: undefined
							}
							className="ml-0.5"
						/>
					) : null}
				</div>
				{description ? (
					<p className={cx("m-0 text-tertiary", md ? "text-md" : "text-sm")}>{description}</p>
				) : null}
			</div>
			{actions ? <div className="flex items-start gap-2">{actions}</div> : null}
		</div>
	);
}
