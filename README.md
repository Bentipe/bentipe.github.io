# Portfolio Personal - Miguel Nicolas Rodriguez

Portfolio personal moderno con sistema de blog integrado. Construido con HTML, CSS (Tailwind), y JavaScript vanilla.

## 🚀 Características

- ✨ Diseño moderno y responsive
- 📄 Página de CV completa y descargable (PDF)
- 📝 Sistema de blog con soporte completo de Markdown
- 🎨 Estilo gradiente púrpura elegante
- 📱 Compatible con dispositivos móviles
- 🌙 Navegación fluida y animaciones suaves
- 💼 Integración con redes sociales

## 📁 Estructura del Proyecto

```
bentipe.github.io/
├── index.html          # Página principal (home)
├── cv.html            # Página de CV
├── blog.html          # Lista de posts del blog
├── post.html          # Plantilla para mostrar posts individuales
├── posts/             # Carpeta con archivos markdown de blog posts
│   └── ejemplo-post.md
├── js/                # JavaScript
│   └── blog.js        # Lógica del blog
├── css/               # CSS personalizado (opcional)
├── images/            # Imágenes del sitio
└── README.md          # Este archivo
```

## 📝 Cómo Agregar un Post al Blog

### 1. Crear el archivo Markdown

Crea un nuevo archivo `.md` en la carpeta `posts/`. Por ejemplo: `posts/mi-nuevo-post.md`

### 2. Agregar Frontmatter (Metadatos)

Al inicio del archivo, agrega los metadatos en formato YAML:

```yaml
---
title: "Título de tu Post"
date: "2024-11-13"
excerpt: "Una breve descripción que aparecerá en la lista de posts"
tags: ["data science", "python", "machine learning"]
---
```

### 3. Escribir el Contenido

Después de los metadatos, escribe tu contenido en Markdown:

```markdown
# Mi Título Principal

Este es un párrafo de ejemplo con **negrita** y *cursiva*.

## Subsección

- Lista item 1
- Lista item 2

\`\`\`python
def ejemplo():
    print("¡Hola desde Python!")
\`\`\`
```

### 4. Actualizar el Índice

Edita `js/blog.js` y agrega la información del post al array `blogPosts`:

```javascript
const blogPosts = [
    {
        slug: "mi-nuevo-post",  // Nombre del archivo sin .md
        title: "Título de tu Post",
        date: "2024-11-13",
        excerpt: "Una breve descripción",
        tags: ["data science", "python"]
    },
    // ... otros posts
];
```

## ✏️ Editar el CV

Abre `cv.html` y edita las secciones:

- **Perfil Profesional**: Línea ~139
- **Experiencia**: Línea ~152
- **Educación**: Línea ~180
- **Habilidades**: Línea ~210
- **Idiomas**: Línea ~245

## 🎨 Personalización

### Colores

Los colores principales están definidos en los estilos de cada página:

```css
.gradient-text {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

Para cambiar el esquema de colores, modifica estos valores hexadecimales.

### Fuente

Actualmente usa la fuente **Inter** de Google Fonts. Para cambiarla, modifica la línea:

```html
@import url('https://fonts.googleapis.com/css2?family=TuFuente:wght@...&display=swap');
```

## 🌐 Despliegue en GitHub Pages

1. **Configurar GitHub Pages**:
   - Ve a Settings > Pages en tu repositorio
   - Selecciona la rama que deseas publicar (normalmente `main`)
   - Selecciona la carpeta root `/`
   - Guarda los cambios

2. **Acceder al sitio**:
   - Tu sitio estará disponible en: `https://bentipe.github.io`

3. **Actualizaciones**:
   - Cada push a la rama configurada actualizará automáticamente el sitio

## 📦 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **Tailwind CSS**: Framework CSS via CDN
- **JavaScript Vanilla**: Funcionalidad del blog
- **Marked.js**: Parsing de Markdown
- **Highlight.js**: Sintaxis highlighting para código
- **Font Awesome**: Iconos

## 🔧 Desarrollo Local

Para probar el sitio localmente:

```bash
# Opción 1: Python
python -m http.server 8000

# Opción 2: Node.js
npx serve

# Opción 3: PHP
php -S localhost:8000
```

Luego abre `http://localhost:8000` en tu navegador.

## 📱 Secciones del Sitio

### Página Principal (index.html)
- Hero section con foto de perfil
- Sección "Sobre mí"
- Habilidades técnicas
- Información de contacto

### CV (cv.html)
- Encabezado con foto y contacto
- Perfil profesional
- Experiencia laboral
- Educación
- Habilidades técnicas
- Idiomas
- Función de descarga como PDF

### Blog (blog.html)
- Lista de todos los posts
- Tarjetas con preview de cada post
- Filtrado por tags (próximamente)

### Post Individual (post.html)
- Renderizado completo de Markdown
- Syntax highlighting para código
- Metadatos (fecha, tags, tiempo de lectura)
- Navegación de regreso al blog

## 🤝 Contribuir

Este es un proyecto personal, pero si encuentras algún error o tienes sugerencias:

1. Abre un issue en GitHub
2. Envía un pull request
3. Contacta directamente

## 📄 Licencia

© 2024 Miguel Nicolas Rodriguez. Todos los derechos reservados.

## 📧 Contacto

- **Email**: miguel@miguelnicolas.space
- **LinkedIn**: [miguel-nicolas-rodriguez](https://www.linkedin.com/in/miguel-nicolas-rodriguez/)
- **GitHub**: [@Bentipe](https://github.com/Bentipe)
- **Twitter**: [@miguel_mignic](https://twitter.com/miguel_mignic)
- **Kaytek**: [www.kaytek.es](https://www.kaytek.es/)

---

Hecho con ❤️ y café
