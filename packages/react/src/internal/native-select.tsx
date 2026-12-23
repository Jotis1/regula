import { ChevronDown } from "@untitledui/icons";
import { cx } from "./cx.js";

const NATIVE_SELECT =
	"h-9 w-full cursor-pointer appearance-none rounded-lg border-0 bg-primary pr-8 pl-3 font-body text-sm pointer-coarse:text-md/5 font-medium text-primary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] invalid:font-normal invalid:text-placeholder focus-visible:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)] focus-visible:outline-none";

/** Native `<select>` with the look of the suite: light where the React Aria `Select` is too heavy. */
export function NativeSelect({
	label,
	value,
	placeholder,
	options,
	onChange,
	className,
}: {
	label: string;
	value: string;
	placeholder?: string;
	options: { value: string; label: string }[];
	onChange: (v: string) => void;
	className?: string;
}) {
	return (
		<span className={cx("relative inline-flex min-w-0 items-center", className)}>
			<select
				aria-label={label}
				value={value}
				required={placeholder !== undefined}
				onChange={(e) => onChange(e.target.value)}
				className={NATIVE_SELECT}
			>
				{placeholder !== undefined ? (
					<option value="" disabled>
						{placeholder}
					</option>
				) : null}
				{options.map((o) => (
					<option key={o.value} value={o.value}>
						{o.label}
					</option>
				))}
			</select>
			<span className="pointer-events-none absolute right-2.5 flex text-fg-quaternary">
				<ChevronDown size={16} />
			</span>
		</span>
	);
}
