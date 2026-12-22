---
"@jotis-me/react": minor
---

Los textos de los componentes salen de un catálogo que se puede cambiar. El paquete exporta `es` (todos los textos, en español), su tipo `Messages` y `RegulaMessages`, que los sustituye en una app entera o en parte: `<RegulaMessages messages={{ close: "Close" }}>`. Con `locale`, también cambian las fechas y los números de los calendarios, `NumberInput` y `ColorPicker`. Los componentes que se pintan en el servidor no ven el proveedor: sus textos se cambian con `labels` o con su prop.

- Ganan `labels`: `ActivityFeed`, `ActivityGauge`, `Banner`, `CalendarView`, `CodeSnippet`, `ExampleCard`, `MetricCard`, `RadarChart`, `SectionLabel` y `Spinner`. Y más claves en los de `ChatBox`, `ColorPicker`, `FilterBar`, `Message` y `Table`. `Modal` y `Slideout` ganan `closeLabel`.
- Los plurales siguen las reglas del idioma y los recuentos llevan separador de millares.
- `defaultStrings` y `Strings` siguen, como alias de `es` y `Messages`, pero quedan obsoletos. Salen del catálogo las claves que ningún componente usaba (`you`, `more`, `play`, `pause`, `mute`, `unmute`, `fullscreen`, `goal` y `counters`).

Sin proveedor ni `labels`, los componentes dicen lo mismo que antes.
