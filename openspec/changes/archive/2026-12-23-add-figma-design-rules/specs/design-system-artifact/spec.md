# Spec Delta

## ADDED Requirements

### Requirement: Normas de diseño en la guía
La guía del artefacto SHALL incluir todas las normas de las áreas de Componentes e Iconografía, y de Accesibilidad las que afectan a un diseño: `ACC-004`, `ACC-005`, `ACC-008` y `ACC-009`.

#### Scenario: Norma nueva de componentes
- **WHEN** se genera el artefacto después de añadir `CMP-009`
- **THEN** la guía la trae con su nivel, su enunciado y lo que dicen sus ejemplos

#### Scenario: Tamaño al escribir
- **WHEN** Claude lee la guía del artefacto
- **THEN** encuentra `ACC-009`
