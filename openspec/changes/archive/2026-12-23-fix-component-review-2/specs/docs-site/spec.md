# Spec Delta

## ADDED Requirements

### Requirement: Ancho del ejemplo interactivo
El ejemplo interactivo SHALL dar al componente todo el ancho del lienzo, sin marcar cada componente a mano. El que se ajusta a su contenido SHALL quedar centrado.

#### Scenario: Componente que ocupa su contenedor
- **WHEN** se abre la página de `ProgressBar`, `VideoPlayer` o `PhoneMockup`
- **THEN** el componente se ve entero y ocupa el ancho del lienzo, hasta su máximo

#### Scenario: Componente pequeño
- **WHEN** se abre la página de `Badge`
- **THEN** la insignia mide lo de siempre y sale centrada

#### Scenario: Componente nuevo
- **WHEN** se añade al catálogo un componente que se queda sin ancho o se sale del lienzo en su ejemplo
- **THEN** un test falla y dice cuál
