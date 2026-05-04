# Sabor Dos Terres - Sitio Web

Sitio web estático con soporte multidioma (español, inglés y catalán), diseñado para desplegarse gratis en Vercel.

## Estructura

- `index.html`: página principal (Home)
- `categorias.html`: categorías y productos
- `quienes-somos.html`: misión, visión y valores
- `contacto.html`: email, teléfono y dirección
- `css/styles.css`: diseño y paleta visual
- `js/i18n.js`: traducciones ES/EN/CA
- `js/main.js`: inicialización del idioma
- `Logo.jpg`: logo de la marca
- `vercel.json`: configuración para URLs limpias

## Ejecución local (opcional)

Puedes abrir `index.html` directamente en navegador o usar un servidor local:

```bash
npx serve .
```

## Deploy en Vercel (gratis)

1. Crear una cuenta en [Vercel](https://vercel.com/) (puedes usar GitHub).
2. Subir este proyecto a un repositorio de GitHub.
3. En Vercel, pulsar **Add New Project**.
4. Seleccionar el repositorio de este proyecto.
5. En configuración de build:
   - Framework Preset: `Other`
   - Build Command: (vacío)
   - Output Directory: (vacío)
6. Pulsar **Deploy**.
7. Al terminar, Vercel entregará una URL pública del sitio.

No se requieren variables de entorno ni instalación de dependencias para este proyecto.
