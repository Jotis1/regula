---
description: "Area to upload files with a click or by dragging, and a list of files with their progress."
astroNote: "`onFiles` is a function and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`."
---

**Progress and icons.** Those of the Figma (`File upload`, `1175:101149`). `progressVariant="fill"` fills the background of the file up to its percentage (`bg-secondary`) and puts the percentage next to the size, without a bar; the fill is the progress bar for screen readers. The icon of each file can be the one of its type: `icon` on the file or `fileIcon(file)` for all of them, with `FileIcon` from `@untitledui/file-icons` (`<FileIcon type="pdf" />`, `<FileIcon type="mp4" />`…). The package does not import them. With an error, the warning is still rendered.

**Visual.** A `bg-primary` area with a `border-secondary` border and `radius-xl`; on dragging or hover, a 2px `border-brand` border. Each file in a card with its icon, name, size and `ProgressBar`; a finished one in `text-success-primary` with an icon; an error with a `border-error_subtle` border and a message.

**Rules.** Always say which formats are accepted before the user tries. The component does not upload anything: you manage the upload and pass it the progress.

**Dropping and removing.** Dropped files that `accept` does not allow never reach `onFiles`: a notice with their names stays until the next choice. When a file is removed with the keyboard, the focus moves to the next one.

**Texts.** They can all be changed with `labels` (a partial object).

**Difference from the preview in the guide.** Sizes have one decimal place, like the other figures in the library: "12.5 KB" where the guide rounds to "13 KB".
