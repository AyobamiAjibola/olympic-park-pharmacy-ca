import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import en from "../src/locales/en.json" with { type: "json" };
import { pages, pharmacy, servicesCollection, servicePages, serviceSchemas, thankYou, notFound } from "../src/seo/pages.js";

const shell = await readFile("dist/index.html", "utf8");
const sitemap = await readFile("dist/sitemap.xml", "utf8");
const addresses = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
const paths = new Set(addresses.map(url => url.pathname));
if (paths.size !== Object.keys(pages).length || Object.keys(pages).some(path => !paths.has(path))) {
  throw new Error("Sitemap and indexable page metadata must cover the same routes");
}

const escape = value => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
async function writePage(file, meta, address) {
  const tags = [
    `<title data-initial-indexing>${escape(meta.title)}</title>`,
    `<meta data-initial-indexing name="description" content="${escape(meta.description)}">`,
    `<meta data-initial-indexing property="og:title" content="${escape(meta.title)}">`,
    `<meta data-initial-indexing property="og:description" content="${escape(meta.description)}">`,
    address ? `<link data-initial-indexing rel="canonical" href="${escape(address.href)}">` :
      '<meta data-initial-indexing name="robots" content="noindex">',
  ];
  if (address) tags.push(`<meta data-initial-indexing property="og:url" content="${escape(address.href)}">`);
  const schemas = [pharmacy];
  if (address?.pathname === "/services") schemas.push(servicesCollection);
  const service = address && servicePages[address.pathname];
  if (service) schemas.push(...serviceSchemas(en[service], service));
  for (const schema of schemas) {
    tags.push(`<script data-initial-indexing type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`);
  }
  if (address?.pathname === "/") {
    tags.push('<link rel="preload" as="image" href="/pharmacy-hero.webp" fetchpriority="high">');
  }
  // React replaces the initial heading when it mounts the service page.
  const template = ["FluShotPage", "RsvPage", "ShinglesPage"].includes(service)
    ? shell.replace('<div id="root"></div>', () => `<div id="root"><h1>${escape(en[service].title)}</h1></div>`)
    : shell;
  const html = template.replace("</head>", () => tags.join("\n    ") + "\n  </head>");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  if (address?.pathname === "/") await writeFile("dist/index.html", html);
}

// A dotted filename keeps the home copy outside the extensionless Vercel rewrite.
for (const url of addresses) {
  const path = url.pathname;
  await writePage(`dist/_indexing${path === "/" ? "/index.page" : path}.html`, pages[path], url);
}
await writePage("dist/_indexing/thank-you.html", thankYou);
await writePage("dist/_indexing/fallback.html", notFound);
