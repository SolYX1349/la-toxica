# 🍸 Arquitectura Web Estática - La Tóxica

Esta es la estructura de arquitectura modular recomendada para la aplicación web estática de **La Tóxica**. La arquitectura está diseñada únicamente con **HTML5, CSS3 Vanilla y JavaScript (ES6+)**, sin frameworks externos ni dependencias de backend, priorizando rendimiento, mantenibilidad y una experiencia **Mobile-First 100% Responsiva y Fluida** de alto impacto.

---

## 📜 Menú Digital de Lectura Ultra Fácil & Alto Contraste

Se priorizó la **experiencia de lectura del cliente** para consultar precios e ingredientes en segundos sin fatiga visual:
- **Puntos Guía de Lectura Visual (`.menu-item-dots`)**: Conectan el nombre de cada bebida/platillo con su precio mediante una línea punteada sutil, permitiendo un rastreo visual inmediato.
- **Precios en Dorado Cálido Legible (`#ffaa00`)**: Resaltado alto en contraste que no causa cansancio o fatiga ocular en ambientes nocturnos.
- **Buscador Instantáneo en Tiempo Real (`#menu-search-input`)**: Permite escribir el nombre de cualquier producto (ej. *"Cantarito"*, *"Azulito"*, *"Alitas"*, *"Nachos"*) y filtrar los resultados al instante.
- **Pestañas Táctiles Deslizables (`.menu-tabs-wrapper`)**: Permiten deslizar horizontalmente con el pulgar (*touch scroll*) entre todas las categorías de la carta.
- **Slogan Oficial**: *"BIEN FRÍAS SABEN MEJOR"*.

---

## 📊 Catálogo Oficial Cargado (`js/data/menu.json`)

1. 🟢 **Chelas y Micheladas**:
   - *Bebidas*: Agua Mineral ($40), Botella de Agua ($20), Refresco ($40), Refresco Mezclador ($40), Refresco Familiar ($80), Cerveza Corona 355ml ($45), Cerveza Victoria 355ml ($45).
   - *Micheladas*: Michelada Clásica ($90), Venenosa ($100), Chelaboos ($100), Michelada de Mango ($100).
2. 🟧 **Con Tequila**:
   - Cantarito ($100), Paloma Tradicional ($100), Paloma Sandía ($120), Paloma Mango ($120), Charro Negro ($100), Tequila Sunrise ($100).
3. 🟣 **Con Vodka**:
   - Azulito ($100), Rojito ($100), Tinto de Verano ($120), Ultraviolete ($100), Tropical ($100).
4. 🌿 **Mojitos**: Mojito Tradicional ($120), Mojito Frutos Rojos ($120), Mojito Mango ($120).
5. 🍹 **Coctelería Especial**: Piña Colada ($120), Blue Hawaiian ($120), Malibu Sunrise ($120), Blue Gin ($120), Tom Collins ($120), Medias de Seda ($120), John Collins ($120).
6. 🚫 **Sin Alcohol**: Limonada ($50), Piña Colada Sin Alcohol ($80).
7. 🍔 **Snaks & Comida**: Alitas Picositas ($80 - $200), Alitas BBQ ($80 - $200), Hot-Dog ($60), Hamburguesa ($80), Nachos ($80), Papas a la Francesa ($50).

---

## 🖼️ Fondo de Pantalla Oficial del Bar (`assets/images/background_bar.png`)

- **Imagen de Fondo Principal**: Se configuró la imagen oficial del bar **`assets/images/background_bar.png`** como fondo del Hero Portal y capa de atmósfera de la web, combinada con degradados oscuros para una legibilidad superior de los textos.

---

## 🎨 Paleta de Colores Oficial ("La Tóxica Neón & Liquid Glass")

La aplicación utiliza una paleta cromática cibernética neón de alto contraste y sofisticación nocturna:

