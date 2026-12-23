# Spec Delta

## ADDED Requirements

### Requirement: Regula cumple las normas de diseño
La web de Regula SHALL cumplir las normas de diseño de la guía. Las que se pueden comprobar con una búsqueda en el código SHALL comprobarse en el repo: ningún tamaño de texto escrito a mano fuera de la escala (`TYP-003`), ningún color escrito a mano fuera de los tokens (`COL-001`) y ningún icono de línea de más de 24 px (`ICN-006`). Una excepción SHALL llevar su motivo junto al código.

#### Scenario: Tamaño de texto a mano
- **WHEN** una PR añade `text-[13px]` a una página de la web
- **THEN** la comprobación de normas del repo falla y nombra el fichero y la norma `TYP-003`

#### Scenario: Repo actual
- **WHEN** corre la comprobación de normas en la rama principal
- **THEN** pasa, sin tamaños de texto ni colores escritos a mano en la web

#### Scenario: Icono grande dentro de un componente
- **WHEN** se busca en `@jotis-me/react` un icono de línea pintado a más de 24 px
- **THEN** no hay ninguno
