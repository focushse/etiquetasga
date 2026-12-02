# Generador de Etiquetas SGA/GHS — Focus HSE (v1.4.0)

Herramienta web oficial de **Focus HSE** para diseñar e imprimir etiquetas químicas SGA/GHS orientadas a operaciones industriales y gestión HSE en el Perú y LATAM.

- **Versión Web (GitHub Pages):** https://focushse.github.io/etiquetasga/
- **Marco normativo:** **Sistema Globalmente Armonizado (SGA/GHS — Libro Púrpura ONU)** y **DS 005-2026-MINAM** (Reglamento del D.L. 1570 — Ley de Gestión Integral de Sustancias Químicas).

> **Aviso técnico:** Esta herramienta facilita el diseño e impresión de etiquetas SGA/GHS. La clasificación definitiva, frases H/P, pictogramas y medidas de control deben validarse siempre contra la **Ficha de Datos de Seguridad (FDS) vigente** del fabricante o proveedor.

## Autor

**Nelson Adrián Arca Godoy**  
Ingeniero Químico — CIP 182479 (Piura)  
Técnico en Higiene y Seguridad — Mat. TEC 02973 (Neuquén)  
Focus HSE

---

## Distribuible Final (USB / Offline)

El archivo listo para entregar es:

```text
dist/ETIQUETAS_SGA_DISTRIBUIBLE_USB.zip
```

Contenido:

```text
DISTRIBUIBLE_USB/
  ABRIR_ETIQUETAS_SGA.html
  LEEME.txt
  README.md
```

`ABRIR_ETIQUETAS_SGA.html` es **100% autosuficiente**: contiene HTML, CSS, JavaScript, favicon, los 9 pictogramas oficiales ONU de alta resolución y los 8 íconos EPP embebidos en Base64. No requiere instalación, internet, base de datos ni ejecutables.

## Uso rápido

1. Descomprimir `ETIQUETAS_SGA_DISTRIBUIBLE_USB.zip`.
2. Abrir `ABRIR_ETIQUETAS_SGA.html` con doble clic (Chrome, Edge o navegador moderno).
3. Completar el formulario según la FDS vigente o cargar una plantilla JSON.
4. Revisar el **Validador SGA** y el indicador de ajuste de texto encima de la vista previa.
5. Elegir hoja (**A4** o **A3**): por defecto imprime 1 etiqueta completa ocupando toda la hoja; si requiere medidas exactas por volumen de envase, active **Usar tamaño normativo según capacidad del envase (DS 005-2026-MINAM)**.
6. Hacer clic en **Imprimir / PDF**, seleccionar escala **100% (Tamaño real)** y desactivar **Encabezados y pies de página** en el diálogo del navegador.

---

## Funcionalidades principales (v1.4.0)

- **Código QR 100% offline hacia la FDS digital (`qr-gen.js`):** generador estándar ISO/IEC 18004 en JavaScript puro que inserta un QR vectorial escaneable en la etiqueta sin depender de internet ni servicios externos.
- **Orientación Vertical / Horizontal (Apaisada):** permite diseñar e imprimir etiquetas horizontales pensadas para tambores de 200 L, bidones y cilindros, ajustando automáticamente medidas físicas y mosaicos en A4/A3.
- **Exportación directa a PNG 300 DPI:** genera una imagen PNG de alta resolución lista para imprenta en vinilo adhesivo resistente a químicos.
- **Asistente inteligente de Frases H y Frases P oficiales (Libro Púrpura ONU):** buscador por código o palabra clave (48 Frases H + 34 Frases P) + botón **Auto-aplicar SGA** que calcula automáticamente la palabra de advertencia y los pictogramas respetando las reglas de precedencia (Cap. 1.4.10.5.3).
- **Biblioteca Industrial (18 sustancias frecuentes)** con buscador por nombre/ONU/CAS y filtros por categoría (*Ácidos y Álcalis*, *Desinfectantes y Oxidantes*, *Combustibles y Solventes*, *Gases y Lubricantes*).
- **Gestor local "Mis Etiquetas Guardadas":** guarda, busca, recarga y elimina las etiquetas propias de tu planta directamente en el navegador (`localStorage`), complementando la exportación/importación JSON.
- **Llenado automático de hoja + Control exacto de copias:** calcula dinámicamente cuántas columnas × filas caben en A4 o A3 según el tamaño real de la etiqueta, o permite imprimir exactamente `N` copias para no desperdiciar papel autoadhesivo.
- **Barra superior** con *Normativa* (tabla rápida DS 005-2026-MINAM / SGA), *Tutorial*, *Biblioteca*, *Guardar aquí*, *Abrir JSON*, *Logo empresa*, *Acerca de* e *Imprimir / PDF*.
- **Vista previa fija (*sticky*) en tiempo real** que acompaña al formulario mientras se editan los datos.
- **Lógica inteligente ONU y CAS:**
  - *No clasificado para transporte*: deshabilita el campo ONU y muestra `No clasificado para transporte - ver Sección 14 FDS`.
  - *Mezcla química*: deshabilita el campo CAS y muestra `Mezcla química - ver Sección 3 FDS`.
