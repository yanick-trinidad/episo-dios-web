# Episo-Dios en el tiempo — Sitio Web

Proyecto estático en **HTML5, CSS3 y JavaScript** listo para editar en **Visual Studio Code**, subir a **GitHub** y publicar en **Vercel** con dominio gratuito (`.vercel.app`).

## Estructura de carpetas

- `index.html` — Estructura principal (Título, Sinopsis, Elenco, Funciones y Sede).
- `css/styles.css` — Variables de color, tipografía y estilos de tarjetas.
- `js/script.js` — Datos del elenco (`castData`), calendario (`scheduleData`), filtros, pestañas y modales.
- `assets/hero.jpg` — Imagen principal del escenario.

## Despliegue rápido (GitHub + Vercel)

1. Abre esta carpeta en **Visual Studio Code** y edita los textos entre corchetes `[...]` (sinopsis, resto del elenco, horarios y costos).
2. Inicializa el repositorio y súbelo a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Sitio inicial Episo-Dios en el tiempo"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/episo-dios-web.git
   git push -u origin main
   ```
3. Entra a [Vercel](https://vercel.com/), haz clic en **Add New Project**, importa tu repositorio de GitHub y presiona **Deploy** (no requiere configuración de build).
