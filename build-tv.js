// Gera index.html compatível com navegadores de TV antigos a partir de src/index.html
const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');
const postcss = require('postcss');
const customProps = require('postcss-custom-properties');

const repo = process.argv[2];
const src = fs.readFileSync(path.join(repo, 'src/index.html'), 'utf8');

// clamp(a, b, c) -> declaração anterior só com o valor do meio (vw/vh), que TVs antigas entendem
function splitArgs(s) {
  const out = []; let depth = 0, cur = '';
  for (const ch of s) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  out.push(cur.trim());
  return out;
}
function semClamp(v) {
  let i;
  while ((i = v.indexOf('clamp(')) !== -1) {
    let d = 0, j = i + 5;
    for (; j < v.length; j++) { if (v[j] === '(') d++; if (v[j] === ')') { d--; if (d === 0) break; } }
    const args = splitArgs(v.slice(i + 6, j));
    v = v.slice(0, i) + (args[1] || args[0]) + v.slice(j + 1);
  }
  return v;
}
const legado = () => ({
  postcssPlugin: 'legado-tv',
  Declaration(decl) {
    if (decl.__feito) return;
    if (decl.value.includes('clamp(')) {
      const fb = decl.clone({ value: semClamp(decl.value) }); fb.__feito = true; decl.__feito = true;
      decl.before(fb);
    }
    if (decl.prop === 'inset' && !decl.__feito) {
      decl.__feito = true;
      const p = decl.value.split(/\s+/);
      const [t, r = t, b = t, l = r] = p;
      [['top', t], ['right', r], ['bottom', b], ['left', l]].forEach(([prop, value]) => { const n = decl.clone({ prop, value }); n.__feito = true; decl.before(n); });
    }
  }
});
legado.postcss = true;

(async () => {
  let html = src;
  // CSS
  const styles = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)];
  for (const m of styles) {
    const r = await postcss([customProps({ preserve: true }), legado()]).process(m[1], { from: undefined });
    html = html.replace(m[0], '<style>' + r.css + '</style>');
  }
  // JS
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  for (const m of scripts) {
    const r = babel.transformSync(m[1], {
      babelrc: false, configFile: false, sourceType: 'script', compact: false,
      presets: [[require.resolve('@babel/preset-env'), { targets: { chrome: '38', safari: '9' }, modules: false }]]
    });
    html = html.replace(m[0], () => '<script>' + r.code + '</script>');
  }
  // polyfills no início do <head>
  const nm = path.join(process.env.NM_DIR || __dirname, 'node_modules');
  const poly = [
    fs.readFileSync(path.join(nm, 'core-js-bundle/minified.js'), 'utf8'),
    fs.readFileSync(path.join(nm, 'regenerator-runtime/runtime.js'), 'utf8'),
    fs.readFileSync(path.join(nm, 'whatwg-fetch/dist/fetch.umd.js'), 'utf8')
  ].join('\n;\n');
  html = html.replace('<head>', () => '<head>\n<script>' + poly + '</script>');
  html = '<!-- Gerado por build.js a partir de src/index.html — edite o src. -->\n' + html.replace(/^<!DOCTYPE html>\s*/i, '');
  html = '<!DOCTYPE html>\n' + html;
  fs.writeFileSync(path.join(repo, 'index.html'), html);
  console.log('index.html gerado:', (html.length / 1024).toFixed(0) + ' KB');
})();
