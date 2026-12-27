import { safeUrl } from "./safe-url.js";

// What goes away with everything inside
const DROPPED = "script,style,template,noscript,iframe,object,embed,svg,math,title,textarea,select";
const BLOCKS =
	"p,div,h1,h2,h3,h4,h5,h6,ul,ol,li,blockquote,pre,table,tbody,thead,tfoot,tr,section,article,header,footer,main";

const isHtml = (node: Node): node is HTMLElement => node.nodeType === 1;

/**
 * The HTML of a paste with only what the editor offers: paragraphs, line breaks, bold, italic, underline, lists and
 * safe links, with no other attribute. `images` also keeps the images with a safe address. It is read in a document
 * apart, which runs nothing.
 */
export function cleanHtml(html: string, images: boolean): string {
	const source = new DOMParser().parseFromString(html, "text/html");
	const out = document.implementation.createHTMLDocument("");
	for (const el of source.querySelectorAll(DROPPED)) el.remove();

	const copyAll = (from: Node, to: Node) => {
		for (const child of from.childNodes) copy(child, to);
	};
	const copy = (node: Node, to: Node) => {
		if (node.nodeType === 3) {
			const text = node.textContent ?? "";
			// The line breaks of the code between two blocks are not text
			const between = !text.trim() && node.parentElement?.querySelector(`:scope > :is(${BLOCKS})`);
			if (!between) to.appendChild(out.createTextNode(text));
			return;
		}
		if (!isHtml(node)) return;
		const tag = node.tagName;
		if (tag === "BR") {
			to.appendChild(out.createElement("br"));
			return;
		}
		if (tag === "IMG") {
			const src = images ? safeUrl(node.getAttribute("src") ?? "", true) : null;
			if (!src) return;
			const img = out.createElement("img");
			img.setAttribute("src", src);
			img.setAttribute("alt", node.getAttribute("alt") ?? "");
			to.appendChild(img);
			return;
		}
		let into = to;
		const open = (name: string) => {
			const el = out.createElement(name);
			into.appendChild(el);
			into = el;
			return el;
		};
		if (tag === "UL" || tag === "OL") open(tag);
		else if (tag === "LI") {
			// An item with no list around, from a piece of one
			if (!/^[UO]L$/.test((to as Element).tagName)) open("ul");
			open("li");
		} else if (node.matches(BLOCKS) && !node.querySelector(BLOCKS)) {
			// Only the innermost block is a paragraph, and not inside an item
			if (!(to as Element).closest("li,p")) open("p");
		}
		// The bold of a document can be a style (Google Docs), and its <b> can be plain text
		const { fontWeight, fontStyle, textDecoration, textDecorationLine } = node.style;
		if (fontWeight ? /^(bold|bolder|[6-9]00)$/.test(fontWeight) : /^(B|STRONG|H[1-6]|TH)$/.test(tag))
			open("b");
		if (fontStyle ? /italic|oblique/.test(fontStyle) : /^(I|EM)$/.test(tag)) open("i");
		const href = tag === "A" ? safeUrl(node.getAttribute("href") ?? "") : null;
		if (href) open("a").setAttribute("href", href);
		// A link is already underlined
		else if (
			!node.closest("a") &&
			(tag === "U" || /underline/.test(textDecorationLine || textDecoration))
		)
			open("u");
		copyAll(node, into);
		if (/^T[DH]$/.test(tag)) to.appendChild(out.createTextNode(" "));
	};
	copyAll(source.body, out.body);
	const only = out.body.children[0];
	// One paragraph alone goes into the one where the cursor is
	if (only?.tagName === "P" && out.body.childNodes.length === 1) return only.innerHTML;
	return out.body.innerHTML;
}
