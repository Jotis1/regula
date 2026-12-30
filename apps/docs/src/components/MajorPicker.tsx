// Changes between the major versions of the history. Each one is a page of its own.
import { Dropdown } from "@jotis-me/react";
import { fill } from "../lib/i18n";

export function MajorPicker({
	majors,
	current,
	text,
}: {
	majors: { label: string; path: string }[];
	current: string;
	/** `Versión {v}`. */
	text: string;
}) {
	return (
		<Dropdown
			label={fill(text, { v: current })}
			items={majors.map((m) => ({ label: fill(text, { v: m.label }), value: m.path }))}
			value={majors.find((m) => m.label === current)?.path}
			onChange={(path) => location.assign(path)}
		/>
	);
}
