---
description: "Dialog over the page to confirm or complete a short task without leaving it."
astroNote: "`onClose` is a function and opening it needs state: wrap it in a `.tsx` with the button that opens it and use it with `client:load`."
captions:
  "Solo un `Button` primario en `actions`: el que confirma la decisión del título.": "Only one primary `Button` in `actions`: the one that confirms the decision in the title."
  "Si un modal necesita dos acciones principales, son dos decisiones y van en dos pasos.": "If a modal needs two main actions, they are two decisions and go in two steps."
---

**Visual.** Width `width-sm` (480px), `radius-2xl`, `shadow-xl`, padding `spacing-3xl`. Page backdrop `bg-overlay` at 70% with `backdrop-blur-lg`. When stacked, the buttons share the width equally; in horizontal, they align to the right.

**Compositions.** The 51 types of the Figma (`4057:415205`), built with Regula components and with their code, are on its compositions page.

**Rules.** One modal, one decision. The confirm button repeats the verb of the title ("Delete", not "OK").

**When it does not fit.** It is never taller than the window: the header, the X and the buttons stay in view and `children` scrolls. In a very short window, such as a phone on its side, everything scrolls. If the buttons do not fit in one row, they go one per line, with the last one on top.

**One main action per modal.** Only one primary `Button` in `actions`: the one that confirms the decision in the title. It is standard [CMP-001](/standards/components/#cmp-001). The rest are secondary (Cancel) or `link`. If a modal needs two main actions, they are two decisions and go in two steps.

**Accessibility.** Over the page, the focus enters the modal and Tab does not take it out. It goes to the modal as a whole, so that its title is read; if the first thing to do is type, put `autoFocus` on that field. Escape, the X or a click outside close it, and the focus goes back to the button that opened it. The page underneath does not scroll. The dialog is named by its title and described by `description`.

**Without `onClose`.** There is no X, and neither Escape nor a click outside closes it: use it only when the user really has to decide.

**Details.** `open` is `true` by default; with `open={false}` it closes. `destructive` sets the icon to `error`; you add the red button yourself in `actions`. `contained` renders it inside its container (with relative position) without trapping the focus, as on this page.

**When.** Only for a decision or a short task ([CMP-009](/standards/components/#cmp-009)).

**Unsaved changes.** Ask before what was written is lost, and only if there are changes. Keep the initial values and compare them: that is `dirty`. The X, Escape and "Cancel" go through `onClose`, so the question goes there, in another `Modal` with two clear ways out. On saving, the new values become the initial ones. For a single value, such as a number, there is no need to ask.

```tsx
const close = () => (dirty ? setAsking(true) : onClose());

<Modal title="Edit expense" onClose={close} actions={actions}>
	{fields}
</Modal>
<Modal
	open={asking}
	title="Discard the changes?"
	description="What you have written has not been saved."
	onClose={() => setAsking(false)}
	actions={
		<>
			<Button hierarchy="secondary" onClick={() => setAsking(false)}>Keep editing</Button>
			<Button destructive onClick={onClose}>Discard changes</Button>
		</>
	}
/>
```

Closing the tab and pressing a link do not go through `onClose`. With this, the browser asks in the first case, and your `Modal` in the second. If they discard the changes, take them where the link was going. The Back button depends on the router of your app. It works the same for a form on a page or in a `Slideout`.

```tsx
useEffect(() => {
	if (!dirty) return;
	const warn = (event: BeforeUnloadEvent) => event.preventDefault();
	const ask = (event: MouseEvent) => {
		const link = (event.target as Element).closest("a[href]");
		const newTab = event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0;
		if (!link || newTab || link.getAttribute("href")?.startsWith("#")) return;
		event.preventDefault();
		event.stopPropagation();
		setAsking(true);
	};
	window.addEventListener("beforeunload", warn);
	document.addEventListener("click", ask, true);
	return () => {
		window.removeEventListener("beforeunload", warn);
		document.removeEventListener("click", ask, true);
	};
}, [dirty]);
```

**Motion.** It enters in 260 ms and leaves in 160 ms. For the exit to be seen, keep it mounted and change `open`: with `{open && <Modal open />}` it vanishes at once. As soon as it starts to close, the page can be used, the focus goes back to whatever opened it and its last content stays visible. With `contained` it is not animated.
