---
description: "Large profile photo, with a white edge and a shadow, for profile and account headers."
---

**Visual.** It follows the Figma (`Avatar profile photo`, `1217:108477`): a `bg-primary` ring with a `border-secondary_alt` edge and, inside, the circle with the photo, the initials in Bricolage Grotesque (`display-xs`, `display-md` and `display-xl` depending on the size) on `bg-tertiary`, or the user icon, with the `shadow-2xl` shadow. The seal is the same as in `Avatar`.

**Use.** Above or next to the name in a profile header (with `PageHeader` `avatar`), on the account page or on a team card. For lists and menus, `Avatar` or `AvatarLabel`.

**Accessibility.** With a photo, `alt` is its alternative text. With initials and `alt`, the whole thing is an image with that name (and "Verified" if it has the seal). Without `alt`, it is decorative; the seal is announced separately. It works without JavaScript.
