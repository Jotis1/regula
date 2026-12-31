---
"@jotis-me/react": minor
---

**Todos los componentes siguen el idioma de `RegulaMessages`**, también los que pinta un Server Component de Next. Antes, 42 se quedaban en español: `Alert`, `Spinner`, `SocialButton`, `Breadcrumbs`, `Message`, los del directo... Si tu app ya usa `RegulaMessages`, sus textos pasan ahora a ese idioma, y puedes quitar los `labels` que solo los traducían.

Las cifras de los componentes del directo toman el `locale` del catálogo si no les pasas otro.

Una app en español no cambia, y `labels` sigue mandando sobre el proveedor. Las frases de los eventos de `StreamAlert` y `StreamEvents` se siguen pasando con `labels={streamEventsEn}`.

**English**

**All the components follow the language of `RegulaMessages`**, also the ones that a Next Server Component renders. Until now, 42 stayed in Spanish: `Alert`, `Spinner`, `SocialButton`, `Breadcrumbs`, `Message`, the live stream ones... If your app already uses `RegulaMessages`, their texts now change to that language, and you can remove the `labels` that only translated them.

The figures of the live stream components take the `locale` of the catalogue if you do not pass another one.

An app in Spanish does not change, and `labels` still wins over the provider. The sentences of the events of `StreamAlert` and `StreamEvents` are still passed with `labels={streamEventsEn}`.
