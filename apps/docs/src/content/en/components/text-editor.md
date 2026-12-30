---
description: "Simple rich text editor: bold, italic, underline, colour, lists, links, images and alignment, with a simple, advanced or floating toolbar."
astroNote: "`onChange` is a function and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`."
---

**Toolbars (`toolbar`).** Without the prop, the usual toolbar (bold, italic, underline, list, link and the three alignments). With it, the one in the Figma file:
- `simple`: bold, italic, underline, text colour, align left, centre and list.
- `advanced`: all of that plus the font and font size selectors, link, image and, if you pass `onGenerate`, the generate button (without the function it is not painted: a button with no action is no use).
- `floating`: no toolbar above the area; when text is selected, a card comes out over the selection with the buttons of `simple` in `sm` and those of `advanced` (without selectors) in `md`. Escape closes it and returns the focus to the area.

**Size (`size`).** `md` (the default): area with `radius-xl`, 20px of padding and 16px text. `sm`: `radius-md`, 16px and 14px.

**Visual.** Toolbar with 32px buttons in `text-editor-icon-fg` (active ones in `text-editor-icon-fg_active` on `bg-primary_hover`); area with `radius-xl`, border `border-primary`, focus `border-brand`.

**Limits.** It uses the browser's native editing mode: good for notes and descriptions. For long documents or Markdown, a dedicated editor is better. Clean the HTML before you save it, and also before you pass it in `defaultValue`: it is painted as it is, so it only takes trusted HTML. A text written by a user (a public form, a comment) can carry an `<img onerror>` that runs in the browser of whoever opens the editor.

**Link and image panel.** The link button opens a panel with the address and, if nothing is selected, the text. With the cursor inside a link, the button looks pressed and the panel lets you change the link or remove it completely. The image one asks for the address and its description, which is kept in `alt`. Enter applies and Escape closes without changes.

**Addresses.** A link can go to an `http`, `https`, `mailto` or `tel` address, to a path (`/help`) or to an anchor (`#pricing`); an image, to `http`, `https` or a path. A domain with nothing in front (`jotis.me`) gets `https://`, and an email address, `mailto:`. With any other address, such as `javascript:`, the panel says so and does not close.

**Pasting and dropping.** What comes from outside keeps its paragraphs, line breaks, bold, italic, underline, lists and safe links; images, only if the toolbar has their button. The original font, size and colours are left out. It can be undone.

**Count.** `maxLength` shows "421 characters left", counting the breaks between paragraphs and list items, but it does not cut the text. Past the limit it says how many there are over ("12 characters too many"), in red, and a screen reader announces it.

**Tooltips.** With `toolbar`, each button has a `Tooltip` with its name (without it, the usual native `title`). The browser's shortcuts (bold, italic, underline) work in the area, but the tooltip does not show them because they change with the system. Ctrl+K (Cmd+K on a Mac) opens the link panel if the focus is in the text and the toolbar has links; if not, the key belongs to the app.

**Colour.** The colour button opens a list of 16 swatches and a "Custom" field (a hex of 6 digits and Enter). It is applied to the selection with inline styles.

**Accessibility.** The area is a `contentEditable` with `role="textbox"`; the label names it with `aria-labelledby` because an editable area does not accept `<label for>`, and pressing the label takes you to the text. The format buttons are `ToggleButton` and have `aria-pressed`. The toolbar is a single tab stop: the left and right arrows go from one button to another and Tab moves to the text.
