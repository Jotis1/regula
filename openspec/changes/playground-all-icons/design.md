# Diseño

**D1. Los 82 de hoy se quedan en la página.** Son los que puede traer el punto de partida de un componente. El resto llega con un `import()` al abrir el selector.

**D2. La lista enseña un máximo de resultados.** Pintar más de mil filas con su dibujo haría lento el selector. Sin escribir nada salen los de siempre, y al escribir, los primeros que encajan. Si hay más, lo dice.

**D3. Un `Popover` con buscador y rejilla.** `Select` con búsqueda pinta la lista entera y no avisa de lo que se escribe, y `Autocomplete` no enseña nada hasta que se escribe. Un panel con una rejilla enseña muchos más iconos de un vistazo. Se monta con `Popover`, `Input` y `ToggleButton`, sin tocar el paquete.

**D4. Los logos van como imágenes y con su color.** Importar su módulo entero lo metería en cada página que usa alguno, 754 kB sin comprimir. Lo vio `check:weight`. Un logo no toma el color del texto como un icono. En los componentes que tiñen el icono se ve igual que en una app, que es lo que se quiere probar.
