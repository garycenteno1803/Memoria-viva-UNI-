# Proyecto Innovador

Este es un sitio estático educativo sobre Carlos Fonseca Amador.

## Estructura del proyecto

```
proyectoinnovador.html/
├── index.html            # Página principal
├── README.md             # Documentación
├── assets/
│   ├── css/
│   │   └── styles.css    # Estilos globales
│   ├── js/
│   │   └── script.js     # Lógica de interacción y navegación
│   └── img/              # Imágenes del proyecto
│       ├── carlos.jpeg
│       ├── linea de tiempo 1.jpeg
│       └── ...
└── .vscode/              # Configuración de VS Code (ignorado)
```

## Uso

Solo abre `index.html` en el navegador. No se necesita servidor.

Para un entorno de desarrollo con recarga automática, puede instalar dependencias de Node y ejecutar los scripts:
```bash
npm install
npm run dev    # usa live-server
```

### Características
- Diseño moderno con modo oscuro/claro.
- Navegación interna: los paneles laterales muestran contenido en el área central.
- Sección "Línea del tiempo" con patrón iterador para navegar entre eventos.
- Lightbox para imágenes.
- Pestañas accesibles con teclado.
- Estructura limpia y modular.

## Posibles mejoras
- Mover a un generador de sitios estáticos o framework si se requiere escalabilidad.
- Agregar tests o preprocesadores (Sass, bundler) si existe más lógica.
