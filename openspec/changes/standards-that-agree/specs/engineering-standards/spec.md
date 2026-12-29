## ADDED Requirements

### Requirement: Una norma retirada dice cuál la sustituye
Cada norma que se retire SHALL quedar en una lista con su identificador, el de la norma que recoge lo que decía y la versión en que se retiró. Un test SHALL comprobar que la norma que sustituye existe y que el identificador retirado no se usa en otra.

#### Scenario: Un enlace antiguo
- **WHEN** alguien abre en la web el ancla de una norma retirada
- **THEN** llega a la norma que la sustituye

### Requirement: Las normas no se contradicen con el sistema
Una norma de diseño SHALL describir lo que hacen los componentes publicados. Si un componente no la cumple, SHALL cambiarse el componente, cambiarse la norma o declararse la excepción con su motivo.

#### Scenario: El borde de lo elegido
- **WHEN** un agente lee `COL-005` para marcar una opción elegida
- **THEN** la norma le dice que use el borde de marca, como `RadioGroup`

### Requirement: El título dice qué hacer
El título de una norma SHALL entenderse sin leer su enunciado. En las de seguridad por categoría, el código de la categoría SHALL ir al final.

#### Scenario: Leer solo el índice
- **WHEN** un agente recibe el índice de normas del MCP
- **THEN** sabe por cada título qué pide la norma
