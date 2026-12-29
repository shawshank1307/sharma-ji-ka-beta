import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');

const MODULE_ORDER = [
  'src/data/gameData.js',
  'src/art/weddingArt.js',
  'src/audio/sfx.js',
  'src/engine/gameLogic.js',
  'src/main.js',
];

function resolveModuleId(fromModuleId, specifier) {
  const fromDir = path.posix.dirname(fromModuleId);
  return path.posix.normalize(path.posix.join(fromDir, specifier));
}

function transformModule(moduleId, source) {
  const exported = [];

  let code = source.replace(
    /import\s*\{([\s\S]*?)\}\s*from\s*['"]([^'"]+)['"];?/g,
    (_match, specifiers, relSpec) => {
      const targetId = resolveModuleId(moduleId, relSpec);
      const destructure = specifiers.replace(/\b([A-Za-z0-9_$]+)\s+as\s+([A-Za-z0-9_$]+)\b/g, '$1: $2');
      return `const {${destructure}} = __require(${JSON.stringify(targetId)});`;
    }
  );

  code = code.replace(
    /^export\s+(const|let|var|function)\s+([A-Za-z0-9_$]+)/gm,
    (_match, kind, ident) => {
      exported.push(ident);
      return `${kind} ${ident}`;
    }
  );

  return `  ${JSON.stringify(moduleId)}: function(__require) {\n${code}\n    return { ${exported.join(', ')} };\n  }`;
}

function buildBundle() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'src/styles.css'), 'utf8');

  const moduleFactories = MODULE_ORDER.map((modId) => {
    const src = fs.readFileSync(path.join(ROOT, modId), 'utf8');
    return transformModule(modId, src);
  });

  const bundledScript = `(function () {
  var __factories = {
${moduleFactories.join(',\n')}
  };
  var __cache = {};
  function __require(id) {
    if (__cache[id]) return __cache[id];
    var factory = __factories[id];
    if (!factory) throw new Error('Missing bundled module: ' + id);
    var mod = factory(__require);
    __cache[id] = mod;
    return mod;
  }
  __require('src/main.js');
})();`;

  // Verify bundled JS syntax with Node VM parser
  new vm.Script(bundledScript, { filename: 'dist-bundle.js' });

  const safeCss = css.replace(/<\/style>/gi, '<\\/style>');
  const safeJs = bundledScript.replace(/<\/script>/gi, '<\\/script>');

  const cssReplaced = html.replace(
    /<link\s+rel=["']stylesheet["']\s+href=["']src\/styles\.css["']\s*\/?>/,
    () => `<style>\n${safeCss}\n  </style>`
  );
  if (cssReplaced === html) {
    throw new Error('Could not find stylesheet link tag in index.html');
  }

  fs.mkdirSync(DIST_DIR, { recursive: true });
  const jsOutPath = path.join(DIST_DIR, 'game.bundle.js');
  fs.writeFileSync(jsOutPath, bundledScript, 'utf8');

  const finalHtml = cssReplaced.replace(
    /<script\s+defer\s+src=["']dist\/game\.bundle\.js["']\s*><\/script>/,
    () => `<script>\n${safeJs}\n  </script>`
  );
  if (finalHtml === cssReplaced) {
    throw new Error('Could not find dist/game.bundle.js script tag in index.html');
  }

  const outPath = path.join(DIST_DIR, 'index.html');
  fs.writeFileSync(outPath, finalHtml, 'utf8');

  const sizeKb = (Buffer.byteLength(finalHtml, 'utf8') / 1024).toFixed(1);
  console.log(`Built self-contained bundle: ${path.relative(ROOT, outPath)} (${sizeKb} KB)`);
}

buildBundle();
