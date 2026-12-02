/**
 * Absolute origin of the site, for metadata, hreflang, sitemap and robots.
 * SITE_URL wins; on Render, RENDER_EXTERNAL_URL is set automatically.
 * Read at build time: the pages are prerendered.
 */
export const siteUrl = new URL(
  // `||`, not `??`: an empty Docker build arg must fall through too.
  process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || "http://localhost:3000",
);
