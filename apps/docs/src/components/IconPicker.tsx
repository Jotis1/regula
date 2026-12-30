// Icon picker of the interactive example: a panel with a search and a grid. It starts with the icons the components use;
// the other thousand, and the logos, arrive when it opens, so the page does not carry them.
import { Button, Input, Popover, ToggleButton } from "@jotis-me/react";
import { ChevronDown } from "@untitledui/icons";
import { type ReactNode, useId, useState } from "react";
import { fill, type Lang } from "../lib/i18n";
import type { PlaygroundTexts } from "../lib/i18n/es/playground";
import { searchIcons } from "../lib/icon-search";
import { loadAllIcons, PLAYGROUND_ICON_NAMES, PLAYGROUND_ICONS } from "../lib/playground-icons";
import { countText } from "../lib/playground-inspector";

/** The look of a `Select`: it is one more field of the form, although what opens is a panel. */
const FIELD =
	"w-full justify-start font-medium text-primary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] [&>span]:px-0 [&>svg]:text-fg-quaternary [&>svg:last-child]:ml-auto";

/** Drawing more than these makes typing slow. */
const MAX = 98;

interface IconPickerProps {
	label: ReactNode;
	labelAside?: ReactNode;
	hint?: string;
	disabled?: boolean;
	value: string | undefined;
	/** The component needs the icon: it cannot be left without one. */
	required?: boolean;
	onChange: (name: string | undefined) => void;
	texts: PlaygroundTexts;
	lang: Lang;
}

export function IconPicker({
	label,
	labelAside,
	hint,
	disabled,
	value,
	required,
	onChange,
	texts,
	lang,
}: IconPickerProps) {
	const t = texts.icons;
	const id = useId();
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [names, setNames] = useState<string[]>();
	const [failed, setFailed] = useState(false);
	const { found, total } = query
		? searchIcons(names ?? PLAYGROUND_ICON_NAMES, query, MAX)
		: { found: PLAYGROUND_ICON_NAMES, total: names?.length ?? PLAYGROUND_ICON_NAMES.length };
	const choose = (name: string | undefined) => {
		onChange(name);
		setOpen(false);
	};
	return (
		<div className="flex min-w-0 flex-col gap-1.5">
			<div className="flex w-full items-center justify-between gap-2">
				<label
					id={`${id}-label`}
					htmlFor={`${id}-button`}
					className="text-sm font-medium text-secondary"
				>
					{label}
				</label>
				{labelAside}
			</div>
			<Popover
				aria-label={t.label}
				open={open}
				onOpenChange={(next) => {
					setOpen(next);
					setQuery("");
					if (!next || names) return;
					setFailed(false);
					loadAllIcons().then(setNames, () => setFailed(true));
				}}
				trigger={
					<Button
						id={`${id}-button`}
						aria-labelledby={`${id}-label ${id}-button`}
						aria-describedby={hint ? `${id}-hint` : undefined}
						hierarchy="secondary"
						size="sm"
						disabled={disabled}
						iconLeading={value ? PLAYGROUND_ICONS[value] : undefined}
						iconTrailing={ChevronDown}
						className={FIELD}
					>
						{value ?? texts.none}
					</Button>
				}
			>
				<div className="flex flex-col gap-3">
					<Input
						size="sm"
						aria-label={t.search}
						placeholder={t.placeholder}
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						autoComplete="off"
						spellCheck={false}
					/>
					<ul className="m-0 grid max-h-60 list-none grid-cols-7 gap-1 overflow-y-auto p-0.5">
						{found.map((name) => (
							<li key={name}>
								<ToggleButton
									size="sm"
									hierarchy="tertiary"
									iconOnly={PLAYGROUND_ICONS[name] ?? null}
									label={name}
									title={name}
									selected={name === value}
									onChange={() => choose(name)}
								/>
							</li>
						))}
					</ul>
					<div className="flex min-h-5 items-center justify-between gap-2 text-sm text-tertiary">
						<span role="status">
							{failed
								? t.failed
								: !names
									? t.loading
									: total === 0
										? t.nothing
										: total > found.length
											? fill(t.some, {
													n: found.length,
													total: total.toLocaleString(
														lang === "es" ? "es-ES" : "en-GB",
													),
												})
											: countText(total, t.results)}
						</span>
						{value && !required ? (
							<Button hierarchy="link-gray" size="sm" onClick={() => choose(undefined)}>
								{t.remove}
							</Button>
						) : null}
					</div>
				</div>
			</Popover>
			{hint ? (
				<span id={`${id}-hint`} className="text-xs text-tertiary">
					{hint}
				</span>
			) : null}
		</div>
	);
}
