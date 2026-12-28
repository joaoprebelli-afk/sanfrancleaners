// Renders every route to static HTML so search engines and link previews get real content,
// then the client bundle hydrates it. Runs after `vite build` and the SSR build.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, PRERENDER_PATHS, SITEMAP_PATHS } = await import(pathToFileURL(path.join(root, "dist-server", "entry-server.js")).href);

for (const url of PRERENDER_PATHS) {
  const { html, head } = render(url);
  const page = template.replace("<!--app-head-->", head).replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const file = url === "/" ? "index.html" : `${url.slice(1)}.html`;
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
  fs.writeFileSync(path.join(dist, file), page);
  console.log(`prerendered ${url} -> ${file} (${Math.round(page.length / 1024)} KB)`);
}

const SITE = "https://sanfran-cleaners.com";
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${SITEMAP_PATHS.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`,
);
console.log(`sitemap.xml: ${SITEMAP_PATHS.length} pages`);
fs.rmSync(path.join(root, "dist-server"), { recursive: true, force: true });
