// Usage: npx ts-node scripts/generate-sitemap.ts
// Or add to package.json: "generate-sitemap": "ts-node scripts/generate-sitemap.ts"

import fs from "fs"
import path from "path"

const baseUrl = "https://subadesigns.com"
const currentDate = new Date().toISOString().split("T")[0]

// Define all routes with priorities and change frequencies
const routes = [
  { path: "/", priority: 1.0, changefreq: "weekly" },
  { path: "/about", priority: 0.8, changefreq: "monthly" },
  { path: "/services", priority: 0.8, changefreq: "monthly" },
  { path: "/portfolio", priority: 0.8, changefreq: "weekly" },
  { path: "/blog", priority: 0.7, changefreq: "weekly" },
  { path: "/invitations", priority: 0.7, changefreq: "monthly" },
  { path: "/contact", priority: 0.7, changefreq: "monthly" },
  { path: "/developer", priority: 0.6, changefreq: "monthly" },
]

const generateSitemap = () => {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'

  routes.forEach((route) => {
    xml += "  <url>\n"
    xml += `    <loc>${baseUrl}${route.path}</loc>\n`
    xml += `    <lastmod>${currentDate}</lastmod>\n`
    xml += `    <changefreq>${route.changefreq}</changefreq>\n`
    xml += `    <priority>${route.priority}</priority>\n`
    xml += "  </url>\n"
  })

  xml += "</urlset>"

  // Write sitemap to public folder
  const sitemapPath = path.join(process.cwd(), "public", "sitemap.xml")
  fs.writeFileSync(sitemapPath, xml, "utf-8")
  console.log("Sitemap generated successfully at:", sitemapPath)
}

generateSitemap()
