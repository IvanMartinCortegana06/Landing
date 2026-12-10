import type { MetadataRoute } from "next"

import { SITE_PAGES, SITE_URL } from "@/lib/agent-content"

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PAGES.map(({ path, lastModified }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
  }))
}
