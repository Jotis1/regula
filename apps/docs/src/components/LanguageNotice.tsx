// Says, in the language of the browser, that the page exists in it (spec docs-site, «Aviso de que la página está en otro
// idioma»). It floats over a corner, so it moves nothing. It also remembers the language when somebody follows a link
// that changes it: the ones of the header, the menu and this notice.
import { Button, Notification } from "@jotis-me/react";
import { Globe01 } from "@untitledui/icons";
import { useEffect, useState } from "react";
import { hasChosen, preferredLang, rememberLang } from "../lib/chosen-lang";
import type { Lang } from "../lib/i18n";
import type { ShellTexts } from "../lib/i18n/es/shell";

interface LanguageNoticeProps {
	/** The language the notice is about, and the one it is written in. */
	lang: Lang;
	href: string;
	texts: ShellTexts["otherLang"];
}

export function LanguageNotice({ lang, href, texts }: LanguageNoticeProps) {
	const [open, setOpen] = useState(false);
	useEffect(() => {
		setOpen(!hasChosen() && preferredLang(navigator.language) === lang);
		const follow = (event: MouseEvent) => {
			const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
			const mark = link?.matches("[data-lang]")
				? link
				: link?.querySelector<HTMLElement>("[data-lang]");
			if (!link || !mark) return;
			rememberLang(mark.dataset.lang as Lang);
			// The anchors are the same in both languages
			link.hash = location.hash;
		};
		document.addEventListener("click", follow, true);
		return () => document.removeEventListener("click", follow, true);
	}, [lang]);
	if (!open) return null;
	const stay = () => {
		rememberLang(lang === "en" ? "es" : "en");
		setOpen(false);
	};
	return (
		<div lang={lang} className="fixed right-4 bottom-4 left-4 z-40 flex justify-end" data-lang-notice>
			<Notification
				icon={Globe01}
				title={texts.title}
				description={texts.description}
				autoClose={false}
				onClose={stay}
				labels={{ close: texts.close }}
				actions={
					<Button hierarchy="link-color" size="sm" href={href} data-lang={lang}>
						{texts.go}
					</Button>
				}
			/>
		</div>
	);
}
