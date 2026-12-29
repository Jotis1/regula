## MODIFIED Requirements

### Requirement: Área de CI: checks obligatorios
El área de CI SHALL tener el prefijo `INT` y fijar, con nivel DEBE y para todos los proyectos:
- que un workflow con checks obligatorios no se filtra por rutas ni por ramas: los jobs se saltan por dentro, con `if:`;
- que solo se saltan jobs cuando todo lo cambiado está en una lista de rutas que ninguna comprobación lee o, en la rama principal, cuando la PR ya probó esos mismos archivos;
- que el único check obligatorio es un job puerta con `if: always()`, que falla si algún job del que depende falló o se canceló.

#### Scenario: Filtro de rutas en el workflow
- **WHEN** se mira el ejemplo que no cumple la norma de los filtros
- **THEN** enseña un workflow con `on.pull_request.paths-ignore`, y la norma explica que entonces el check obligatorio queda en «Pending» y bloquea la PR

#### Scenario: Cambio fuera de la lista
- **WHEN** se lee la norma de la lista de rutas
- **THEN** dice que basta un archivo fuera de la lista para que corran todos los jobs, y que la config del CI y de Turbo nunca está en ella

#### Scenario: Dependencia fallida
- **WHEN** se lee el porqué de la norma del job puerta
- **THEN** explica que un job saltado porque falló el job del que depende cuenta como verde, y que la puerta lo impide mirando el resultado de cada job

#### Scenario: Push a la rama principal
- **WHEN** se lee la norma de la lista de rutas
- **THEN** dice que en la rama principal corre todo, salvo que los archivos sean los mismos que la PR probó en verde

### Requirement: Área de tests: tests deterministas
El área de tests SHALL fijar con nivel DEBE, para todos los proyectos, que un test da el mismo resultado cada vez que se ejecuta:
- sin esperas fijas: se espera a una condición, no a un tiempo;
- sin red externa;
- con el reloj y el azar controlados cuando el resultado depende de ellos;
- un test que pasa solo al reintentarlo queda avisado con su nombre, y uno nuevo o cambiado no entra si falla alguna vez.

#### Scenario: Espera fija
- **WHEN** un e2e espera con `page.waitForTimeout(3000)` a que llegue un mensaje
- **THEN** incumple la norma, y el ejemplo que la cumple espera a que el mensaje sea visible o controla el reloj

#### Scenario: Test inestable
- **WHEN** un e2e falla en el primer intento y pasa en el reintento
- **THEN** la ejecución sigue en verde y lo nombra como inestable

#### Scenario: Fallo de verdad
- **WHEN** un e2e falla en los dos intentos
- **THEN** el CI falla

### Requirement: Área de tests: navegación rechazada por el runner
La norma de los tests deterministas SHALL admitir una sola excepción: la navegación de un e2e al servidor de pruebas local MAY reintentarse una vez, dentro del mismo test, cuando la máquina del CI rechaza la conexión. El reintento SHALL quedar anotado en el informe. Cualquier otro fallo, y un segundo fallo de conexión, SHALL contar como siempre.

#### Scenario: Conexión rechazada por el runner
- **WHEN** la máquina del CI rechaza la conexión al abrir una página del servidor de pruebas local
- **THEN** la navegación se intenta una vez más, y si entonces carga, el test sigue y el informe anota el reintento

#### Scenario: Otro fallo
- **WHEN** un e2e falla por una comprobación y pasa en el reintento del test
- **THEN** la ejecución lo nombra como inestable
