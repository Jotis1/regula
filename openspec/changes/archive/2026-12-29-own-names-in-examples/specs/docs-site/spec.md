## ADDED Requirements

### Requirement: Nombres de los ejemplos
Los ejemplos, las fichas y las normas de la web SHALL usar a Arthur Dent como persona de ejemplo y, si hacen falta varias, a otros personajes de la *Guía del autoestopista galáctico*. La app de ejemplo SHALL ser Regula. SHALL NOT nombrar apps de la suite sin construir, salvo donde se explican sus iconos.

#### Scenario: Una persona
- **WHEN** se abre un ejemplo con una sola persona
- **THEN** se llama Arthur Dent

#### Scenario: Varias personas
- **WHEN** se abre un ejemplo con una lista de personas
- **THEN** la primera es Arthur Dent y las demás son personajes distintos de la misma obra

#### Scenario: App sin construir
- **WHEN** alguien escribe Pecunia en un ejemplo de la web
- **THEN** los tests fallan y dicen en qué fichero está

### Requirement: Apps en el pie de la web
El pie de la web SHALL enlazar solo a las apps de la suite que ya funcionan: Ornatus, Scaena e Iter.

#### Scenario: Pie
- **WHEN** se mira el pie de cualquier página
- **THEN** en «La suite» salen Ornatus, Scaena e Iter, y ninguna más
