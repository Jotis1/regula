## ADDED Requirements

### Requirement: Un fallo general se prueba en todos los componentes
`TST-001` SHALL decir que, cuando un fallo puede pasar en otro componente, su test va en la comprobación que los recorre todos, y que lo que se añade es el caso que lo provoca. Un test propio SHALL quedar para el comportamiento que solo tiene ese componente.

#### Scenario: Un texto se sale en un componente
- **WHEN** alguien arregla un texto que se sale de su caja
- **THEN** añade el caso a los datos comunes y la batería lo comprueba en todos

### Requirement: Batería de componentes
El CI SHALL recorrer todos los componentes con ficha y fallar si algo se sale de su caja, se pisa, se deforma o salta de sitio, si un panel no cabe en una ventana baja o si el foco se pierde al cerrar. Un componente nuevo SHALL entrar sin escribir nada. Cada excepción SHALL llevar su motivo.

#### Scenario: Un componente nuevo
- **WHEN** se añade un componente con su ficha
- **THEN** la batería lo recorre sin cambiar ningún test

#### Scenario: Una excepción que ya no hace falta
- **WHEN** un componente deja de necesitar su excepción
- **THEN** el CI falla y pide quitarla

### Requirement: Un test nuevo demuestra que es estable
El CI SHALL repetir diez veces los tests de navegador nuevos o cambiados en la PR que los trae, y SHALL fallar si uno falla alguna vez.

#### Scenario: Un test que falla a veces
- **WHEN** una PR trae un test que falla una de cada cinco veces
- **THEN** lo más probable es que se vea en esa PR y no semanas después
