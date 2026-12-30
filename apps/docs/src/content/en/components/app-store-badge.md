---
description: "Badge for Google Play, App Store, Mac App Store, Galaxy Store or AppGallery, as a link to the app."
---

**Visual.** The drawings from the Figma (`Mobile app store badge`, `1303:2162`), in `@jotis-me/assets/logos`: `StoreGooglePlayLogo`, `StoreAppStoreLogo`, `StoreMacAppStoreLogo`, `StoreGalaxyStoreLogo` and `StoreAppGalleryLogo` are filled (black with a grey border), and their `…OutlineLogo` versions are outlined, in a single colour taken from the text (`text-primary`: black in light, white in dark). The texts on the badges are in English, like the official ones.

**Use.** On the home page or the download page, in a row, all the same size. The package does not import the drawings: you pass them in `logo`. Filled on light or dark backgrounds; outlined when the black is too heavy.

**Accessibility.** It is a link named after the store ("App Store"), a name that is part of the text on the badge; `label` changes it ("Download it on the App Store"). The drawing is decorative. Focus with the brand ring.
