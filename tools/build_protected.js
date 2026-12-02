/**
 * Build Script: Protege y ofusca el Generador de Etiquetas SGA/GHS de Focus HSE
 * Genera:
 *   1) index.html (raíz) -> Versión web protegida para GitHub Pages (con GA4 + Clarity + JS ofuscado)
 *   2) dist/DISTRIBUIBLE_USB/ABRIR_ETIQUETAS_SGA.html -> Versión USB 100% offline (ofuscada, Base64, sin analítica externa)
 *   3) dist/ETIQUETAS_SGA_DISTRIBUIBLE_USB.zip -> Paquete comprimido listo para distribución USB
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");
const JavaScriptObfuscator = require("javascript-obfuscator");

const BASE_DIR = path.join(__dirname, "..");
const SRC_DIR = path.join(BASE_DIR, "src_dev");
const DIST_DIR = path.join(BASE_DIR, "dist");
const USB_DIR = path.join(DIST_DIR, "DISTRIBUIBLE_USB");

const OUT_WEB_HTML = path.join(BASE_DIR, "index.html");
const OUT_USB_HTML = path.join(USB_DIR, "ABRIR_ETIQUETAS_SGA.html");
const OUT_USB_ZIP = path.join(DIST_DIR, "ETIQUETAS_SGA_DISTRIBUIBLE_USB.zip");

const MIME_MAP = {
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp"
};

function fileToDataUri(relPath) {
  const absPath = path.join(BASE_DIR, ...relPath.split("/"));
  if (!fs.existsSync(absPath)) {
    throw new Error(`Asset no encontrado: ${absPath}`);
  }
  const ext = path.extname(absPath).toLowerCase();
  const mime = MIME_MAP[ext] || "application/octet-stream";
  const b64 = fs.readFileSync(absPath).toString("base64");
  return `data:${mime};base64,${b64}`;
}

function main() {
  console.log("🛡️  Iniciando compilación protegida y ofuscación — Generador de Etiquetas SGA/GHS (Focus HSE)...");

  const srcHtml = fs.readFileSync(path.join(SRC_DIR, "index.html"), "utf8");
  const srcCss = fs.readFileSync(path.join(SRC_DIR, "style.css"), "utf8");
  const srcQr = fs.readFileSync(path.join(SRC_DIR, "qr-gen.js"), "utf8");
  const srcData = fs.readFileSync(path.join(SRC_DIR, "sga-data.js"), "utf8");
  const srcApp = fs.readFileSync(path.join(SRC_DIR, "app.js"), "utf8");

  // 1. Protección anti-inspección inteligente:
  //    Permite clic derecho y copiar/pegar dentro de campos del formulario (para pegar desde FDS),
  //    y bloquea inspección en el resto de la interfaz + F12 / Ctrl+U / Ctrl+S / Ctrl+Shift+I/J/C.
  const smartAntiCopyGuard = `
(function() {
  function isEditableTarget(el) {
    return Boolean(el && el.closest && el.closest('input, textarea, select, [contenteditable="true"]'));
  }

  document.addEventListener('contextmenu', function(e) {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
    return false;
  }, { capture: true });

  document.addEventListener('keydown', function(e) {
    var k = (e.key || '').toLowerCase();
    if (
      e.key === 'F12' ||
      (e.ctrlKey && !e.shiftKey && (k === 'u' || k === 's')) ||
      (e.ctrlKey && e.shiftKey && (k === 'i' || k === 'j' || k === 'c'))
    ) {
      e.preventDefault();
      return false;
    }
  }, { capture: true });
})();
`;

  const wrappedApp = `(function() {\n${srcApp}\n})();`;
  const combinedJs = [smartAntiCopyGuard, srcQr, srcData, wrappedApp].join("\n;\n");
  console.log(`📄 JavaScript fuente combinado: ${(combinedJs.length / 1024).toFixed(1)} KB`);

  // Validar sintaxis antes de ofuscar
  new vm.Script(combinedJs);

  console.log("⚙️  Ofuscando lógica SGA, motor QR, biblioteca química y renderizador 300 DPI...");
  const obfuscatedJs = JavaScriptObfuscator.obfuscate(combinedJs, {
    compact: true,
    controlFlowFlattening: false,
    deadCodeInjection: false,
    debugProtection: false,
    disableConsoleOutput: true,
    identifierNamesGenerator: "hexadecimal",
    numbersToExpressions: true,
    renameGlobals: false,
    selfDefending: false,
    simplify: true,
    splitStrings: true,
    splitStringsChunkLength: 10,
    stringArray: true,
    stringArrayCallsTransform: true,
    stringArrayEncoding: ["base64"],
    stringArrayThreshold: 0.8,
    transformObjectKeys: true
  }).getObfuscatedCode();

  // Validar sintaxis del código ya ofuscado
  new vm.Script(obfuscatedJs);
  console.log(`🔒 JavaScript ofuscado validado: ${(obfuscatedJs.length / 1024).toFixed(1)} KB`);

  const legalHeader = `<!--
================================================================================
  GENERADOR DE ETIQUETAS SGA/GHS — FOCUS HSE
  Dirección Técnica: Nelson Adrián Arca Godoy (Ingeniero Químico - CIP 182479)
  COPYRIGHT © 2026 FOCUS HSE. TODOS LOS DERECHOS RESERVADOS.
  Queda estrictamente prohibida la copia, clonación, ingeniería inversa o
  redistribución comercial no autorizada del código fuente y algoritmos.
================================================================================
-->\n`;

  const scriptsBlockPattern = /\s*<script src="assets-inline\.js"><\/script>\s*<script src="qr-gen\.js"><\/script>\s*<script src="sga-data\.js"><\/script>\s*<script src="app\.js"><\/script>/;
  const cssLinkTag = '<link rel="stylesheet" href="style.css">';

  if (!srcHtml.includes(cssLinkTag)) {
    throw new Error("No se encontró <link rel=\"stylesheet\" href=\"style.css\"> en src_dev/index.html");
  }
  if (!scriptsBlockPattern.test(srcHtml)) {
    throw new Error("No se encontró el bloque de scripts esperado en src_dev/index.html");
  }

  // ==================== 1. PRODUCCIÓN WEB (GitHub Pages: index.html) ====================
  let webHtml = srcHtml
    .replace(cssLinkTag, `<style>\n${srcCss}\n  </style>`)
    .replace(scriptsBlockPattern, `\n  <script>\n${obfuscatedJs}\n  </script>`);

  webHtml = legalHeader + webHtml;
  fs.writeFileSync(OUT_WEB_HTML, webHtml, "utf8");
  console.log(`✅ Web protegida generada (GitHub Pages): ${OUT_WEB_HTML} (${(webHtml.length / 1024).toFixed(1)} KB)`);

  // ==================== 2. PAQUETE USB 100% OFFLINE (OFUSCADO + BASE64) ====================
  fs.mkdirSync(USB_DIR, { recursive: true });

  // Quitar bloque de analítica externa para 100% funcionamiento offline sin peticiones de red
  let usbHtml = srcHtml.replace(/\s*<!-- ANALYTICS_START -->[\s\S]*?<!-- ANALYTICS_END -->\s*/g, "\n");

  // Embeber assets referenciados en HTML (favicon + logo Focus HSE)
  const htmlAssets = [...new Set(usbHtml.match(/assets\/[a-zA-Z0-9_./-]+/g) || [])];
  for (const relAsset of htmlAssets) {
    const uri = fileToDataUri(relAsset);
    usbHtml = usbHtml.split(`"${relAsset}"`).join(`"${uri}"`);
  }

  // Construir mapa Base64 para todos los pictogramas SGA e íconos EPP usados en app.js
  const jsAssetMatches = [...new Set((srcApp.match(/"(assets\/[^"]+)"/g) || []).map((m) => m.slice(1, -1)))].sort();
  const assetUriMap = {};
  for (const relAsset of jsAssetMatches) {
    assetUriMap[relAsset] = fileToDataUri(relAsset);
  }

  const inlineAssetsScript = `window.SGA_INLINE_ASSETS=${JSON.stringify(assetUriMap)};`;
  usbHtml = usbHtml
    .replace(cssLinkTag, `<style>\n${srcCss}\n  </style>`)
    .replace(
      scriptsBlockPattern,
      `\n  <script>\n${inlineAssetsScript}\n  </script>\n  <script>\n${obfuscatedJs}\n  </script>`
    );

  // Verificar que no queden atributos HTML (href/src) apuntando a rutas relativas assets/
  const leftoverHtmlAssets = (usbHtml.match(/(?:src|href)=["']assets\/[a-zA-Z0-9_./-]+["']/g) || []);
  if (leftoverHtmlAssets.length > 0) {
    throw new Error(`Quedaron rutas relativas assets/ en el USB HTML: ${leftoverHtmlAssets.join(", ")}`);
  }

  usbHtml = legalHeader + usbHtml;
  fs.writeFileSync(OUT_USB_HTML, usbHtml, "utf8");
  console.log(`✅ USB offline protegido generado:       ${OUT_USB_HTML} (${(usbHtml.length / 1024).toFixed(1)} KB)`);

  // Copiar README.md al USB y empaquetar ZIP vía Python zipfile
  fs.copyFileSync(path.join(BASE_DIR, "README.md"), path.join(USB_DIR, "README.md"));
  execFileSync("python", [
    "-c",
    "import os, zipfile; " +
      `usb_dir = r'${USB_DIR}'; out_zip = r'${OUT_USB_ZIP}'; ` +
      "zf = zipfile.ZipFile(out_zip, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9); " +
      "[zf.write(os.path.join(usb_dir, f), os.path.join('DISTRIBUIBLE_USB', f)) for f in sorted(os.listdir(usb_dir)) if os.path.isfile(os.path.join(usb_dir, f))]; " +
      "zf.close()"
  ]);
  const zipKb = fs.statSync(OUT_USB_ZIP).size / 1024;
  console.log(`📦 Paquete ZIP USB generado:             ${OUT_USB_ZIP} (${zipKb.toFixed(1)} KB)`);
}

main();
