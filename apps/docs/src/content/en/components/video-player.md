---
description: "16:9 video player with a central button, control bar, time, volume and full screen."
---

**Visual.** `radius-xl` corners; white controls on a black gradient.

**Colour exception.** The controls are in fixed black and white in both themes: they sit on the video, not on the interface, and have to be readable over any image.

**The whole video.** A video that is not 16:9 is shown uncropped, with black in the space left over, in full screen too. On an iPhone, full screen is the system's own. If the video does not load, a notice appears instead of the central button.

**Subtitles.** `tracks` is a list of WebVTT files ({`src`, `lang`, `label`}), from the same site as the page. They start hidden; their button goes from one track to the next and to none. They are painted above the controls.

**Controls.** While it plays, they hide after 3 seconds without being used. They come back when the pointer moves, when the video is tapped (that first tap does not pause it) or when Tab reaches them, and they stay while the keyboard focus is inside. When paused, they are always there.

**Accessibility.** The large central button is a shortcut for the mouse: with the keyboard you use the one in the bar, which does the same, so a screen reader does not hear "Play" twice. The position bar is read as "1:05 of 4:12".

**Extension of the guide.** `labels` replaces its texts (Play, Pause, Position, Mute, Unmute, Full screen, Exit full screen, Subtitles, the notice shown when it does not load and the text of the position).

**Sizes (`size`).** Those in the Figma file, which change the action bar; the buttons have 8px of padding and icons of 16:
- `sm` (320 × 180): play, volume and full screen, with no progress bar. `radius-lg` corners.
- `md` (560 × 315): play, elapsed time, progress, time left (`-08:24`), volume and full screen. `radius-lg` corners.
- `lg` (720 × 405): like `md`, with a volume slider and the speed button (1x, 1.25x, 1.5x, 2x, 0.5x). If it is narrow, the volume shrinks to its button, and then the time left is removed. `radius-xl` corners.

**No size.** Without `size`, the usual player. Whoever uses it sets the width: the height follows the 16:9 ratio. `labels` also takes `volume` and `speed`.
