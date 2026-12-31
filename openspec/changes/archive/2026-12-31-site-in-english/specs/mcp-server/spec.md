## MODIFIED Requirements

### Requirement: Idioma de las herramientas
Los nombres de las herramientas y de sus parámetros SHALL ir en inglés, en `snake_case`, y sus descripciones SHALL ir en inglés. Los textos que devuelven SHALL ser los de la guía, en español o en el idioma que se pida con `lang` (`es` o `en`). Cada resultado SHALL llevar la URL absoluta de su página en la web, en ese idioma.

#### Scenario: Resultado con su página
- **WHEN** una herramienta devuelve la norma `NAM-001`
- **THEN** el resultado trae su enunciado en español y la URL `https://regula.jotis.me/standards/naming/#nam-001`

#### Scenario: Norma en inglés
- **WHEN** se llama a `get_standard` con `NAM-001` y `lang: "en"`
- **THEN** el resultado trae su enunciado en inglés y la URL `https://regula.jotis.me/en/standards/naming/#nam-001`

#### Scenario: Buscar en inglés
- **WHEN** se llama a `search` con `delete button` y `lang: "en"`
- **THEN** busca en los textos en inglés y los devuelve en inglés

## ADDED Requirements

### Requirement: Los JSON públicos en inglés
La web SHALL publicar en `/en/` los JSON públicos que llevan textos de la guía, con los mismos campos y los textos en inglés. Los de la raíz SHALL seguir en español. Los ID, los nombres y los niveles SHALL ser los mismos en los dos.

#### Scenario: Mismas normas
- **WHEN** se comparan `/standards.json` y `/en/standards.json`
- **THEN** traen las mismas normas, con los mismos ID y niveles, y cambian solo los textos y las URL
