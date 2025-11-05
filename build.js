const fs = require('fs');
const path = require('path');
const { minify } = require('terser');

// Configuración
const CONFIG = {
  sourceDir: '.',
  buildDir: 'dist',
  filesToCopy: [
    'favicon.ico',
    'sitemap.xml', 
    'robots.txt',
    'data/profile.json'
  ],
  assetsToCopy: [
    'assets/epson.png',
    'assets/facturando.jpg',
    'assets/lesstrafic.jpg',
    'assets/aws.png',
    'assets/lesstraffic.jpg'
  ],
  templates: [
    'index.html',
    'src/consola.html',
    'src/cv.html',
    'src/corpprofesional.html',
    'src/miniblancoele.html',
    'src/minidarktheme.html',
    'src/minclaro.html',
    'src/first.html'
  ]
};

// Función para crear directorios si no existen
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// Función para copiar archivos
function copyFile(src, dest) {
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
  console.log(`📁 Copiado: ${src} → ${dest}`);
}

// Función para minificar CSS profesionalmente
function minifyCSS(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
    .replace(/\s+/g, ' ') // Collapse whitespace
    .replace(/;\s*/g, ';') // Remove spaces after semicolons
    .replace(/:\s+/g, ':') // Remove spaces after colons
    .replace(/\s*{\s*/g, '{') // Remove spaces around braces
    .replace(/\s*}\s*/g, '}') 
    .replace(/,\s+/g, ',') // Remove spaces after commas
    .replace(/\s*!\s*important/g, '!important') // Fix important
    .trim();
}