- **Validador Normativo SGA en tiempo real:** revisa coherencia de palabra de advertencia (`PELIGRO` / `ATENCIÓN` / `NO APLICA`), reglas de precedencia de pictogramas (Cap. 1.4.10.5.3 SGA) y campos obligatorios según tamaño de envase.
- **Detector de desborde + Auto-ajuste de texto:** reduce progresivamente el tamaño de fuente cuando hay muchas frases H/P y alerta si aún excede el espacio físico imprimible.
- **Pictogramas oficiales ONU de alta resolución** (`500×501` a `721×721 px`, >350 DPI reales de impresión) embebidos en Base64.
- **Rombo NFPA 704 opcional** (puede ocultarse si la planta trabaja solo bajo SGA) con sugerencias rápidas de riesgo especial (`COR`, `OX`, `W`, `SA`, `ALK`, `ACID`, `RAD`).
- **EPP recomendado** con iconografía industrial en SVG vectorial.
- **Logo de empresa** configurable (PNG/JPG/SVG/WebP ≤ 500 KB), guardado en Base64 dentro de la plantilla JSON.
- **Modos de color:** *Industrial oscuro* y *Tinta reducida* (ideal para impresoras láser de planta).
- **Guías de corte punteadas** opcionales para impresión en mosaico.
- **Marca de autoría** opcional antes de imprimir.
- **Importación y exportación de plantillas JSON** con selector persistente de carpeta (File System Access API) y respaldo por descarga estándar.

---

## Hojas de impresión y escala unificada de envases (DS 005-2026-MINAM)

### Modo por defecto (Hoja completa)
- **Hojas disponibles:** `A4 (Estándar)` y `A3 (Grande)`.
- Al abrir la aplicación, queda seleccionada **A4** imprimiendo **1 etiqueta completa ocupando toda la hoja** (ideal para tambores grandes, racks, estanterías o rotulación general).

### Modo normativo por capacidad del envase (`DS 005-2026-MINAM`)
Al activar la casilla **Usar tamaño normativo según capacidad del envase**, se habilita una escala continua única de 8 rangos con dimensiones físicas exactas en `mm` y mosaico automático:

