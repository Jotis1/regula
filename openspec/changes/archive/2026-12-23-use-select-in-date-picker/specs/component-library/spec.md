# Spec Delta

## ADDED Requirements

### Requirement: Alto de la lista de Select
La lista de `Select`, con y sin buscador, SHALL medir 288 px de alto como mucho y desplazarse por dentro.

#### Scenario: Muchas opciones
- **WHEN** se abre un `Select` con 200 opciones
- **THEN** la lista mide 288 px o menos y enseña la opción elegida

## MODIFIED Requirements

### Requirement: Elegir mes y año en el calendario
El calendario de `DatePicker` SHALL dejar elegir el mes y el año con dos desplegables con el aspecto de `Select`, con una fecha y con un rango, además de avanzar mes a mes. El de los años SHALL tener buscador. Sin `min` ni `max`, los años SHALL llegar al menos a cien años atrás.

#### Scenario: Llegar a un año lejano
- **WHEN** el calendario está en diciembre de 2026 y el usuario elige «1989» y «marzo»
- **THEN** el calendario enseña marzo de 1989

#### Scenario: Buscar un año
- **WHEN** el usuario escribe `198` en el desplegable de años
- **THEN** la lista enseña solo los años de 1980 a 1989

#### Scenario: Cerrar solo la lista
- **WHEN** la lista de años está abierta y el usuario pulsa Escape
- **THEN** se cierra la lista y el calendario sigue abierto

#### Scenario: Años fuera del límite
- **WHEN** `DatePicker` tiene un `max` en 2026
- **THEN** la lista de años termina en 2026
