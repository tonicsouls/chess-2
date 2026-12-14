import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(webRoot, '..');

function getStampArg() {
  const idx = process.argv.indexOf('--stamp');
  if (idx !== -1 && process.argv[idx + 1]) {
    return process.argv[idx + 1];
  }
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${mm}${dd}-${hh}${min}`;
}

async function main() {
  const stamp = getStampArg();
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const outDir = path.join(repoRoot, 'releases', `${yyyy}-${mm}-${dd}_main`);
  fs.mkdirSync(outDir, { recursive: true });

  const result = await esbuild.build({
    entryPoints: [path.join(webRoot, 'src', 'main.ts')],
    bundle: true,
    format: 'iife',
    minify: true,
    target: ['es2020'],
    define: {
      __STANDALONE_HTML__: 'true',
    },
    write: false,
    outdir: path.join(webRoot, 'standalone-tmp'),
  });

  let jsBundle = '';
  let cssBundle = '';
  for (const file of result.outputFiles) {
    if (file.path.endsWith('.js')) {
      jsBundle += file.text;
    } else if (file.path.endsWith('.css')) {
      cssBundle += file.text;
    }
  }

  if (!jsBundle) {
    throw new Error('Standalone build produced empty JavaScript bundle.');
  }

  let html = fs.readFileSync(path.join(webRoot, 'index.html'), 'utf8');
  html = html.replace(/<script\s+type="module"\s+src="\/src\/main\.ts"><\/script>\s*/i, '');
  html = html.replace('</head>', () => `    <style>\n${cssBundle}\n    </style>\n  </head>`);
  const safeJs = jsBundle.replace(/<\/script/gi, '<\\/script');
  html = html.replace('</body>', () => `    <script>\n${safeJs}\n    </script>\n  </body>`);

  const outFile = path.join(outDir, `CHESS_2_${stamp}_standalone.html`);
  fs.writeFileSync(outFile, html, 'utf8');
  const sizeKb = (fs.statSync(outFile).size / 1024).toFixed(1);
  console.log(`Built standalone HTML: ${outFile} (${sizeKb} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
