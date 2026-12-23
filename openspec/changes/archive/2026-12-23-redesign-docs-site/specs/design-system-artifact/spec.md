# Spec Delta

## ADDED Requirements

### Requirement: Iconos por nombre en el artefacto
El bundle del artefacto SHALL exponer los iconos de línea de Untitled UI por su nombre, para que un diseño los use sin dibujarlos. La guía del artefacto SHALL decir cómo se usan. El bundle SHALL seguir dentro de los límites del tipo.

#### Scenario: Icono en un diseño
- **WHEN** un lienzo de Claude Design pasa `Jotis.icons.SearchLg` como `icon` de un `Jotis.Input`
- **THEN** el campo pinta la lupa, sin red y sin SVG escrito a mano

#### Scenario: Límite del bundle
- **WHEN** se genera el artefacto con los iconos dentro
- **THEN** el bundle no pasa de 6 MB

### Requirement: Escala de texto completa en la hoja
La hoja del artefacto SHALL definir como variables todos los tamaños de la escala de texto, de `text-xs` a `display-2xl`, con su interlineado, y las tres familias (texto, titulares y código), aunque ningún componente las use.

#### Scenario: Titular de portada
- **WHEN** un lienzo usa `var(--text-display-2xl)` y `var(--font-display)` en un titular
- **THEN** el titular mide 72 px y va en Bricolage Grotesque

#### Scenario: Variables iguales al paquete
- **WHEN** se compara la hoja generada con el tema de `@jotis-me/tokens`
- **THEN** cada variable de tamaño, interlineado y familia del tema está en la hoja con el mismo valor
