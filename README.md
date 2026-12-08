# Micropigmentación en Manizales — Natalia Pinzón

Landing page estática para presentar los servicios de micropigmentación de Natalia Pinzón en Manizales, Caldas. No tiene backend. Google Analytics 4 aún no está instalado; consulta la sección [Analítica](#analítica).

## Ejecutar localmente

Desde la raíz del proyecto:

```powershell
python -m http.server 8000 --directory docs
```

Abre `http://localhost:8000`.

El sitio está organizado para publicarse desde `docs/` en GitHub Pages. El dominio configurado en `docs/CNAME` es `natapinzon.com`.

---

## 🎯 Características

### SEO local
- **H1 principal**: "Micropigmentación en Manizales por Natalia Pinzón"
- **Title**: Incluye keyword local + años de experiencia
- **Meta description**: Con ubicación y servicios
- **Meta geo tags**: Para búsquedas locales (Manizales)
- **JSON-LD Schema**: LocalBusiness
- **Sitemap.xml**: URLs mapeadas
- **robots.txt**: Instrucciones rastreo

### Diseño y contenido
- Diseño adaptable a escritorio y móvil.
- Galería de referencias con enlaces individuales para abrir cada imagen completa.
- Carrusel con avance automático cada 5 segundos y controles manuales.
- Video MP4 local para mostrar cómo llegar al local.
- Mapa OpenStreetMap con coordenadas editables en la configuración.
- Enlaces de WhatsApp generados desde `docs/config.json`.

### Analítica
- Google Analytics 4 no está conectado actualmente.
- Analytics estima la ciudad de cada visitante; no asigna la ubicación del negocio a las visitas.

---

## 📁 Estructura

```
docs/
  index.html            # Página publicada
  config.json           # WhatsApp, contacto, ubicación y pie de página
  css/style.css         # CSS compilado que usa la página publicada
  js/app.js             # Menú, configuración, mapa y carrusel
  images/               # Portafolio e imágenes de referencia
  video/                # Video local del recorrido al local
  CNAME                 # Dominio personalizado
  sitemap.xml           # Sitemap del sitio publicado
  robots.txt            # Instrucciones para rastreadores
css/style.css           # Fuente de estilos; compilar hacia docs/css/style.css
```

---

## ⚙️ Configuración

Edita `docs/config.json` para cambiar WhatsApp, contacto, ubicación del mapa y el texto del pie de página. Las coordenadas actuales del marcador son latitud `5.068146` y longitud `-75.516901`; el zoom válido es un entero entre 1 y 19.

```json
{
  "whatsapp": {
    "number": "+573137300964",
    "message": "Hola Natalia, quisiera información sobre los servicios de micropigmentación en Manizales"
  },
  "contact": {
    "phone": "+57 3137300964",
    "instagram": "https://www.instagram.com/natymicropigmentadora/"
  },
  "location": {
    "latitude": 5.068146,
    "longitude": -75.516901,
    "zoom": 19
  },
  "footer": "© 2026 Natalia Pinzón - Micropigmentación Manizales"
}
```

---

## 🔍 Contenido SEO y datos dinámicos

El título, la descripción, los servicios, la biografía y la ubicación principal están escritos en `docs/index.html` para que formen parte del HTML de la página. Los datos que cambian con frecuencia —WhatsApp, teléfono, Instagram, coordenadas y pie de página— se leen desde `docs/config.json` mediante `docs/js/app.js`.

---

## 📊 Palabras Clave Objetivo

### Primarias
- "Micropigmentación en Manizales"
- "Natalia Pinzón"
- "Especialista en micropigmentación"

### Secundarias
- "Microblading Manizales"
- "Cejas, ojos, labios"
- "Manizales, Colombia"

---

## 🌐 Publicación y servicios de Google

### Google Search Console
1. Añade y verifica `https://natapinzon.com/` en [Google Search Console](https://search.google.com/search-console/).
2. Envía el sitemap: `https://natapinzon.com/sitemap.xml`.
3. La indexación y sus tiempos dependen de Google; no se pueden garantizar posiciones ni plazos.

### Google Business Profile
Administra el perfil desde [Google Business Profile](https://business.google.com/) y mantén la dirección y el área de servicio consistentes con Manizales, Caldas.

### Analítica

Google Analytics 4 no está instalado en el código actual. Para conectarlo se necesita el ID de medición de la propiedad, con formato `G-XXXXXXXXXX`, y añadir la etiqueta correspondiente a `docs/index.html`.

Analytics estima la ciudad de cada visita mediante la conexión del visitante; no usa la ubicación del negocio para asignar la ciudad. Para consultar las visitas atribuidas a Manizales, en GA4 abre **Explorar → Formato libre**, añade la dimensión **Ciudad** y aplica un filtro donde **Ciudad coincide exactamente con Manizales**. Ese filtro limita el informe; no convierte visitas de otras ciudades en visitas de Manizales ni elimina esos datos.

No agregues un ID de ejemplo como si fuera real. Verifica la etiqueta en el sitio publicado antes de considerar la instalación terminada.

---

## 📱 Características Principales

### 1. Hero Section
- Título optimizado para SEO local
- Descripción con 15 años de experiencia
- CTA directo a WhatsApp

### 2. Servicios
- Micropigmentación de labios
- Delineado de ojos
- Micropigmentación de cejas
- Con técnicas específicas

### 3. Galería (Portfolio)
- Carrusel Swiper con avance automático cada 5 segundos y controles manuales.
- Opciones minimalistas para abrir imágenes de cuidados y referencias en tamaño completo.
- Carga diferida en las imágenes configuradas con `loading="lazy"`.

### 4. Sobre Mí
- Bio completa de Natalia
- 15 años de experiencia
- Técnicas y bioseguridad

### 5. Contacto
- Ubicación: Manizales, Caldas, Colombia.
- Video local `docs/video/Video_negocio.mp4`.
- Mapa OpenStreetMap con coordenadas editables en `docs/config.json`.
- WhatsApp, teléfono e Instagram.

### 6. Botón FAB WhatsApp
- Fijo en esquina derecha
- Contacto directo

---

## 🛠️ Tecnologías

- **HTML5**: Semántica correcta
- **Tailwind CSS**: Utilidades responsive; CSS compilado en `docs/css/style.css`
- **Swiper JS**: Carrusel portfolio
- **JavaScript**: `docs/js/app.js` para comportamiento dinámico
- **JSON**: `docs/config.json` para datos del sitio
- **OpenStreetMap**: Mapa del local
- **MP4**: Video local para llegar al establecimiento

---

## 📚 Documentación

El código principal y la configuración de publicación están en `docs/`. Actualiza este README cuando cambien las rutas, servicios externos o pasos de despliegue.

---

## 🧪 Validación antes de publicar

1. Sirve `docs/` localmente y revisa la página en escritorio y móvil.
2. Comprueba que carguen `docs/config.json`, las imágenes y el video.
3. Revisa que el marcador del mapa esté en las coordenadas deseadas.
4. Si actualizaste estilos en `css/style.css`, vuelve a generar el CSS publicado:

```powershell
npx --yes tailwindcss@3.4.17 -i .\css\style.css -o .\docs\css\style.css --content .\docs\index.html --minify
```

5. Si cambiaste metadatos estructurados, valídalos en [Schema Markup Validator](https://validator.schema.org/).


## 📞 Contacto

**Especialista**: Natalia Pinzón  
**Ubicación**: Manizales, Caldas, Colombia
**WhatsApp**: +57 3137300964  
**Instagram**: @nataliapinzon  

---

## 📄 Licencia

Proyecto personalizado para Natalia Pinzón - 2026

---