| Tono / Nombre | Código Hex | Variable CSS | Aplicación en la Interfaz |
| :--- | :---: | :---: | :--- |
| 🌸 **Hot Pink Neón** | `#F2055C` | `--color-pink-neon` | Badges flotantes, estados hover y acentos de atención |
| 🌺 **Magenta Vibrante** | `#F205CB` | `--color-magenta-neon` | Títulos del Navbar, texto activo y resplandor neón principal |
| 🟣 **Púrpura Magenta Rich** | `#A6038B` | `--color-magenta-deep` | Degradados de botones primarios y fondos de tarjetas Bento |
| 🍆 **Ciruela Oscuro** | `#59024B` | `--color-plum-dark` | Sombras profundas y fondos de contraste de vidrio líquido |
| ⚡ **Rosa Eléctrico** | `#FF005F` | `--color-electric-rose` | Botones CTA ("Contacto / Reservas"), precios e insignias |
| 🔮 **Violeta Eléctrico** | `#55038C` | `--color-purple-deep` | Badges de experiencia VIP, filtros activos y overlays |
| 🌌 **Azul Ciber Suave** | `#6089F0` | `--color-blue-soft` | Degradados de texto secundario y toques cibernéticos |

---

## 🏷️ Identidad de Marca: **La Tóxica**

- Se ha configurado la denominación oficial del proyecto como **La Tóxica** en todos los componentes de la interfaz.
- Las letras del portal hero en `index.html` muestran de forma limpia **LA TÓXICA**.

---

## 📁 Estructura de Directorios

```text
la-toxica/
├── README.md                   # Documentación de la arquitectura del proyecto
├── index.html                  # Vista principal de inicio con fondo background_bar.png y Zoom Portal
├── menu.html                   # Vista de la carta digital de alta legibilidad con buscador y pestañas
├── assets/                     # Archivos estáticos y multimedia
│   ├── fonts/                  # Fuentes tipográficas locales (.woff2)
│   ├── icons/                  # Iconos vectoriales y logo de la marca (la toxica icon.png)
│   └── images/                 # Fotografías (background_bar.png y imagen clicable ubicacion.png)
├── css/                        # Estilos modulares en Vanilla CSS
│   ├── base/                   # Reglas globales, variables y reset
│   │   ├── reset.css           # Normalización responsiva entre navegadores
│   │   └── variables.css       # Tokens de diseño (Colores sobrios, negro mate, Liquid Glass)
│   ├── components/             # Estilos de componentes visuales reutilizables
│   │   ├── navbar.css          # Navegación flotante 100% ancho (izquierda a derecha) y drawer móvil
│   │   ├── hero.css            # Hero banner responsivo con clamp() y assets/images/background_bar.png
│   │   ├── menu-card.css       # Formato de lectura de alta legibilidad con puntos guía y precios dorado cálido
│   │   ├── location.css        # Estilos de ubicación limpia sin fondos ni cajas grises
│   │   ├── modal.css           # Ventanas modales (promociones, confirmación de edad)
│   │   ├── gallery.css         # Galería de fotos e instalaciones
│   │   └── footer.css          # Pie de página adaptativo en estilo Liquid Glass
│   ├── pages/                  # Estilos específicos para secciones o subpáginas
│   └── main.css                # Archivo principal de CSS (importa todos los módulos)
└── js/                         # Lógica JavaScript en Vanilla JS (ES6+)
    │   ├── menu.json           # JSON oficial con catálogo completo de Coctelería, Comida y Botellas
    │   └── menu.js             # Módulo cargador asíncrono desde menu.json
    ├── modules/                # Módulos de funciones específicas
    │   ├── menu-filter.js      # Renderizador dinámico con puntos guía y buscador en tiempo real
    │   ├── navigation.js       # Control del menú hamburguesa y gestos de navegación móvil
    │   ├── canvas-animation.js # Renderizado de partículas de neón en HTML5 Canvas
    │   ├── hero-scroll.js      # Transición 3D Zoom Portal optimizada por requestAnimationFrame
    │   ├── modal.js            # Control de modales y lightbox para imágenes
    │   └── age-gate.js         # Verificación de mayoría de edad (+18)
    └── app.js                  # Script principal que inicializa todos los módulos
```

---

## 🏛️ Explicación de la Arquitectura & Componentes

### 1. Vistas HTML y Menú Digital (`index.html` y `menu.html`)
- **`index.html`**: Mantenido intacto.
- **`menu.html`**: Rediseñado para lectura ultra fácil con puntos guía punteados, precios dorados cálidos sin brillo agresivo, buscador instantáneo y navegación por pestañas táctiles.
