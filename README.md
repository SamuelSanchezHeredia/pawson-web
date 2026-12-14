# Pawson — Architecture & Design

Sitio web estático de práctica inspirado en la arquitectura minimalista de John Pawson. Presenta una selección de proyectos, referencias biográficas y visuales, y secciones de contacto.

> Proyecto educativo e independiente; no es el sitio oficial de John Pawson.

## Vista previa

El sitio se publica con GitHub Pages:

**https://samuelsanchezheredia.github.io/pawson-web/**

## Contenido

- Diseño adaptable a pantallas móviles y de escritorio.
- Navegación con menú móvil.
- Secciones de presentación, trayectoria, proyectos, libros y contacto.
- Galería de imágenes, vídeo e inserción de Google Maps.
- Contadores animados con JavaScript.

## Tecnologías

- HTML5
- CSS3
- JavaScript y jQuery 3.6.4

No requiere instalación de dependencias ni un proceso de compilación.

## Ejecutar localmente

Puedes abrir `index.html` directamente en el navegador. Para probarlo mediante un servidor local, desde la raíz del proyecto ejecuta:

```bash
python3 -m http.server 8000
```

Después visita <http://localhost:8000>.

## Publicación en GitHub Pages

El workflow de GitHub Actions de `.github/workflows/pages.yml` publica el sitio al hacer push a `main`. También se puede iniciar manualmente desde la pestaña **Actions**.

La primera vez, selecciona **Settings → Pages → Build and deployment → Source: GitHub Actions**. Después, cada push a `main` inicia la publicación automáticamente. Cuando el workflow termine correctamente, el sitio estará disponible en el enlace de arriba.

## Estructura

```text
.
├── index.html             # Página principal
├── styles.css             # Estilos y diseño adaptable
├── collapse.css           # Estilos del menú móvil
├── functions.js           # Interacciones y contadores
└── imagenes/              # Imágenes, iconos y vídeo
```

## Notas

- Google Maps y jQuery se cargan desde servicios externos y requieren conexión a Internet.
- Los formularios son solo visuales: no hay un servidor configurado para recibir mensajes o suscripciones.
- Los enlaces de redes sociales y compra de libros son elementos de muestra.
