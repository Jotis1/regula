## MODIFIED Requirements

### Requirement: Guía para poner tu marca
Empezar SHALL tener una guía que diga cómo poner el color, el gris, el nombre, el logo, el favicon y la letra de una app. Para el color SHALL dejar elegir una marca y un gris de Tailwind y dar el bloque de variables para copiarlo; después, SHALL decir cómo poner tonos propios, cómo cambiar otro token y cuándo sirve `brandCss`. SHALL decir qué contrastes asegura cada forma y cuáles hay que mirar. La referencia de color SHALL enlazarla y no repetirla.

#### Scenario: Poner el color
- **WHEN** se abre `/start/brand/`
- **THEN** trae el código para los tonos propios, para un color fijo y para uno distinto por cliente

#### Scenario: Azul de Tailwind
- **WHEN** alguien elige blue en `/start/brand/` y pega el bloque en su hoja de estilos
- **THEN** la marca de su app es ese azul, sin instalar nada más

#### Scenario: Un color claro
- **WHEN** alguien elige orange
- **THEN** el bloque lleva en `--brand-600` un tono en el que se lee el texto blanco

#### Scenario: Llegar desde las normas
- **WHEN** se abre la referencia de color
- **THEN** enlaza la guía, y el código de `brandCss` no está en las dos

## ADDED Requirements

### Requirement: Los colores, en la hoja de estilos de la app
La guía de instalación SHALL dar un bloque con las variables de marca y de gris y sus valores, para pegarlo en la hoja de estilos de la app, y SHALL decir que ahí se cambian. SHALL decir que sin él los colores son los mismos y que, con él, la app deja de recibir los cambios de esos tonos.

#### Scenario: Cambiar un tono
- **WHEN** alguien cambia `--brand-600` en el bloque que pegó
- **THEN** cambian todos los componentes que usan ese tono
