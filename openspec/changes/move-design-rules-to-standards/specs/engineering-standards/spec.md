# Spec Delta

## ADDED Requirements

### Requirement: Áreas de diseño
Las normas de diseño SHALL ser áreas de Normas, al mismo nivel que las demás: Contenido, Color, Tipografía, Espaciado, Sombras y estados, Iconografía, Fondos, Marca, Stream, Documentos y PDF, y Componentes. SHALL llevar los mismos campos que cualquier norma. Una regla que ya está en otra área SHALL NOT repetirse.

#### Scenario: Una acción principal
- **WHEN** se busca cuántos botones primarios admite una vista
- **THEN** la norma `CMP-001`, con nivel DEBE, dice que uno como mucho

#### Scenario: Regla que ya existía
- **WHEN** se busca en el área de color el contraste mínimo del texto
- **THEN** no hay una norma nueva, porque lo fija `ACC-005`

### Requirement: Ejemplos dibujados
El ejemplo de una norma SHALL ser código o un dibujo hecho con componentes reales. Un dibujo SHALL llevar una frase que se entienda sin verlo. Los tests SHALL fallar si una norma nombra un dibujo que no existe o si un dibujo no lo usa ninguna norma.

#### Scenario: Dibujo que falta
- **WHEN** una norma nombra un dibujo que no tiene archivo
- **THEN** los tests fallan y nombran la norma y el dibujo

### Requirement: Referencia de un área
Un área SHALL poder llevar, después de sus normas, una referencia con lo que ayuda a cumplirlas y no obliga: tablas, tokens o código.

#### Scenario: Tamaños en puntos
- **WHEN** se abre el área de documentos y PDF
- **THEN** tras las normas aparece la tabla de tamaños en puntos

### Requirement: Proyectos en 0.x
Las normas `VER-005`, `VER-012`, `VER-013` y `SEO-006` SHALL decir que, antes de su primera beta, un proyecto puede quitar parte de su API sin depreciarla y mover una página sin redirección. En 0.x, un cambio incompatible SHALL subir la menor. Desde la primera beta, SHALL aplicarse la norma entera.

#### Scenario: Herramienta quitada en 0.x
- **WHEN** Regula, en 0.x, quita una herramienta del MCP que no estaba marcada como deprecada
- **THEN** cumple `VER-013`, y el contrato sube la menor

#### Scenario: Página movida en 0.x
- **WHEN** una web que no ha llegado a su primera beta cambia la URL de una página sin redirección
- **THEN** cumple `SEO-006`

#### Scenario: Página movida después de la beta
- **WHEN** una web que ya ha salido en beta hace lo mismo
- **THEN** incumple `SEO-006`
