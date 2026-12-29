## ADDED Requirements

### Requirement: La cabecera de la web de un cliente
`BRA-001` SHALL llevar una excepción para las apps hechas para un cliente: su cabecera lleva el nombre o el logotipo del cliente, y no «jotis.me».

#### Scenario: La web de un restaurante
- **WHEN** un agente consulta `BRA-001` para la web de un cliente
- **THEN** la norma le dice que ponga el nombre del cliente

### Requirement: La letra de la web de un cliente
`TYP-001` SHALL llevar una excepción para las apps hechas para un cliente: pueden cambiar las familias de titulares, cuerpo y código por las suyas, cada una con su papel. La guía de tipografía SHALL explicar cómo, con el código para Next.js y para Astro.

#### Scenario: Un cliente con letra propia
- **WHEN** un agente consulta `TYP-001` para la web de un cliente
- **THEN** la norma le dice que puede cambiar las tres familias y dónde está la guía que lo explica
