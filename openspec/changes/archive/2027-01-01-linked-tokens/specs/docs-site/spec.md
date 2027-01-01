## MODIFIED Requirements

### Requirement: Guía para poner tu marca
Empezar SHALL tener una guía que diga cómo poner el color, el gris, el nombre, el logo, el favicon y la letra de una app. Para el color SHALL empezar por el bloque de variables con los nombres de Tailwind, y decir qué colores suben un escalón para que se lea el botón; después, SHALL decir cómo poner tonos propios, cómo cambiar otro token y cuándo sirve `brandCss`. SHALL decir qué contrastes asegura cada forma y cuáles hay que mirar. La referencia de color SHALL enlazarla y no repetirla.

#### Scenario: Poner el color
- **WHEN** se abre `/start/brand/`
- **THEN** trae el código para los tonos propios, para un color fijo y para uno distinto por cliente

#### Scenario: Azul de Tailwind
- **WHEN** alguien pega el bloque en su hoja de estilos y cambia `indigo` por `blue`
- **THEN** la marca de su app es ese azul, sin instalar nada más

#### Scenario: Un color claro
- **WHEN** alguien quiere orange
- **THEN** la guía le dice que `--brand-600` lleve el 700, para que se lea el texto blanco

#### Scenario: Llegar desde las normas
- **WHEN** se abre la referencia de color
- **THEN** enlaza la guía, y el código de `brandCss` no está en las dos

## ADDED Requirements

### Requirement: Los valores de base, en la hoja de estilos de la app
La guía de instalación SHALL dar un bloque con los valores de base (marca, gris, letras, tamaños, radios, sombras, espaciado y anchos), los colores con su nombre de Tailwind, para pegarlo en la hoja de estilos de la app, y SHALL decir que ahí se cambian. SHALL decir que sin él todo se ve igual y que, con él, la app deja de recibir los cambios de esos valores.

#### Scenario: Cambiar un tono
- **WHEN** alguien cambia `--brand-600` en el bloque que pegó
- **THEN** cambian todos los componentes que usan ese tono

### Requirement: Cambiar los colores de un texto largo
La guía de tipografía SHALL decir qué variables tiene `prose`, qué pinta cada una y cómo se cambian, con un ejemplo.

#### Scenario: Color de los puntos
- **WHEN** alguien busca en la guía cómo cambiar el color de los puntos de una lista
- **THEN** encuentra `--prose-bullets` y el código para ponerlo
