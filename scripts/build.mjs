import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const output = resolve(process.argv[2] || 'dist');
const origin = 'https://jac-universe-web.vercel.app';
const sections = {
  home: ['Hoja de vida', 'Conoce la trayectoria, formación y experiencia de Jorge Andrés Casas Acero en IA, innovación y transformación digital.'],
  services: ['Servicios de consultoría y formación', 'Explora los servicios de consultoría, diseño académico, formación, conferencias y mentoría de Jorge Andrés Casas Acero.'],
  courses: ['Masterclass disponibles', 'Consulta las masterclass de inteligencia artificial, transformación digital, liderazgo y comunicación para personas y organizaciones.']
};

mkdirSync(output, { recursive: true });
for (const entry of ['index.html', '404.html', 'editorial.css', 'liquid-glass.css', 'assets', 'icons', 'blog', 'resources', 'manifest.json', 'og-image.png']) {
  cpSync(entry, resolve(output, entry), { recursive: true });
}

const homepage = readFileSync('index.html', 'utf8');
const paths = ['/'];
for (const [id, [heading, description]] of Object.entries(sections)) {
  const path = homepage.match(new RegExp(`id="pg-${id}" data-path="(/[^"]+)"`))?.[1];
  if (!path) throw new Error(`Falta la ruta pública de ${id}`);
  const title = `${heading} · JAC Universe`;
  const url = origin + path;
  const page = homepage
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]+/, `$1${url}`)
    .replace(/(<meta (?:property|name)="(?:og|twitter):url"\s+content=")[^"]+/g, `$1${url}`)
    .replace(/(<meta (?:property|name)="(?:og|twitter):title"\s+content=")[^"]+/g, `$1${title}`)
    .replace(/(<meta (?:property|name)="(?:(?:og|twitter):)?description"\s+content=")[^"]+/g, `$1${description}`);
  writeFileSync(resolve(output, `.${path}.html`), page);
  paths.push(path);
}
for (const article of readdirSync('blog').filter(name => name.endsWith('.html')).sort()) {
  paths.push(`/blog/${article.slice(0, -5)}`);
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}
</urlset>
`;
writeFileSync(resolve(output, 'sitemap.xml'), sitemap);
