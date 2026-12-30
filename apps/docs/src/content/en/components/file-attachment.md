---
description: "A file: its icon, its name and one detail, such as its size. With `href`, it is a link."
---

**When.** To show a file that is already there: the attachment of an email, the receipt of a payment, the papers for an event. To upload one, with its progress and its errors, use `FileUpload`.

**The detail.** `detail` is free text: "720 KB" or "PDF, 3 pages". Give only one, the one that helps to decide whether to open it.

**The icon.** Without `icon`, a document in a box. To show the type, pass `<FileIcon type="pdf" />` from `@untitledui/file-icons`: the package does not import them.

**A long name.** It is cut off with an ellipsis. If the extension matters, say it in `detail` or with the icon, because it is the first thing to be lost.

**With a link.** With `href`, the whole row is a link. The browser opens it, not the app's router: a file is not a page.

**Where it is already used.** `Message`, `ActivityFeed`, `InlineCTA`, `Table` and `FileUpload` use it inside: there you only pass the details of the file.

**Accessibility.** The icon is decoration. The name of the link is what you read: the name of the file and its detail.
