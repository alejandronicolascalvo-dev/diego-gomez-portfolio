# Diego Gómez — Portfolio de piloto de Enduro y tester

Web-portfolio bilingüe para **Diego Gómez**, piloto de Enduro MTB y tester de la revista BIKE, pensada para presentarle a marcas de componentes de bicicleta.

**🔗 Web online:** https://alejandronicolascalvo-dev.github.io/diego-gomez-portfolio/
**🇬🇧 Versión en inglés:** https://alejandronicolascalvo-dev.github.io/diego-gomez-portfolio/?lang=en

![Portada de la web](docs/screenshots/portada.jpg)

HTML, CSS y JavaScript **sin frameworks ni dependencias**. Proyecto real para un cliente, desarrollado durante 2º de DAW.

---

## Capturas

### Vista de detalle de un viaje
Cada carrera, viaje o prueba abre una vista a pantalla completa con su propia URL (`#/launch/rockshox-new-zealand`).

![Detalle del viaje a Nueva Zelanda](docs/screenshots/viaje.jpg)

### Vista de detalle de una prueba
El vídeo de YouTube solo se carga al pulsar ("lite embed"). Al lado aparece la portada de BIKE.

![Detalle de la prueba de la Amflow PR Carbon Pro](docs/screenshots/prueba.jpg)

### Móvil
Diseño mobile-first con menú hamburguesa accesible.

![Tres vistas en móvil](docs/screenshots/movil.jpg)

### Dossier en PDF
El botón "Descargar PDF" genera un dossier de 9 páginas desde la misma web con `@media print`, sin duplicar contenido.

![Páginas del dossier en PDF](docs/screenshots/dossier-pdf.jpg)

---

## Características

- **Bilingüe (ES / EN)** con JavaScript nativo: detecta el idioma del navegador, admite `?lang=es` en la URL y recuerda la elección en `localStorage`.
- **Contenido separado de la lógica:** carreras, viajes y pruebas están en `js/data.js`. Se añade una entrada nueva sin tocar el HTML.
- **Navegación híbrida:** la portada es una sola página y cada elemento abre una vista de detalle:
  - **Router propio por hash** (`#/race/ojen`, `#/launch/scott-gambler`…). Cada detalle se puede compartir y funciona en GitHub Pages sin configurar el servidor.
  - **Transiciones con la View Transitions API**, con alternativa para navegadores sin soporte.
  - Botón "atrás" del navegador, recuperación del scroll, navegación anterior/siguiente y atajos de teclado (Esc, ← →).
  - Gestión del foco para accesibilidad.
- **Mobile-first y responsive.**
- **Filtro de pruebas** por categoría (eMTB / MTB / urbana).
- **PDF tipo dossier** generado con `@media print`: un solo código para la web y el PDF.
- **Pensada para abrirse desde China:** sin Google Fonts ni CDNs externos.
- **Accesibilidad:** HTML semántico, enlace "saltar al contenido", foco visible y `prefers-reduced-motion`.
- **Seguridad:** todo el texto se escapa antes de insertarlo con `innerHTML`.

## Qué he aprendido

- A diseñar un **router en JavaScript** con el hash de la URL y a integrarlo con el historial del navegador.
- A usar la **View Transitions API** y a dar una alternativa cuando no está disponible (mejora progresiva).
- A **internacionalizar** una web sin librerías, separando los textos de la lógica.
- A generar un **documento imprimible** con CSS (`@media print`, saltos de página, imágenes que se cargan antes de imprimir).
- A trabajar con un **cliente real**: recoger su contenido, proponer la estructura, iterar con sus cambios y proteger sus datos personales en un repositorio público.
- A **publicar con GitHub Pages** y optimizar imágenes para que la web cargue rápido.

## Estructura

```
index.html        Estructura y textos fijos (atributos data-i18n)
css/styles.css    Estilos, responsive y versión de impresión
js/i18n.js        Diccionario de textos de interfaz por idioma
js/data.js        Contenido: carreras, viajes y pruebas
js/main.js        Idioma, renderizado, filtros, navegación y animaciones
img/              Fotos, portadas de BIKE y logo
docs/screenshots/ Capturas de este README
```

## Ejecutar en local

```bash
python3 -m http.server 8080
```

Después abre http://localhost:8080

## Autor

Diseño y desarrollo: **Alejandro Nicolás Calvo** — 2º DAW · [Portfolio](https://alejandronicolascalvo-dev.github.io/Portfolio/) · [LinkedIn](https://www.linkedin.com/in/alejandronicolascalvo-dev/) · [GitHub](https://github.com/alejandronicolascalvo-dev)

## Créditos

Las fotografías pertenecen a sus autores (entre ellos kasiab.studio y Santiago Pixel) y las portadas a la revista BIKE (Sportlife.es). Se muestran solo como parte de este portfolio.
