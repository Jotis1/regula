## ADDED Requirements

### Requirement: La forma de cada celda
La ficha de `Table`, en la web, en `/components.json` y en `get_component`, SHALL decir qué forma tiene el dato de cada `type` de celda, con sus campos.

#### Scenario: Una celda de insignia
- **WHEN** se abre la ficha de `Table`
- **THEN** se lee que con `type: "badge"` el dato es un texto o un objeto con `label`, `color`, `dot` e `icon`

### Requirement: Todo lo que hay que instalar
La guía de instalación SHALL nombrar todos los paquetes que hacen falta en una app nueva de Next.js y de Astro.

#### Scenario: Una app nueva de Next.js
- **WHEN** alguien sigue la guía en un proyecto sin Tailwind
- **THEN** encuentra la orden que instala también `tailwindcss` y `@tailwindcss/postcss`
