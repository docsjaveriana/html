# Dashboard de Procesos

Interfaz estática que replica el panel mostrado en la referencia visual. Incluye HTML, CSS y JavaScript puro para renderizar KPIs, tabla interactiva con filtros y paginación, y un `Dockerfile` para servir el sitio con Apache HTTP Server.

## Prerrequisitos

- **Opcional (solo si usarás Docker):**
  - [Docker Desktop](https://www.docker.com/products/docker-desktop/) o motor Docker 24.x+
- **Sin Docker:** cualquier servidor estático (Live Server, `python3 -m http.server`, Apache/Nginx, etc.) o simplemente abre el archivo `index.html` en tu navegador.

## Estructura rápida

```
html-sencillo/
├── index.html                # Página principal
├── css/styles.css            # Estilos del dashboard
├── js/script.js              # Datos mock y lógica de filtros
└── Dockerfile                # Imagen mínima con Apache 2.4
```

> Nota: si mueves los archivos de `css/` o `js/`, recuerda ajustar las rutas en `index.html`.

## Ejecutar localmente (sin Docker)

1. Clona o copia este directorio.
2. Desde la carpeta `html-sencillo`, levanta un servidor estático. Ejemplos:
   - `python3 -m http.server 8000`
   - `npx serve .`
3. Abre <http://localhost:8000/index.html> (ajusta el puerto según el comando usado).

## Construir y correr con Docker

1. Desde `html-sencillo`, construye la imagen:
   ```bash
   docker build -t sitio-estatico-apache:1.0 .
   ```
2. Inicia un contenedor mapeando el puerto 80 de Apache al 8080 local (puedes cambiarlo):
   ```bash
   docker run --rm -p 8080:80 sitio-estatico-apache:1.0
   ```
3. Navega a <http://localhost:8080> para ver el dashboard.

## Personalización

- Cambia los datos mock en `js/script.js` para reflejar tus métricas reales.
- Ajusta colores o tipografías en `css/styles.css`.
- Si deseas varios entornos, crea nuevos targets en el `Dockerfile` o agrega un `docker-compose.yml`.

¡Listo! Con estos pasos deberías poder ejecutar y modificar el panel rápidamente, tanto localmente como dentro de un contenedor Apache ligero.
