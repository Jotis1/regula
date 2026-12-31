// The five alerts of GitHub, for the sample of the guide of long texts: same classes as the Markdown converters write.
import { AlertCircle, AlertTriangle, InfoCircle, Lightbulb02, MessageAlertSquare } from "@untitledui/icons";

export const ALERTS = [
	{ kind: "note", icon: InfoCircle, title: "Nota", text: "Las cuentas se actualizan cada noche." },
	{
		kind: "tip",
		icon: Lightbulb02,
		title: "Consejo",
		text: "Apunta el gasto el mismo día y no lo busques en marzo.",
	},
	{
		kind: "important",
		icon: MessageAlertSquare,
		title: "Importante",
		text: "Cierra el mes antes de sacar el informe.",
	},
	{
		kind: "warning",
		icon: AlertTriangle,
		title: "Aviso",
		text: "Si quitas una cuenta, sus gastos dejan de contar.",
	},
	{ kind: "caution", icon: AlertCircle, title: "Cuidado", text: "Borrar un año no se puede deshacer." },
];

const ENGLISH: Record<string, [title: string, text: string]> = {
	note: ["Note", "The accounts are updated every night."],
	tip: ["Tip", "Write the expense down the same day and don't go looking for it in March."],
	important: ["Important", "Close the month before you run the report."],
	warning: ["Warning", "If you remove an account, its expenses stop counting."],
	caution: ["Caution", "Deleting a year cannot be undone."],
};
export const ALERTS_EN = ALERTS.map((alert) => {
	const [title, text] = ENGLISH[alert.kind] ?? [alert.title, alert.text];
	return { ...alert, title, text };
});
