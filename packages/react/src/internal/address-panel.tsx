import { type KeyboardEvent, useRef, useState } from "react";
import { Dialog } from "react-aria-components";
import { Button } from "../components/Button.js";
import { Input } from "../components/Input.js";
import { safeUrl } from "./safe-url.js";

interface AddressPanelProps {
	/** Accessible name of the panel. */
	name: string;
	/** Label of the address. */
	label: string;
	/** Address there is already. */
	defaultUrl?: string;
	/** For an image: only the addresses that an image can have. */
	image?: boolean;
	/** The second field, if there is one: the text of a link or the description of an image. */
	extra?: { label: string; hint?: string };
	/** What it says when the address cannot be used. */
	invalid: string;
	/** Text of the button that takes the address. */
	apply: string;
	/** Called with a safe address and what the second field has. */
	onApply: (url: string, extra: string) => void;
	/** Text of the button that takes away what there is. */
	remove?: string;
	/** Called to take away what there is. Without it, there is no button. */
	onRemove?: () => void;
}

/** What the editor asks to put a link or an image. Not a `<form>`: its events would reach the form of the app. */
export function AddressPanel({
	name,
	label,
	defaultUrl = "",
	image,
	extra,
	invalid,
	apply,
	onApply,
	remove,
	onRemove,
}: AddressPanelProps) {
	const field = useRef<HTMLInputElement>(null);
	const [url, setUrl] = useState(defaultUrl);
	const [second, setSecond] = useState("");
	const [wrong, setWrong] = useState(false);
	const take = () => {
		const safe = safeUrl(url, image);
		if (safe) return onApply(safe, second.trim());
		setWrong(true);
		field.current?.focus();
	};
	const onKeyDown = (e: KeyboardEvent) => {
		if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
		e.preventDefault();
		take();
	};
	return (
		<Dialog aria-label={name} className="flex flex-col gap-3 font-body outline-none">
			<Input
				ref={field}
				size="sm"
				label={label}
				autoFocus
				inputMode="url"
				autoCapitalize="none"
				autoComplete="off"
				spellCheck={false}
				value={url}
				onChange={(e) => {
					setUrl(e.target.value);
					setWrong(false);
				}}
				onKeyDown={onKeyDown}
				error={wrong ? invalid : undefined}
			/>
			{extra ? (
				<Input
					size="sm"
					label={extra.label}
					hint={extra.hint}
					value={second}
					onChange={(e) => setSecond(e.target.value)}
					onKeyDown={onKeyDown}
				/>
			) : null}
			<div className="flex flex-wrap justify-end gap-3">
				{onRemove ? (
					<Button hierarchy="tertiary" size="sm" onClick={onRemove}>
						{remove}
					</Button>
				) : null}
				<Button size="sm" onClick={take}>
					{apply}
				</Button>
			</div>
		</Dialog>
	);
}
