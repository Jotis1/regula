---
description: "Card for subscribing to the blog: icon, title, text, the email field and the button."
astroNote: "`onSubscribe` is a function and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`. Without JavaScript the subscription does not reach the app."
---

**Visual.** The one in the Figma file (`Blog subscribe card`, `1391:213014`): `bg-secondary` with an 18 radius and 32 of padding, the modern `FeaturedIcon` (a paper plane; the envelope in `line`, which has a 4 px `fg-brand-primary_alt` line on top), title in `text-xl`, a field of 44 and a full-width `lg` primary button.

**Use.** In the sidebar or at the end of a blog post. To offer the subscription in a section of the home page, `InlineCTA` or the footer (`Footer`).

**Sending.** If `onSubscribe` returns a promise, the button shows that it is loading until it ends, and the form is not sent twice. Then the card says whether it went well, and empties the field, or badly, and leaves the email as typed; when the person types again, the message goes away. Change the texts with `labels.success` and `labels.error`. If it returns nothing, the message is up to you.

**Fields of your own.** What you put inside goes between the email and the button, such as a required `Checkbox` for consent.

**Accessibility.** A region named by the title, which is an `h3` (change it with `headingLevel`); the field is `type="email"`, required, with "Your email" as its label for screen readers, whatever the `placeholder`, and the privacy note as its description. The result of sending is announced without moving the focus.