// Función para convertir comentarios // a /* */
function convertComments(js) {
  console.log('      🔄 Convirtiendo comentarios // a /* */...');
  
  // Convertir comentarios de línea a comentarios de bloque
  let converted = js.replace(/^\s*\/\/\s*(.*)$/gm, (match, comment) => {
    return `/* ${comment.trim()} */`;
  });
  
  // Contar cuántos comentarios se convirtieron
  const originalMatches = js.match(/^\s*\/\/\s*(.*)$/gm) || [];
  const convertedMatches = converted.match(/\/\*.*\*\//g) || [];
  
  console.log(`      ✅ Convertidos: ${originalMatches.length} comentarios // a /* */`);
  
  return converted;
}

// Función para minificar JavaScript con Terser (PROFESIONAL)
async function minifyJS(js) {
  // Si el código es muy pequeño, no minificar
  if (js.length < 100) return js;
  
  try {
    console.log(`      Minificando ${js.length} caracteres...`);
    
    const result = await minify(js, {
      compress: {
        dead_code: true,
        drop_console: false,
        drop_debugger: true,
        keep_classnames: true,
        keep_fnames: true,
        sequences: true,
        conditionals: true,
        booleans: true,
        unused: true,
        if_return: true,
        join_vars: true
      },
      mangle: {
        keep_classnames: true,
        keep_fnames: true
      },
      format: {
        comments: false // Eliminar todos los comentarios
      }
    });
    
    if (result.code && result.code.length > 10) {
      console.log(`      ✅ Minificado: ${js.length} → ${result.code.length} caracteres`);
      return result.code;
    } else {
      throw new Error('Código minificado vacío o muy corto');
    }
  } catch (error) {
    console.log(`      ❌ Error en minificación: ${error.message}`);
    console.log(`      ⚠️  Usando código original sin comentarios`);
    // Fallback: eliminar comentarios manualmente
    return js.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
  }
}

// Función MEJORADA para extraer y minificar scripts inline
async function extractAndMinifyInlineScripts(html, templateName) {
  console.log(`   🔍 Buscando scripts inline en ${templateName}...`);
  
  // Regex MEJORADO para capturar scripts inline
  const scriptRegex = /<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/gi;
  let modifiedHtml = html;
  let scriptCount = 0;
  
  const scripts = [];
  let match;
  
  while ((match = scriptRegex.exec(html)) !== null) {
    const fullTag = match[0];
    const content = match[1].trim();
    
    // Solo procesar scripts inline (no externos)
    const isExternal = fullTag.includes('src=');
    const isEmpty = content.length === 0;
    const isCDN = fullTag.includes('cdn.jsdelivr.net') || fullTag.includes('fontawesome');
    
    if (!isExternal && !isEmpty && !isCDN) {
      scriptCount++;
      scripts.push({
        fullTag: fullTag,
        content: content,
        index: match.index
      });
      
      console.log(`      📝 Script ${scriptCount} encontrado: ${content.length} caracteres`);
    }
  }
  
  console.log(`      📊 Total scripts inline encontrados: ${scriptCount}`);
  
  // Procesar cada script encontrado (en orden inverso para evitar problemas con índices)
  for (let i = scripts.length - 1; i >= 0; i--) {
    const script = scripts[i];
    
    try {
      console.log(`      🔧 Procesando script ${i + 1}...`);
      
      // PASO CRÍTICO: Convertir comentarios // a /* */
      let processedCode = convertComments(script.content);
      
      // Minificar el código (esto eliminará todos los comentarios, incluyendo los /* */)
      const minified = await minifyJS(processedCode);
      
      if (minified && minified.length > 10) {
        const newScriptTag = `<script>${minified}</script>`;
        modifiedHtml = modifiedHtml.substring(0, script.index) + 
                      newScriptTag + 
                      modifiedHtml.substring(script.index + script.fullTag.length);
        
        console.log(`      ✅ Script ${i + 1} procesado exitosamente`);
      } else {
        console.log(`      ⚠️  Script ${i + 1} muy corto después de procesamiento, usando original sin comentarios`);
        // Usar código original pero sin comentarios
        const cleanCode = script.content.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
        const newScriptTag = `<script>${cleanCode}</script>`;
        modifiedHtml = modifiedHtml.substring(0, script.index) + 
                      newScriptTag + 
                      modifiedHtml.substring(script.index + script.fullTag.length);
      }
    } catch (error) {
      console.log(`      ❌ Error procesando script ${i + 1}: ${error.message}`);
      console.log(`      🧹 Usando script original sin comentarios`);
      // Fallback: eliminar comentarios del código original
      const cleanCode = script.content.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
      const newScriptTag = `<script>${cleanCode}</script>`;
      modifiedHtml = modifiedHtml.substring(0, script.index) + 
                    newScriptTag + 
                    modifiedHtml.substring(script.index + script.fullTag.length);
    }
  }
  
  return modifiedHtml;
}

// Función para procesar HTML
async function processHTML(html, templatePath) {
  const templateName = path.basename(templatePath);
  let processed = html;
  
  console.log(`   🎯 Procesando ${templateName}...`);
  
  // Remover .DS_Store comments si existen
  processed = processed.replace(/<!--.*?\.DS_Store.*?-->/g, '');
  
  // Determinar si es template principal o secundario
  const isMainTemplate = templatePath === 'index.html';
  
  // Optimizar rutas según el tipo de template
  if (isMainTemplate) {
    // Para index.html (está en raíz)
    processed = processed
      .replace(/css\/styleSelector\.css/g, 'css/styles.min.css')
      .replace(/js\/styleSelector\.js/g, 'js/scripts.min.js')
      .replace(/src\//g, 'templates/');
  } else {
    // Para templates en src/ (necesitan ../ para volver a raíz)
    processed = processed
      .replace(/\.\.\/css\/styleSelector\.css/g, '../css/styles.min.css')
      .replace(/\.\.\/js\/styleSelector\.js/g, '../js/scripts.min.js')
      .replace(/\.\.\/index\.html/g, '../index.html')
      .replace(/src\//g, 'templates/');
  }
  
  // Extraer y minificar scripts inline (¡CONVERSIÓN DE COMENTARIOS!)
  processed = await extractAndMinifyInlineScripts(processed, templateName);
  
  return processed;
}

// Función principal de build
async function build() {
  console.log('🚀 Iniciando build DEL PORTFOLIO PROFESIONAL...\n');
  console.log('🎯 OBJETIVO: Convertir comentarios // a /* */ y minificar todo\n');
  
  // Limpiar build anterior
  if (fs.existsSync(CONFIG.buildDir)) {
    fs.rmSync(CONFIG.buildDir, { recursive: true });
    console.log('🧹 Carpeta dist limpiada');
  }
  
  ensureDir(CONFIG.buildDir);
  
  // 1. Copiar archivos estáticos
  console.log('\n📁 COPIANDO ARCHIVOS ESTÁTICOS...');
  CONFIG.filesToCopy.forEach(file => {
    if (fs.existsSync(path.join(CONFIG.sourceDir, file))) {
      copyFile(
        path.join(CONFIG.sourceDir, file),
        path.join(CONFIG.buildDir, file)
      );
    }
  });
  
  // 2. Copiar assets
  console.log('\n🖼️ COPIANDO ASSETS...');
  ensureDir(path.join(CONFIG.buildDir, 'assets'));
  CONFIG.assetsToCopy.forEach(asset => {
    if (fs.existsSync(path.join(CONFIG.sourceDir, asset))) {
      copyFile(
        path.join(CONFIG.sourceDir, asset),
        path.join(CONFIG.buildDir, asset)
      );
    }
  });
  
  // 3. Procesar y minificar CSS
  console.log('\n🎨 PROCESANDO CSS...');
  ensureDir(path.join(CONFIG.buildDir, 'css'));
  
  const cssFiles = ['css/styleSelector.css', 'css/fontawesome.all.min.css'];
  let combinedCSS = '';
  
  cssFiles.forEach(cssFile => {
    const cssPath = path.join(CONFIG.sourceDir, cssFile);
    if (fs.existsSync(cssPath)) {
      const cssContent = fs.readFileSync(cssPath, 'utf8');
      combinedCSS += cssContent + '\n';
      console.log(`   ✅ Procesado: ${cssFile}`);
    }
  });
  
  const minifiedCSS = minifyCSS(combinedCSS);
  fs.writeFileSync(
    path.join(CONFIG.buildDir, 'css/styles.min.css'), 
    minifiedCSS
  );
  console.log(`   📦 CSS minificado: ${(minifiedCSS.length / 1024).toFixed(2)} KB`);
  
  // 4. Procesar JavaScript externo (solo styleSelector.js)
  console.log('\n⚡ PROCESANDO JAVASCRIPT EXTERNO...');
  ensureDir(path.join(CONFIG.buildDir, 'js'));
  
  const jsFiles = ['js/styleSelector.js'];
  let combinedJS = '';
  
  jsFiles.forEach(jsFile => {
    const jsPath = path.join(CONFIG.sourceDir, jsFile);
    if (fs.existsSync(jsPath)) {
      const jsContent = fs.readFileSync(jsPath, 'utf8');
      combinedJS += jsContent + '\n';
      console.log(`   ✅ Procesado: ${jsFile}`);
    }
  });
  
  if (combinedJS) {
    // Convertir comentarios en JS externo también
    console.log('   🔄 Convirtiendo comentarios en JavaScript externo...');
    const jsWithConvertedComments = convertComments(combinedJS);
    const minifiedJS = await minifyJS(jsWithConvertedComments);
    fs.writeFileSync(
      path.join(CONFIG.buildDir, 'js/scripts.min.js'), 
      minifiedJS
    );
    console.log(`   📦 JavaScript externo minificado: ${(minifiedJS.length / 1024).toFixed(2)} KB`);
  } else {
    console.log('   ℹ️  No hay JavaScript externo para minificar');
    fs.writeFileSync(path.join(CONFIG.buildDir, 'js/scripts.min.js'), '// No external JS');
  }
  
  // 5. PROCESAR PLANTILLAS HTML (¡CONVERSIÓN DE COMENTARIOS!)
  console.log('\n📄 PROCESANDO PLANTILLAS HTML...');
  console.log('   🎯 Esto incluye CONVERSIÓN de comentarios // a /* */ y minificación\n');
  
  ensureDir(path.join(CONFIG.buildDir, 'templates'));
  
  for (const template of CONFIG.templates) {
    const templatePath = path.join(CONFIG.sourceDir, template);
    if (fs.existsSync(templatePath)) {
      console.log(`🔧 PROCESANDO: ${template}`);
      const htmlContent = fs.readFileSync(templatePath, 'utf8');
      const processedHTML = await processHTML(htmlContent, template);
      
      let outputPath;
      if (template === 'index.html') {
        outputPath = path.join(CONFIG.buildDir, 'index.html');
      } else {
        const templateName = path.basename(template);
        outputPath = path.join(CONFIG.buildDir, 'templates', templateName);
      }
      
      fs.writeFileSync(outputPath, processedHTML);
      console.log(`   ✅ GUARDADO: ${path.relative(CONFIG.buildDir, outputPath)}\n`);
    }
  }
  
  // 6. Actualizar rutas en el selector de plantillas
  console.log('🔧 ACTUALIZANDO SELECTOR DE PLANTILLAS...');
  updateTemplateSelectors();
  
  // 7. Generar reporte final
  console.log('\n📊 GENERANDO REPORTE FINAL...');
  generateBuildReport();
  
  console.log('\n🎉 ¡BUILD COMPLETADO EXITOSAMENTE!');
  console.log('✅ Todos los comentarios // convertidos a /* */');
  console.log('✅ Todo el código JavaScript minificado');
  console.log('📂 Carpeta "dist" lista para producción');
  
  console.log('\n🔍 PARA VERIFICAR:');
  console.log('   - Ejecuta "npm run preview"');
  console.log('   - Revisa que los templates carguen los datos del JSON correctamente');
  console.log('   - Verifica que no hay comentarios // en el código fuente de las páginas');
}

// Función para actualizar selectores de plantillas
function updateTemplateSelectors() {
  const htmlFiles = [
    path.join(CONFIG.buildDir, 'index.html'),
    ...fs.readdirSync(path.join(CONFIG.buildDir, 'templates'))
      .map(file => path.join(CONFIG.buildDir, 'templates', file))
  ];
  
  htmlFiles.forEach(htmlFile => {
    if (fs.existsSync(htmlFile) && path.extname(htmlFile) === '.html') {
      let content = fs.readFileSync(htmlFile, 'utf8');
      
      // Actualizar rutas en data-template attributes
      content = content.replace(
        /data-template="([^"]*)"/g, 
        (match, templatePath) => {
          if (templatePath.startsWith('src/')) {
            return `data-template="${templatePath.replace('src/', 'templates/')}"`;
          }
          return match;
        }
      );
      
      fs.writeFileSync(htmlFile, content);
    }
  });
}

// Función para generar reporte de build
function generateBuildReport() {
  const buildDir = CONFIG.buildDir;
  let totalSize = 0;
  let fileCount = 0;
  
  function scanDirectory(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        scanDirectory(filePath);
      } else {
        totalSize += stat.size;
        fileCount++;
      }
    });
  }
  
  scanDirectory(buildDir);
  
  console.log(`   📈 Total archivos: ${fileCount}`);
  console.log(`   📦 Tamaño total: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
  
  // Verificar archivos clave
  const keyFiles = [
    'index.html',
    'templates/cv.html',
    'css/styles.min.css',
    'js/scripts.min.js',
    'data/profile.json'
  ];
  
  console.log('\n   🔍 VERIFICACIÓN DE ARCHIVOS CLAVE:');
  keyFiles.forEach(file => {
    const filePath = path.join(buildDir, file);
    if (fs.existsSync(filePath)) {
      const size = fs.statSync(filePath).size;
      console.log(`      ✅ ${file}: ${(size / 1024).toFixed(2)} KB`);
      
      // Verificar si hay comentarios // en los archivos HTML/JS
      if (file.endsWith('.html') || file.endsWith('.js')) {
        const content = fs.readFileSync(filePath, 'utf8');
        const hasLineComments = content.includes('//');
        if (hasLineComments) {
          console.log(`      ⚠️  ${file}: AÚN TIENE COMENTARIOS //`);
        } else {
          console.log(`      ✅ ${file}: SIN COMENTARIOS //`);
        }
      }
    } else {
      console.log(`      ❌ ${file}: NO ENCONTRADO`);
    }
  });
}

// Manejo de errores
process.on('unhandledRejection', (error) => {
  console.error('❌ ERROR NO MANEJADO:', error);
  process.exit(1);
});

// Ejecutar build
build().catch(error => {
  console.error('❌ ERROR DURANTE EL BUILD:', error);
  process.exit(1);
});