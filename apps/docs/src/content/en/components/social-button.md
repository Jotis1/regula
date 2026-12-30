---
description: "Button to sign in with Google, Facebook, Apple, X, Figma or Dribbble, with its logo and the text in Spanish."
---

**Visual.** The one in the Figma file (`Social button`, `1256:130788`), built on `Button`. `brand`: the background of the brand (Facebook blue, black for Apple, X and Figma, Dribbble pink) with the sheen of the primary button and the logo in white; Google, in `brand`, is white with its logo in colour, as in the Figma file. `color` and `gray`: the secondary button with the logo in colour or in `fg-quaternary`. The logo is 16 in `md` and 20 in `lg`.

**Use.** On the sign-in and sign-up pages, in a `SocialButtonGroup`. The package does not import the logos: you pass them in `logo`. By variant: in `brand`, the `…LogoGray` ones (they come out white) except `SocialGoogleLogo` and `SocialFigmaLogo`; in `color`, the colour ones except Apple and X, which use `…LogoGray` to take the colour of the text (in dark, black would not be visible); in `gray`, the `…LogoGray` ones.

**Accessibility.** It is a button (or a link) with its text; the logo is decorative. With `iconOnly`, the text is still there for screen readers: "Sign in with Apple". Focus uses the `Button` ring.
