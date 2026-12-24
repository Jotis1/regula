---
"@jotis-me/react": minor
---

Los componentes responden con movimiento, siempre en 260 ms o menos, sin retrasar ninguna acción e inmediato con `prefers-reduced-motion`: los botones ceden al pulsarlos, el indicador de `Tabs` y `ButtonGroup` se desliza, las marcas de `Checkbox`, `Radio`, `RadioGroup` y `MultiSelect` se dibujan, y `Accordion`, `Disclosure` y los submenús de `SidebarNav` y `MarketingNav` se despliegan. `Modal`, `Slideout`, `CommandMenu`, `Tooltip`, los avisos y los paneles flotantes entran y salen, y `ProgressBar` y `ProgressCircle` avanzan hasta su valor. El nuevo `AnimatedNumber` hace lo mismo con cualquier cifra: `<MetricCard value={<AnimatedNumber value={1284.5} format={{ style: "currency", currency: "EUR" }} />} />`.

No hay que cambiar código. Lo que puede afectarte:

- En un navegador, `Modal`, `Slideout`, `CommandMenu`, los paneles flotantes y los avisos siguen en la página hasta 260 ms después de cerrarse. Un test de navegador que compruebe que ya no están tiene que esperar (`await expect(dialog).toBeHidden()`). En jsdom se cierran al momento, como antes.
- Playwright desplaza la página cuando reintenta un clic sobre algo que se mueve, y eso cierra una lista abierta. Si un test pulsa dentro de un panel recién abierto, lo más simple es probar sin movimiento: `use: { contextOptions: { reducedMotion: "reduce" } }`.
- Para que se vea la salida de un `Modal` o un `Slideout`, déjalo montado y cambia `open`. Con `{abierto && <Modal />}` desaparece de golpe, como antes.
- La respuesta cerrada de `Accordion` y los submenús con botón cerrados llevan `inert` en lugar de `hidden`.
- Los avisos de `ToastProvider` miden siempre los 320 px de su ficha: antes, uno con poco texto se quedaba más estrecho.
