---
description: "The box of the page: centred, up to 1280px, with a 16px margin on phones and 32px on desktop."
---

**When.** On every page of an app or a website, for the main content and for the full-width bands (header, footer, coloured sections), which span the full width with a `Container` inside. That way everything lines up to the same column.

**How to use it.** `<Container as="main" className="py-8">…</Container>`. For a section with a background: `<section className="bg-secondary"><Container>…</Container></section>`.

**Visual.** The [layout](/standards/layout/) tokens: maximum width `container-max-width-desktop` (1280), side padding `container-padding-mobile` (16) and, from `lg` (1024px), `container-padding-desktop` (32). It adds no vertical padding: that depends on the page.

**Details.** It works without JavaScript (a Server Component in Next, no directive in Astro).
