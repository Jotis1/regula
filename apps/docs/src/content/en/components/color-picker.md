---
description: "Colour picker with the twelve types of the Figma: solid, gradient, image, swatches, sliders and palette, in Hex, RGB, CSS, HSL and HSB."
astroNote: "`onChange` is a function and cannot cross from Astro into an island: wrap it in a `.tsx` and use it with `client:load`."
---

**Visual.** `radius-2xl` panel with `shadow-xl`; white handles of 20px. It works with a mouse, touch and the arrow keys.

**Types.** The twelve of the Figma (`Color picker`, `12423:52680`). Without `type`, the solid colour panel, with no tabs or opacity: for an app that only stores the hex.
- `solid`, `gradient` and `image`: the panel with the Solid, Gradient and Image tabs, open on that one. `tabs` says which ones appear: `tabs={["solid", "gradient"]}` removes the image, and with just one, such as `tabs={["solid"]}`, there is no row of tabs. Solid: area, eyedropper (only in browsers that have it), hue, opacity, colour model and saved colours.
- `swatch`, `saved-sm`, `saved-md`, `brand` and `gray`: swatches. `brand` and `gray` bring the 600 shades of Tailwind if you do not pass `swatches`, with `source`, `docsHref` and `onReset` in the header and the footer. "Reset" goes back to the initial colour and calls `onReset`.
- `minimal`, `hue-slider` and `transparency-slider`: hue and opacity sliders.
- `palette`: grid of 18 hues × 11 lightness levels, opacity, model and saved colours.

**From the app.** With `value`, the app is in charge: store the colour that `onChange` receives and pass it back there. Going through a grey does not lose the chosen hue, even though the hex of a grey does not carry it.

**Models.** `model` (`hex`, `rgb`, `css`, `hsl`, `hsb`, `_Color inputs` `12304:616891`) changes the fields, not the colour: switching model shows the same colour in the other one. Each field reports as soon as what is written is valid; on leaving, it goes back to the real value. A three-digit hex (`0f0`) is taken on leaving the field or with Enter, because it may be the start of a six-digit one. Enter does not send the form. `onChange` always receives the six-digit hex and, with `type`, the opacity from 0 to 1.

**Gradient.** Preview, linear or radial shape, reverse, bar of stops and a row per stop (position, colour, opacity and remove). Each handle is a `slider` called "Stop N": the arrows move it 1 by 1 (with Shift, 10 by 10), Home and End take it to the ends, and Delete removes it; there are always two left. "Add" puts a stop between the chosen one and the next and moves the focus to it. `onGradientChange(stops, shape)` receives the list of stops sorted by position and the shape, `linear` or `radial`; `defaultGradientKind` sets the initial one.

**Image.** Drop area with the "Click to upload" button (an `input type="file"` for images; a file of another type is rejected with a message), fill (fill, fit, crop, tile) and five adjustments from -100 to 100: exposure, contrast, saturation, temperature and tint. The preview applies them with CSS filters and `onImageAdjust(adjustments, fill)` reports each change, with the adjustments and the fill. "Remove the image" calls `onImageChange(null)`.

**Tabs.** Switching tabs loses nothing: the image, its adjustments, the fill and the gradient are still there when you come back.

**Keyboard.** The area is a control with two axes: left and right change the saturation, up and down the brightness. On the hue and opacity sliders, left and right. The palette is a group of options with a single tab stop: the arrows move through it in both directions. The hex field only reports when the colour is complete.

**Compositions.** The `Color picker modal` of the Figma (`12427:142023`): the palette picker in a dialog over the page, on a computer and on a phone, with its code.
