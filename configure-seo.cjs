// Uso: node tools/configure-seo.cjs https://usuario.github.io/repositorio/
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
let base;
try {
  base = new URL(process.argv[2]);
  if (base.protocol !== "https:" || base.search || base.hash) throw new Error();
} catch {
  console.error("Informe a URL HTTPS pública do site, sem parâmetros ou fragmentos.");
  process.exit(1);
}
const url = base.href.replace(/\/+$/, "") + "/";
const escape = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const indexPath = path.join(root, "index.html");
let html = fs.readFileSync(indexPath, "utf8");
html = html.replace(/\s*<!-- SEO_PUBLICO -->[\s\S]*?<!-- FIM_SEO_PUBLICO -->/g, "");
const tags = `\n  <!-- SEO_PUBLICO -->\n  <link rel="canonical" href="${escape(url)}">\n  <meta property="og:url" content="${escape(url)}">\n  <!-- FIM_SEO_PUBLICO -->`;
html = html.replace("</head>", tags + "\n</head>");
html = html.replace(/(<meta property="og:image" content=")[^"]*(">)/, "$1" + escape(url + "assets/davi.webp") + "$2");
fs.writeFileSync(indexPath, html);
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escape(url)}</loc></url><url><loc>${escape(url + "privacidade.html")}</loc></url></urlset>\n`);
fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${url}sitemap.xml\n`);
console.log("SEO configurado para " + url);
