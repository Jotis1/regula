## ADDED Requirements

### Requirement: Norma sobre la base de una app
Las normas SHALL incluir `STK-008`, obligatoria para las apps: importar los estilos de Regula en la hoja principal, `ThemeScript` en el `<head>`, `lang` en `<html>` y `SkipLink` al principio del `<body>`. SHALL decir qué viene ya en el paquete y no se repite.

#### Scenario: Un agente monta una app
- **WHEN** un agente pide `STK-008` al MCP
- **THEN** recibe la lista de lo que pone la app, con un ejemplo de layout, y lo que no tiene que poner
