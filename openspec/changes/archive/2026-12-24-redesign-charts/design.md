# Design

## Context

- Las gráficas son hoy componentes de servidor que pintan un SVG que se escala: por eso el texto encoge en el móvil.
- `format` es una función. Next.js no deja pasar funciones de una página de servidor a un componente de cliente. Astro las convierte en `null` al preparar una isla, sin avisar (leído en `serializeProps` de `@astrojs/runtime` 0.1.1).
- Al ocultar una serie, ampliar un tramo o sumar meses aparecen números que el servidor no conocía. No basta con mandar los textos ya formateados.
- La maqueta aprobada, en JavaScript sin React, está probada en Chromium con ratón, toque y teclado. Es la referencia de aspecto y de comportamiento, no código para copiar.
- El paquete ya tiene `useControllable`, `BUBBLE`, `ChartTable`, `formatNumber` y un `ResizeObserver` en `stream-stage.tsx`.

## Goals / Non-Goals

**Goals:**
- Que la misma gráfica sirva en Next.js, en Astro y en cliente, con el mismo resultado.
- Que toda acción posible con ratón lo sea con dedo y con teclado.

**Non-Goals:**
- Tipos de gráfica nuevos, dos ejes verticales, datos en directo o exportar a imagen.
- `MetricCard`: su mini gráfica es otra pieza.
- Animar botones y otros componentes. `STA-003` abre la puerta; cada animación irá en su propia propuesta.
- Patrones de relleno para imprimir en gris.

## Decisions

### D1. Componentes de cliente, y `format` también como objeto
Las cinco gráficas llevan `"use client"`. Siguen pintándose en el servidor, y `format` acepta opciones de `Intl.NumberFormat`, que sí viajan. La función sigue valiendo en código de cliente y en Astro sin directiva. El objeto pasa por el mismo formateador que `formatNumber`, para que 1284 salga «1.284».

Descartado:
- *Capa de cliente sobre un dibujo de servidor con textos hechos*: los números nuevos no tendrían formato, o habría que calcular todas las combinaciones de series.
- *Componentes aparte (`InteractiveBarChart`)*: dos de cada, y la buena sería la menos visible.
- *Una librería de gráficas*: peso y otro aspecto que domar, cuando la geometría ya es nuestra.

### D2. Medir el ancho, con el alto fijo
El servidor dibuja a `width` (640) dentro de una caja con el alto final. Al activarse se mide la caja y se dibuja a su ancho real, así que el texto mide 12 px y la página no salta. Sin JavaScript, en pantallas estrechas el texto sigue encogiendo como hoy. Por esto `height` pasa a ser píxeles.

### D3. Se animan los números, no los elementos
Un hook interno interpola un objeto de números (visibilidad de cada serie, límites de la escala, tramo visible, paso de apilada a agrupada, valores) y el componente se pinta con ellos. Ejes y marcas van siempre a la vez, y una acción nueva parte de los valores actuales. 260 ms, con `1 - (1 - p)^3`. Transiciones CSS descartadas: no animan bien los trazados ni mantienen juntos eje y barras.

### D4. La posición se calcula, no se detecta
Un solo receptor de eventos en el dibujo convierte la posición del puntero en índice, ángulo o anillo. La zona pulsable no depende de una forma que se está moviendo, y un punto pequeño no exige puntería. `touch-action: pan-y` deja desplazar la página.

### D5. `onSelect` en todas, con el valor propio de cada una
`BarChart` da `number[]`, `LineChart` da `[desde, hasta] | null`, y `PieChart` y `ActivityGauge` dan `number | null`. Son índices, como `marker.index`. Usa `useControllable`. Las series ocultas y el tramo ampliado son estado interno: nadie ha pedido controlarlos.

### D6. Base común para barras y líneas
Comparten ejes, medida, burbuja, teclado, leyenda y animación en `internal/`. `PieChart` y `ActivityGauge` comparten la lista y el centro. Nada de esto se exporta.

### D7. Cinco colores
El orden pasa el validador en claro y en oscuro, también entre el último y el primero, que se tocan en la circular (peor caso: ΔE 10,3). `purple-500` no lo pasaba. Se quita el gris porque parece «desactivado». En claro, cielo, naranja y morado no llegan a 3:1 con el fondo: por eso los valores se leen siempre en la burbuja, la lista o la tabla. Más de cinco series repiten color, y la guía pide agrupar en «Otros».

### D8. `STA-003` se reescribe, no se le añade una excepción
La norma solo admite transiciones de color de 150 ms, y el objetivo es que los componentes puedan llevar movimiento propio. Pasa a decir dónde vale (dentro de un componente) y con qué condiciones: no estorba, responde a algo, dura 300 ms como mucho y respeta el movimiento reducido. Los bucles quedan fuera, salvo los que indican una carga: distraen, y la accesibilidad pide poder pausar lo que se mueve solo más de cinco segundos. `CMP-012` sigue igual de estricta para los directos, pero deja de llamarse excepción. Descartado: una excepción solo para gráficas, que habría que repetir con cada componente.

## Risks / Trade-offs

- [Una página de servidor de Next.js con `format` como función deja de compilar] → Versión `minor` con nota y el cambio exacto. El error de Next.js señala la prop.
- [En una isla de Astro, la función se pierde sin aviso] → En desarrollo, un aviso en consola cuando `format` llega como `null`, y la ficha recomienda el objeto.
- [Las apps cambian de color y de alto] → Nota en el changeset. `color` por serie recupera los tonos anteriores.
- [Las gráficas pesan más] → Se mide con `check:size` y se anota el aumento en la PR. Sin dependencias nuevas.
- [Redibujar en cada fotograma con muchos puntos] → Se mide con 365 puntos y cuatro series antes de darlo por bueno.
- [Firefox, Safari y lectores de pantalla sin probar en la maqueta] → El e2e corre en los tres motores. El lector de pantalla y un móvil real se prueban a mano con la vista previa.

## Migration Plan

- `format={(v) => formatCurrency(v)}` en una página de servidor pasa a `format={{ style: "currency", currency: "EUR" }}`.
- Donde se contaba con la proporción, se ajusta `height`.
- Si algo falla tras publicar, se revierte la PR y se publica un parche. No hay datos que migrar.
