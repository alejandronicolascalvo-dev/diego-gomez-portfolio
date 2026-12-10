# Diego Gómez — Portfolio de piloto de Enduro y tester

Web-portfolio para presentar a un piloto de Enduro MTB y tester de la revista BIKE ante una marca china de componentes de bicicleta.

**Web online:** https://alejandronicolascalvo-dev.github.io/diego-gomez-portfolio/

## Características

- **Bilingüe (EN / ES)** con JavaScript nativo: detecta el idioma del navegador, admite `?lang=es` en la URL y recuerda la elección en `localStorage`.
- **Contenido separado de la lógica:** carreras, viajes y pruebas están en `js/data.js`. Se añade una entrada nueva sin tocar el HTML.
- **Navegación híbrida:** la portada es una sola página (one-page) y cada carrera, viaje o prueba abre una vista de detalle a pantalla completa:
  - **Router propio por hash** (`#/race/ojen`, `#/launch/scott-gambler`…). Cada detalle tiene su propia URL para compartirlo, y funciona en GitHub Pages sin configurar el servidor.
  - **Transiciones con la View Transitions API**, con animación alternativa en los navegadores que no la soportan.
  - Integración con el historial: el botón "atrás" del navegador funciona y se recupera la posición de scroll.
  - Navegación anterior/siguiente y atajos de teclado (Esc, ← →).
  - Gestión del foco para accesibilidad: al abrir va al título y al volver regresa a la tarjeta.
  - **Vídeo con "lite embed":** el iframe de YouTube (dominio sin cookies) solo se carga al pulsar.
- **Mobile-first y responsive**, con un menú hamburguesa accesible (`aria-expanded`).
- **Filtro de pruebas** por categoría (eMTB / MTB / urbana).
- **PDF tipo dossier generado desde la misma web** con `@media print`: un solo código fuente para la web y el PDF.
- **Pensada para abrirse desde China:** sin Google Fonts ni CDNs externos, con fuentes del sistema. Si las miniaturas de YouTube no cargan, se ocultan sin romper el diseño.
- **Accesibilidad:** HTML semántico, enlace "saltar al contenido", foco visible y respeto de `prefers-reduced-motion`.
- **Seguridad:** todo el texto se escapa antes de insertarlo con `innerHTML`.
- **Secciones:** sobre mí, carreras con foto, viajes internacionales con cabecera fotográfica, portadas de la revista BIKE, pruebas de bicicletas y misión, visión y valores con la temporada 2027.
- Sin frameworks ni dependencias: HTML, CSS y JavaScript.

## Estructura

```
index.html        Estructura y textos fijos (atributos data-i18n)
css/styles.css    Estilos, responsive y versión de impresión
js/i18n.js        Diccionario de textos de interfaz por idioma
js/data.js        Contenido: carreras, viajes y pruebas
js/main.js        Idioma, renderizado, filtros, navegación y animaciones
img/              Fotos, portadas de BIKE y logo
```

## Ejecutar en local

```bash
python3 -m http.server 8080
```

Después abre http://localhost:8080

## Autor

Diseño y desarrollo: **Alejandro** — 2º DAW · [LinkedIn](https://www.linkedin.com/in/alejandronicolascalvo-dev/) · [GitHub](https://github.com/alejandronicolascalvo-dev)

## Créditos

Las fotografías pertenecen a sus autores (entre ellos kasiab.studio y Santiago Pixel) y las portadas a la revista BIKE (Sportlife.es). Se muestran solo como parte de este portfolio.
