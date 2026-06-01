# Aprender Sin Fronteras — Sitio Web Accesible

Maqueta de sitio web del modelo de negocio social **Aprender Sin Fronteras**, que lleva educación a niñas y niños de comunidades rurales en México. Desarrollado para la **Actividad 2** del curso *Diseñar para Compartir* (UVM), aplicando la metodología **POUR (WCAG 2.1)** para garantizar accesibilidad universal.

---

## 🌐 Demo

Una vez desplegado en GitHub Pages, el sitio estará disponible en:
`https://<tu-usuario>.github.io/<nombre-del-repositorio>/`

---

## 📁 Estructura del proyecto

```
sitio-educacion-rural/
├── index.html              → Página de inicio
├── programa.html           → Sobre el programa y modelo híbrido
├── como-funciona.html      → Los 6 canales educativos
├── impacto.html            → Plan de escalabilidad e ingresos
├── apoya.html              → Formas de colaborar
├── contacto.html           → Formulario accesible
├── accesibilidad.html      → Declaración POUR
├── css/
│   └── styles.css          → Sistema de diseño completo
├── js/
│   └── main.js             → Panel de accesibilidad + interacciones
└── README.md
```

Todo es **HTML, CSS y JavaScript puro** — sin frameworks ni dependencias de build. Funciona como sitio estático en cualquier servidor.

---

## 🚀 Cómo desplegar en GitHub Pages (paso a paso)

### 1. Crear un repositorio en GitHub
1. Inicia sesión en [github.com](https://github.com)
2. Haz clic en el botón **"+"** (arriba a la derecha) → **"New repository"**
3. Nombra el repositorio, por ejemplo: `aprender-sin-fronteras`
4. Marca **"Public"** (GitHub Pages gratis requiere repos públicos)
5. **No** marques "Add a README" (ya tienes uno)
6. Haz clic en **"Create repository"**

### 2. Subir los archivos

**Opción A — Desde la interfaz web (más fácil):**
1. En tu nuevo repositorio, haz clic en **"uploading an existing file"**
2. Arrastra **todo el contenido** de la carpeta `sitio-educacion-rural/` (los archivos HTML, las carpetas `css/` y `js/`, y el README)
3. Escribe un mensaje como "Primera versión del sitio"
4. Haz clic en **"Commit changes"**

**Opción B — Desde la terminal (Git):**
```bash
cd sitio-educacion-rural
git init
git add .
git commit -m "Primera versión del sitio"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/aprender-sin-fronteras.git
git push -u origin main
```

### 3. Activar GitHub Pages
1. En tu repositorio, ve a **Settings** (pestaña arriba)
2. En el menú lateral izquierdo, haz clic en **Pages**
3. En **"Source"**, selecciona la rama **`main`** y la carpeta **`/ (root)`**
4. Haz clic en **Save**
5. Espera 1-2 minutos. GitHub mostrará un mensaje verde con tu URL pública

### 4. ¡Listo!
Tu sitio estará en línea en: `https://<tu-usuario>.github.io/aprender-sin-fronteras/`

> **Nota:** Si haces cambios después, simplemente sube los archivos modificados y GitHub Pages se actualizará automáticamente en unos minutos.

---

## ♿ Implementación de la metodología POUR

El sitio implementa los cuatro principios de WCAG 2.1:

### 1. **Perceptible** — La información debe percibirse
- Contraste de color verificado **AAA** (≥ 7:1) en todo el texto
- Texto alternativo descriptivo en todas las imágenes e ilustraciones SVG
- Tipografía **Atkinson Hyperlegible** (diseñada específicamente para personas con baja visión)
- Texto redimensionable hasta **140%** sin romper el diseño
- Modo de **alto contraste** y **escala de grises**
- Información que no depende únicamente del color (íconos + texto)

### 2. **Operable** — La interfaz debe poderse usar
- Navegación completa por **teclado** (Tab, Shift+Tab, Enter, Escape)
- **Enlaces para saltar** al contenido principal, navegación y formulario
- Indicadores de **foco visibles** (outline amarillo de 3px)
- Áreas táctiles mínimas de **44×44 px** (estándar para movilidad reducida)
- Sin parpadeos ni contenido que se mueva automáticamente sin control
- Respeta `prefers-reduced-motion` del sistema operativo
- Opción manual para **detener animaciones**

### 3. **Comprensible** — La información y el funcionamiento deben entenderse
- Idioma declarado: `lang="es"`
- Navegación **consistente** en todas las páginas
- Lenguaje claro y sencillo, evitando tecnicismos innecesarios
- Etiquetas explícitas en todos los campos de formulario
- Mensajes de ayuda contextual y errores específicos con `aria-live`
- Breadcrumbs (migas de pan) en secciones internas
- Página activa marcada con `aria-current="page"`

### 4. **Robusto** — Debe funcionar con tecnologías diversas
- HTML5 **semántico** (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`)
- Atributos **ARIA** correctos (`aria-label`, `aria-expanded`, `aria-live`, `role`)
- Estructura jerárquica de encabezados (h1 → h2 → h3)
- Diseño **responsive** (móvil, tablet, escritorio)
- Gran parte del sitio funciona **sin JavaScript** (solo el panel de accesibilidad lo requiere)
- Compatible con lectores de pantalla (NVDA, JAWS, VoiceOver, TalkBack)

---

## 🎛️ Panel de accesibilidad

En la esquina superior derecha de cada página hay un botón ♿ que abre un panel con:

- **Tamaño de texto:** Normal / Grande / Muy grande
- **Alto contraste**
- **Escala de grises**
- **Subrayar enlaces**
- **Espaciado amplio** (mejora la lectura para dislexia)
- **Detener animaciones**
- **Restablecer** todas las preferencias

Las preferencias se guardan en `localStorage` y persisten entre visitas.

---

## 🧪 Cómo probar la accesibilidad

1. **Navegación por teclado:** Presiona `Tab` repetidamente desde el inicio de la página. Deberías ver un indicador de foco amarillo en cada elemento interactivo.
2. **Skip links:** Al cargar la página, presiona `Tab` una vez para ver el enlace "Saltar al contenido principal".
3. **Panel de accesibilidad:** Haz clic en ♿ y prueba cada opción.
4. **Lector de pantalla:** Si usas Windows, activa Narrador (`Win + Ctrl + Enter`). En Mac, VoiceOver (`Cmd + F5`).
5. **Validador automático:** Usa [WAVE](https://wave.webaim.org/) o las DevTools de Chrome (Lighthouse → Accessibility).

---

## 📚 Sobre el proyecto

**Aprender Sin Fronteras** es un modelo de negocio social híbrido (Actividad 1) que combina:
- 📱 Tabletas educativas offline
- 🏫 Centros comunitarios de aprendizaje
- 📻 Radio educativa
- 📦 Kits de materiales físicos
- 🚐 Maestros itinerantes
- 💬 WhatsApp/SMS educativo

Sus fuentes de ingresos son diversificadas: gobiernos, empresas (RSE), fundaciones, donaciones y licenciamiento de contenidos.

---

## 👤 Autoría

Proyecto académico — Universidad del Valle de México (UVM)
Curso: *Diseñar para Compartir*
Actividad 2: Maqueta web con metodología POUR

---

## 📄 Licencia

Material educativo de uso académico.
