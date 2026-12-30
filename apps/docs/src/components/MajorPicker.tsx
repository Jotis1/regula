// Changes between the major versions of the history. Each one is a page of its own.
import { Dropdown } from "@jotis-me/react";

export function MajorPicker({
	majors,
	current,
}: {
	majors: { label: string; path: string }[];
	current: string;
}) {
	return (
		<Dropdown
			label={`Versión ${current}`}
			items={majors.map((m) => ({ label: `Versión ${m.label}`, value: m.path }))}
			value={majors.find((m) => m.label === current)?.path}
			onChange={(path) => location.assign(path)}
		/>
	);
}
