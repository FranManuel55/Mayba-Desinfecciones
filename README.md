# Mayba Desinfecciones - Landing Page

Landing page de alta conversión para Mayba Desinfecciones, construida con Astro 4+ y Tailwind CSS.

## Requisitos

- Node.js >= 22.12.0
- npm

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

El servidor local estará disponible en `http://localhost:4321`.

## Build

```bash
npm run build
```

Los archivos estáticos se generarán en `/dist`.

## Deploy

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

## Personalización

### Datos de contacto y config

Editar `src/data/siteConfig.ts`:
- `whatsapp.number`: Número de WhatsApp (formato internacional sin +)
- `email`: Email de contacto
- `instagram` / `facebook`: Links a redes sociales
- `servicios`: Lista de servicios ofrecidos
- `beneficios`: Cards de beneficios
- `procesos`: Pasos del proceso de trabajo
- `faq`: Preguntas frecuentes
- `reseñas`: Reseñas de clientes (genéricas)

### Mensajes de WhatsApp

Los mensajes pre-llenados se generan en `src/data/siteConfig.ts` con la función `getWhatsAppUrl(mensaje)`. Los mensajes específicos por sección están definidos en cada componente:

- `Hero.astro`: Consulta general
- `Servicios.astro`: Asesoría sobre servicio
- `FAQ.astro`: Consulta post-lectura
- `CTA.astro`: Solicitud de presupuesto
- `Contacto.astro`: Primer contacto

Para cambiar el número, actualizar `siteConfig.whatsapp.number`.

### Placeholders a reemplazar

Buscar `<!-- PLACEHOLDER:` en el código para encontrar:

1. **Logo**: `Navbar.astro` y `Footer.astro` - Reemplazar con el logo real
2. **Imagen hero**: `Hero.astro` - Reemplazar con foto del servicio
3. **Imagen equipo**: `Nosotros.astro` - Foto del equipo
4. **Galería**: `Galeria.astro` - 8 fotos de trabajos realizados
5. **OG Image**: Crear `/public/og-image.jpg` (1200x630px)

### Paleta de colores

Definida en `src/styles/globals.css` como CSS custom properties:

| Variable | Color | Uso |
|----------|-------|-----|
| `--color-primary` | #FFFFFF | Fondos |
| `--color-secondary-turquoise` | #82D1DF | Acentos suaves |
| `--color-secondary-yellow` | #FFEF07 | Highlights |
| `--color-secondary-green` | #2E884F | CTAs secundarios |
| `--color-accent` | #19171A | Texto fuerte, CTAs principales |
| `--color-neutral` | #6B6B6B | Body text |

### Tipografías

- **Headings**: Outfit (variable)
- **Body**: Inter (variable)

Ambas cargadas desde Fontsource en el Layout principal.

### Analytics

Placeholders listos para:
- Google Analytics 4 (GTM)
- Meta Pixel
- Google Tag Manager

Buscar `<!-- PLACEHOLDER: GTM container -->` en `Layout.astro`.

## Estructura del proyecto

```
src/
├── components/
│   ├── sections/      # Secciones de la landing
│   ├── ui/           # Componentes reutilizables
│   ├── layout/       # Navbar, Footer, elementos persistentes
│   └── interactive/ # Componentes con hidratación (React)
├── data/
│   └── siteConfig.ts # Configuración centralizada
├── layouts/
│   └── Layout.astro  # Layout base con SEO
├── pages/
│   └── index.astro   # Página principal
└── styles/
    └── globals.css   # Estilos globales y Tailwind
```

## Tecnologías

- **Astro 4+** - Framework principal
- **Tailwind CSS** - Estilos vía Vite plugin
- **React** - Solo para componentes interactivos (FAQ accordion)
- **TypeScript** - Tipado estático
- **@astrojs/sitemap** - Sitemap automático