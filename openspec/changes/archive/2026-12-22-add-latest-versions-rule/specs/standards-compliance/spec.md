# Spec Delta

## MODIFIED Requirements

### Requirement: Normas de dependencias comprobadas
El paso «Normas de desarrollo» SHALL fallar, nombrando el archivo y la norma, si:
- un paquete publicado tiene un framework compartido en `dependencies`, una dependencia 0.x con rango o no declara `sideEffects`;
- una dependencia tiene rangos distintos en dos workspaces, salvo `typescript` en los workspaces con `@astrojs/check`, `react-docgen-typescript` o `dts-bundle-generator`;
- un job del CI instala sin `--frozen-lockfile`.

#### Scenario: Rango distinto
- **WHEN** una PR sube `react` a `^19.4.0` solo en un ejemplo
- **THEN** el paso falla y nombra los dos `package.json` y la norma de la coherencia

#### Scenario: TypeScript 6 en una app de Astro
- **WHEN** la web de Astro usa `typescript` `^6` y la raíz `^7`
- **THEN** el paso pasa, porque `astro check` necesita TypeScript 6

#### Scenario: TypeScript 6 en una app de Next
- **WHEN** un ejemplo de Next usa `typescript` `^6` y la raíz `^7`
- **THEN** el paso falla y nombra los dos `package.json` y la norma de la coherencia