| Bloque | Capacidad del envase | Dimensión física exacta | Contenido SGA incluido | Mosaico A4 | Mosaico A3 |
| :--- | :--- | :---: | :--- | :---: | :---: |
| **Estándar** | `> 500 L` (IBC / tanques) | `148 × 210 mm` | Etiqueta completa SGA (H + P + Proveedor + Emergencia + NFPA/EPP) | 1 (vertical) | 2 (horizontal) |
| **Estándar** | `50 – 500 L` (tambores 200 L) | `105 × 148 mm` | Etiqueta completa SGA (H + P + Proveedor + Emergencia + NFPA/EPP) | 2 (horizontal) | 4 (vertical) |
| **Estándar** | `3 – 50 L` (bidones / baldes) | `74 × 105 mm` | Etiqueta completa SGA compacta (H + P + Proveedor + Emergencia) | 4 (vertical) | 9 (vertical) |
| **Estándar** | `250 ml – 3 L` (galoneras / botellas) | `52 × 74 mm` | Etiqueta completa SGA ultracompacta (H + P + Proveedor + Emergencia) | 9 (vertical) | 25 (vertical) |
| **Pequeño (< 250 ml)** | `125 – 250 ml` | `52 × 74 mm` | ID + Pictogramas + Palabra + Frases H + *"Leer la etiqueta completa exterior"* | 9 (vertical) | 25 (vertical) |
| **Pequeño (< 250 ml)** | `10 – 125 ml` | `46 × 65 mm` | ID + Pictogramas + Palabra + Peligros para la salud + aviso exterior | 12 (vertical) | 25 (vertical) |
| **Pequeño (< 250 ml)** | `5 – 10 ml` (vial) | `40 × 52 mm` | ID + Pictogramas + *"Leer la etiqueta completa exterior"* | 16 (vertical) | 36 (vertical) |
| **Pequeño (< 250 ml)** | `≤ 5 ml` (ampolla / microvial) | `38 × 28 mm` | Identificador del producto + *"Leer la etiqueta completa exterior"* | 24 (vertical) | 48 (vertical) |

---

## Plantillas JSON

El botón **Guardar Plantilla** exporta un archivo `.json` con toda la configuración actual (`schema: "etiquetas-sga-template"`, `version: "1.2.0"`), incluyendo logo en Base64, estado de ONU/CAS, visibilidad de NFPA, auto-ajuste, guías de corte y tamaño normativo. Es 100% retrocompatible con plantillas `1.1.0`.

```json
{
  "schema": "etiquetas-sga-template",
  "version": "1.2.0",
  "paperSize": "a4",
  "useNormativeSize": false,
  "labelSize": "full",
  "colorMode": "industrial",
  "showNfpa": true,
  "autoFitText": true,
  "showCutGuides": true,
  "showAuthorSignature": true,
  "productName": "Ácido clorhídrico 15%",
  "productType": "Aditivo químico industrial",
  "unNumber": "UN 1789",
  "casNumber": "7647-01-0",
  "unNotClassifiedForTransport": false,
  "casIsMixture": false,
  "internalCode": "QHSE-CEM-001",
  "signalWord": "PELIGRO",
  "hazardStatements": "H290: Puede ser corrosivo para los metales.\nH314: Provoca quemaduras graves en la piel y lesiones oculares graves.\nH335: Puede irritar las vías respiratorias.",
  "precautionaryStatements": "P260: No respirar nieblas, vapores o aerosoles.\nP280: Usar guantes, ropa de protección, protección ocular y facial.",
  "supplierData": "Proveedor Industrial Perú S.A.C.\nAv. Industrial 123, Lima, Perú\nRUC 20XXXXXXXXX",
  "emergencyPhone": "+51 999 000 000",
  "operationalNotes": "",
  "nfpaHealth": "3",
  "nfpaFire": "0",
  "nfpaReactivity": "1",
  "nfpaSpecial": "COR",
  "companyLogoData": "",
  "pictograms": ["corrosion", "irritante"],
  "ppe": ["Guantes", "Goggles", "Careta", "Respirador", "Delantal"]
}
```

---

## Estructura editable y compilación automática del distribuible USB

```text
etiquetasga/
  index.html
  style.css
  app.js
  README.md
  assets/
    app-icon.svg
    epp/
    pictogramas/
  tools/
    build_usb.py
  dist/
    DISTRIBUIBLE_USB/
      ABRIR_ETIQUETAS_SGA.html
      LEEME.txt
      README.md
    ETIQUETAS_SGA_DISTRIBUIBLE_USB.zip
```

Tras realizar cualquier cambio en `index.html`, `style.css`, `app.js` o `assets/`, regenerar el paquete USB autosuficiente ejecutando:

```powershell
python tools/build_usb.py
```

## Nota técnica

Los pictogramas y elementos visuales incluidos son activos locales del proyecto. Para uso corporativo o regulatorio final, deben validarse contra la Ficha de Datos de Seguridad (FDS) vigente y los lineamientos internos HSE de la organización.
