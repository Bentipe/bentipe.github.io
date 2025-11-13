---
title: "Bienvenido a mi Blog"
date: "2024-11-13"
excerpt: "Este es un post de ejemplo para demostrar cómo funciona el sistema de blog con markdown."
tags: ["bienvenida", "tutorial"]
---

# Bienvenido a mi Blog

¡Hola! Este es un post de ejemplo para demostrar cómo funciona el sistema de blog.

## Características

Este blog soporta **Markdown completo**, incluyendo:

- Listas ordenadas y desordenadas
- **Negrita** y *cursiva*
- Código inline como `python` y bloques de código
- Enlaces y mucho más

## Ejemplo de Código

Aquí hay un ejemplo de código Python:

```python
def saludar(nombre):
    """
    Función simple que saluda
    """
    return f"¡Hola, {nombre}!"

# Usar la función
mensaje = saludar("Mundo")
print(mensaje)
```

## Cómo Agregar Nuevos Posts

Para agregar un nuevo post:

1. Crea un archivo `.md` en la carpeta `posts/`
2. Agrega los metadatos (frontmatter) al inicio del archivo
3. Escribe tu contenido en markdown
4. Actualiza el archivo `js/blog.js` con la información del post

### Formato de Metadatos

```yaml
---
title: "Título de tu post"
date: "YYYY-MM-DD"
excerpt: "Una breve descripción"
tags: ["tag1", "tag2"]
---
```

## Estilo y Formato

Puedes usar todos los elementos de markdown:

> Este es un blockquote para destacar información importante

### Listas

**Lista de tareas:**
- [ ] Tarea pendiente
- [x] Tarea completada

**Lista numerada:**
1. Primer paso
2. Segundo paso
3. Tercer paso

### Tablas

| Característica | Soportado |
|---------------|-----------|
| Markdown      | ✅        |
| Sintaxis código| ✅        |
| Imágenes      | ✅        |
| Tablas        | ✅        |

## Enlaces

Puedes agregar [enlaces a sitios externos](https://www.kaytek.es/) o a otras páginas del sitio.

## Conclusión

¡Espero que disfrutes escribiendo en tu nuevo blog! Este sistema es simple pero poderoso, perfecto para compartir tus pensamientos e ideas.

---

*¿Tienes preguntas? [Contáctame](mailto:miguel@miguelnicolas.space)*
