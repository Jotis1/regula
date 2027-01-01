## ADDED Requirements

### Requirement: Cabecera de sección para portadas
`SectionHeader` SHALL ofrecer el tamaño `lg`, con el título en la letra de titulares. Los tamaños `sm` y `md` SHALL verse como antes.

#### Scenario: Sección de una portada
- **WHEN** se pinta `SectionHeader` con `size="lg"`
- **THEN** el título va en `display-sm` con la letra de titulares
