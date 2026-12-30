// Generates dist/sitemap.xml from static routes + journeys + destinations data.
// Run after `vite build` (output dir = dist).
import { journeys } from "../src/web/data/journeys";
import { destinations } from "../src/web/data/destinations";
import { guides } from "../src/web/data/guides";
import { SITE_ORIGIN } from "../src/web/lib/seo-config";

const today = new Date().toISOString().split("T")[0];

interface UrlEntry {
  loc: string;
  priority: string;
  changefreq: string;
}

const staticRoutes: UrlEntry[] = [
  { loc: "/", priority: "1.0", changefreq: "weekly" },
  { loc: "/journeys", priority: "0.9", changefreq: "weekly" },
  { loc: "/destinations", priority: "0.9", changefreq: "weekly" },
  { loc: "/guides", priority: "0.8", changefreq: "weekly" },
  { loc: "/about", priority: "0.7", changefreq: "monthly" },
  { loc: "/contact", priority: "0.6", changefreq: "monthly" },
];

const journeyRoutes: UrlEntry[] = journeys.map((j) => ({
  loc: `/journeys/${j.slug}`,
  priority: "0.8",
  changefreq: "monthly",
}));

const destinationRoutes: UrlEntry[] = destinations.map((d) => ({
  loc: `/destinations/${d.slug}`,
  priority: "0.8",
  changefreq: "monthly",
}));

const guideRoutes: UrlEntry[] = guides.map((g) => ({
  loc: `/guides/${g.slug}`,
  priority: "0.7",
  changefreq: "monthly",
}));

const all = [
  ...staticRoutes,
  ...journeyRoutes,
  ...destinationRoutes,
  ...guideRoutes,
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all
  .map(
    (u) => `  <url>
    <loc>${SITE_ORIGIN}${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const distDir = `${import.meta.dir}/../dist`;
const publicDir = `${import.meta.dir}/../public`;
await Bun.write(`${distDir}/sitemap.xml`, xml);
// Also write into public/ so the Vite DEV server (what the managed platform
// exposes) serves it natively as a static asset with content-type application/xml,
// instead of falling back to the SPA index.html shell.
await Bun.write(`${publicDir}/sitemap.xml`, xml);
console.log(`✓ sitemap.xml written to dist/ and public/ with ${all.length} URLs`);

// Also emit the route list the prerenderer consumes, so both stay in sync.
// `/partners` is intentionally kept OUT of the sitemap (B2B page for agents,
// not for B2C search traffic) but still prerendered so the link works.
const prerenderOnly = ["/partners"];
const routes = [...all.map((u) => u.loc), ...prerenderOnly];
await Bun.write(`${distDir}/.routes.json`, JSON.stringify(routes, null, 2));
console.log(`✓ .routes.json written with ${routes.length} routes`);
